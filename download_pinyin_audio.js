'use strict';
const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, 'html', 'audio');
const TREE_URL = 'https://api.github.com/repos/cmguo/PinYinSound/git/trees/master?recursive=1';
const RAW_BASE = 'https://raw.githubusercontent.com/cmguo/PinYinSound/master/';

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const res = await fetch(TREE_URL);
  if (!res.ok) throw new Error('Failed to fetch tree: ' + res.status);
  const data = await res.json();
  const mp3s = (data.tree || []).filter(x => x.path.endsWith('.mp3')).map(x => x.path);
  console.log(`Found ${mp3s.length} MP3 files. Downloading...`);

  let idx = 0, ok = 0, skip = 0, fail = 0;
  const CONCURRENCY = 20;

  async function worker() {
    while (idx < mp3s.length) {
      const i = idx++;
      const file = mp3s[i];
      const dest = path.join(OUT_DIR, file);
      if (fs.existsSync(dest) && fs.statSync(dest).size > 200) {
        skip++;
        continue;
      }
      try {
        const r = await fetch(RAW_BASE + encodeURIComponent(file));
        if (!r.ok) { fail++; continue; }
        const buf = Buffer.from(await r.arrayBuffer());
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.writeFileSync(dest, buf);
        ok++;
      } catch {
        fail++;
      }
      if ((ok + skip + fail) % 250 === 0) {
        console.log(`Progress: ${ok + skip + fail}/${mp3s.length} (ok=${ok}, skip=${skip}, fail=${fail})`);
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  console.log(`✅ Finished! total=${mp3s.length}, ok=${ok}, skip=${skip}, fail=${fail}`);
}

main().catch(err => { console.error(err); process.exit(1); });
