'use strict';

(function () {
  const pageNum = Number(document.body.dataset.page || 6);
  const slides = window.KOSMOS_SLIDES || {};
  const slide = slides[pageNum];
  if (!slide) return;

  const pageUrl = (n) => (n === 6 ? 'index.html' : `page${n}.html`);

  const topbar = document.createElement('div');
  topbar.className = 'topbar';

  const leftNav = document.createElement('div');
  leftNav.className = 'nav-group';

  const homeBtn = document.createElement('a');
  homeBtn.className = 'btn';
  homeBtn.href = 'index.html';
  homeBtn.textContent = '🏠 首页 (P6)';

  const prevBtn = document.createElement('a');
  prevBtn.className = 'btn';
  prevBtn.textContent = '⬅ 上一页';
  if (pageNum > 6) {
    prevBtn.href = pageUrl(pageNum - 1);
  } else {
    prevBtn.setAttribute('aria-disabled', 'true');
  }

  const select = document.createElement('select');
  select.className = 'page-select';
  select.setAttribute('aria-label', '选择页码');
  for (let n = 6; n <= 45; n++) {
    const opt = document.createElement('option');
    opt.value = String(n);
    opt.textContent = `P${n} · ${slides[n] ? slides[n].title : '第 ' + n + ' 页'}`;
    if (n === pageNum) opt.selected = true;
    select.appendChild(opt);
  }
  select.addEventListener('change', () => {
    location.href = pageUrl(Number(select.value));
  });

  const nextBtn = document.createElement('a');
  nextBtn.className = 'btn';
  nextBtn.textContent = '下一页 ➡';
  if (pageNum < 45) {
    nextBtn.href = pageUrl(pageNum + 1);
  } else {
    nextBtn.setAttribute('aria-disabled', 'true');
  }

  leftNav.append(homeBtn, prevBtn, select, nextBtn);

  const rightNav = document.createElement('div');
  rightNav.className = 'nav-group';

  let autoReadWords = false;
  try { autoReadWords = localStorage.getItem('kosmos-auto-words') === '1'; } catch {}

  const autoWordsBtn = document.createElement('button');
  autoWordsBtn.type = 'button';
  autoWordsBtn.className = 'btn' + (autoReadWords ? ' active-toggle' : '');
  autoWordsBtn.id = 'autoWordsBtn';
  autoWordsBtn.textContent = autoReadWords ? '🔊 拼音+读词: 开' : '🔊 拼音+读词: 关';
  autoWordsBtn.addEventListener('click', () => {
    autoReadWords = !autoReadWords;
    autoWordsBtn.classList.toggle('active-toggle', autoReadWords);
    autoWordsBtn.textContent = autoReadWords ? '🔊 拼音+读词: 开' : '🔊 拼音+读词: 关';
    try { localStorage.setItem('kosmos-auto-words', autoReadWords ? '1' : '0'); } catch {}
  });

  const playAllBtn = document.createElement('button');
  playAllBtn.type = 'button';
  playAllBtn.className = 'btn primary';
  playAllBtn.id = 'playAllBtn';
  playAllBtn.textContent = '▶ 本页连读';

  const guideBtn = document.createElement('button');
  guideBtn.type = 'button';
  guideBtn.className = 'btn';
  guideBtn.id = 'guideBtn';
  guideBtn.textContent = '🔲 显示热区';

  rightNav.append(autoWordsBtn, playAllBtn, guideBtn);
  topbar.append(leftNav, rightNav);

  const stageWrap = document.createElement('div');
  stageWrap.className = 'stage-wrap';

  const stage = document.createElement('div');
  stage.className = 'slide-stage';
  stage.id = 'stage';

  const img = document.createElement('img');
  img.src = `assets/slide${pageNum}.png`;
  img.alt = `第 ${pageNum} 页：${slide.title}`;
  stage.appendChild(img);

  const wordBar = document.createElement('div');
  wordBar.className = 'word-bar';
  wordBar.id = 'wordBar';
  wordBar.innerHTML = '<span class="word-bar-placeholder">👆 点击上方任意格子，这里会显示「读音」和「读词 1 / 读词 2」按钮</span>';

  const player = new Audio();
  let seqToken = 0;

  function clearActive() {
    stage.querySelectorAll('.hotspot').forEach(el => el.classList.remove('active'));
    wordBar.querySelectorAll('.wb-btn').forEach(el => el.classList.remove('playing'));
  }

  function speakZh(text, el, btn) {
    return new Promise(resolve => {
      if (!window.speechSynthesis || !text) { resolve(); return; }
      window.speechSynthesis.cancel();
      clearActive();
      if (el) el.classList.add('active');
      if (btn) btn.classList.add('playing');
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-CN';
      u.rate = 0.85;
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        if (el) el.classList.remove('active');
        if (btn) btn.classList.remove('playing');
        resolve();
      };
      u.onend = done;
      u.onerror = done;
      setTimeout(done, Math.max(2200, text.length * 320));
      window.speechSynthesis.speak(u);
    });
  }

  function playMp3(file, el, fallbackSpeak, btn) {
    return new Promise(resolve => {
      clearActive();
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      if (el) el.classList.add('active');
      if (btn) btn.classList.add('playing');
      player.src = `audio/${file}`;
      const done = () => {
        if (el) el.classList.remove('active');
        if (btn) btn.classList.remove('playing');
        resolve();
      };
      player.onended = done;
      player.onerror = () => {
        if (fallbackSpeak) {
          speakZh(fallbackSpeak, el, btn).then(resolve);
        } else {
          done();
        }
      };
      player.play().catch(() => {
        if (fallbackSpeak) {
          speakZh(fallbackSpeak, el, btn).then(resolve);
        } else {
          done();
        }
      });
    });
  }

  function getWordsList(hs) {
    if (Array.isArray(hs.words) && hs.words.length) return hs.words;
    if (hs.speak) return [hs.speak];
    return [];
  }

  function renderWordBar(hs, el) {
    const words = getWordsList(hs);
    const labelText = hs.label || (hs.mp3 ? hs.mp3.replace('.mp3', '') : hs.title || '');
    wordBar.replaceChildren();

    if (labelText) {
      const lbl = document.createElement('span');
      lbl.className = 'wb-label';
      lbl.textContent = labelText;
      wordBar.appendChild(lbl);
    }

    if (hs.mp3) {
      const pyBtn = document.createElement('button');
      pyBtn.type = 'button';
      pyBtn.className = 'wb-btn';
      pyBtn.textContent = `🔊 读音 (${hs.label || hs.mp3.replace('.mp3', '')})`;
      pyBtn.addEventListener('click', () => {
        seqToken++;
        playMp3(hs.mp3, el, words[0] || hs.title, pyBtn);
      });
      wordBar.appendChild(pyBtn);
    }

    words.forEach((w, idx) => {
      const wBtn = document.createElement('button');
      wBtn.type = 'button';
      wBtn.className = 'wb-btn wb-word';
      wBtn.textContent = words.length > 1 ? `🔊 读词${idx + 1}：${w}` : `🔊 读词：${w}`;
      wBtn.addEventListener('click', () => {
        seqToken++;
        speakZh(w, el, wBtn);
      });
      wordBar.appendChild(wBtn);
    });

    if (!hs.mp3 && !words.length) {
      wordBar.innerHTML = '<span class="word-bar-placeholder">👆 点击上方任意格子，这里会显示「读音」和「读词 1 / 读词 2」按钮</span>';
    }
  }

  const playableItems = [];

  for (const hs of (slide.hotspots || [])) {
    const el = document.createElement('div');
    el.className = 'hotspot';
    el.style.left = hs.l + '%';
    el.style.top = hs.t + '%';
    el.style.width = hs.w + '%';
    el.style.height = hs.h + '%';
    if (hs.round) el.style.borderRadius = '999px';
    if (hs.title) el.title = hs.title;

    // Only show overlay pill on navigation links (href), keep audio cards 100% unobstructed
    if (hs.href) {
      const pill = document.createElement('span');
      pill.className = 'sub-pill';
      pill.textContent = hs.pill || '👉 进入';
      el.appendChild(pill);
    }

    el.addEventListener('click', async () => {
      const token = ++seqToken;
      if (hs.href) {
        if (hs.mp3) await playMp3(hs.mp3, el, hs.speak);
        location.href = hs.href;
        return;
      }
      renderWordBar(hs, el);
      const words = getWordsList(hs);
      if (hs.mp3) {
        await playMp3(hs.mp3, el, words[0] || hs.title);
        if (autoReadWords && words.length && token === seqToken) {
          await new Promise(r => setTimeout(r, 180));
          if (token === seqToken) {
            await speakZh(words.join('，'), el);
          }
        }
      } else if (words.length) {
        await speakZh(words.join('，'), el);
      }
    });

    stage.appendChild(el);
    if (!hs.href && (hs.mp3 || hs.speak || (hs.words && hs.words.length))) {
      playableItems.push({ hs, el });
    }
  }

  if (!playableItems.length) {
    playAllBtn.style.display = 'none';
  }

  playAllBtn.addEventListener('click', async () => {
    const token = ++seqToken;
    for (const { hs, el } of playableItems) {
      if (token !== seqToken) return;
      renderWordBar(hs, el);
      const words = getWordsList(hs);
      if (hs.mp3) {
        await playMp3(hs.mp3, el, words[0] || hs.title);
        if (autoReadWords && words.length && token === seqToken) {
          await new Promise(r => setTimeout(r, 150));
          if (token === seqToken) await speakZh(words.join('，'), el);
        }
      } else if (words.length) {
        await speakZh(words.join('，'), el);
      }
      if (token !== seqToken) return;
      await new Promise(r => setTimeout(r, 220));
    }
  });

  guideBtn.addEventListener('click', () => {
    stage.classList.toggle('show-guides');
  });

  const statusBar = document.createElement('div');
  statusBar.className = 'status-bar';
  statusBar.textContent = slide.note || '💡 点击原图格子听发音，下方按钮可单独点「读词 1 / 读词 2」；按 ← → 键快速翻页。';

  stageWrap.append(stage, wordBar, statusBar);
  document.body.replaceChildren(topbar, stageWrap);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && pageNum > 6) location.href = pageUrl(pageNum - 1);
    if (e.key === 'ArrowRight' && pageNum < 45) location.href = pageUrl(pageNum + 1);
  });

  let touchStartX = 0, touchStartY = 0;
  stage.addEventListener('touchstart', (e) => {
    if (e.changedTouches.length === 1) {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }
  }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    if (e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      if (dx < 0 && pageNum < 45) location.href = pageUrl(pageNum + 1);
      if (dx > 0 && pageNum > 6) location.href = pageUrl(pageNum - 1);
    }
  }, { passive: true });
})();
