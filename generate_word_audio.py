import asyncio
import hashlib
import json
import os
import subprocess
import edge_tts

ROOT = os.path.dirname(os.path.abspath(__file__))
SLIDES_JS = os.path.join(ROOT, 'html', 'slides-data.js')
WORDS_DIR = os.path.join(ROOT, 'html', 'audio', 'words')
MAP_JS = os.path.join(ROOT, 'html', 'words-audio-map.js')
VOICE = 'zh-CN-XiaoxiaoNeural'


def collect_phrases():
    node_script = (
        "const fs=require('fs'), vm=require('vm');"
        f"const code=fs.readFileSync({json.dumps(SLIDES_JS)},'utf8');"
        "const ctx={window:{}}; vm.runInNewContext(code,ctx);"
        "const set=new Set();"
        "for(const s of Object.values(ctx.window.KOSMOS_SLIDES)){"
        "  for(const h of (s.hotspots||[])){"
        "    if(Array.isArray(h.words)) h.words.forEach(w=>w&&set.add(w));"
        "    if(h.speak) set.add(h.speak);"
        "  }"
        "}"
        "console.log(JSON.stringify([...set]));"
    )
    out = subprocess.check_output(['node', '-e', node_script], text=True, encoding='utf-8')
    return json.loads(out)


async def main():
    os.makedirs(WORDS_DIR, exist_ok=True)
    phrases = collect_phrases()
    print(f'Collected {len(phrases)} unique phrases. Generating MP3s...')

    audio_map = {}
    sem = asyncio.Semaphore(12)
    ok = 0
    skip = 0
    fail = 0

    async def synth(text):
        nonlocal ok, skip, fail
        h = hashlib.sha1(text.encode('utf-8')).hexdigest()[:12]
        rel = f'words/{h}.mp3'
        dest = os.path.join(WORDS_DIR, f'{h}.mp3')
        audio_map[text] = rel
        if os.path.exists(dest) and os.path.getsize(dest) > 200:
            skip += 1
            return
        async with sem:
            for attempt in range(3):
                try:
                    comm = edge_tts.Communicate(text, VOICE, rate='-40%')
                    await comm.save(dest)
                    ok += 1
                    return
                except Exception:
                    await asyncio.sleep(0.5 * (attempt + 1))
            fail += 1

    await asyncio.gather(*(synth(p) for p in phrases))

    with open(MAP_JS, 'w', encoding='utf-8') as f:
        f.write("'use strict';\nwindow.WORDS_AUDIO_MAP = ")
        json.dump(audio_map, f, ensure_ascii=False, indent=2)
        f.write(';\n')

    print(f'Done! total={len(phrases)}, ok={ok}, skip={skip}, fail={fail}')


if __name__ == '__main__':
    asyncio.run(main())
