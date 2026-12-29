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

  rightNav.append(playAllBtn, guideBtn);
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

  const player = new Audio();
  let seqToken = 0;

  function clearActive() {
    stage.querySelectorAll('.hotspot').forEach(el => el.classList.remove('active'));
  }

  function speakZh(text, el) {
    return new Promise(resolve => {
      if (!window.speechSynthesis || !text) { resolve(); return; }
      window.speechSynthesis.cancel();
      clearActive();
      if (el) el.classList.add('active');
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-CN';
      u.rate = 0.85;
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        if (el) el.classList.remove('active');
        resolve();
      };
      u.onend = done;
      u.onerror = done;
      // Safety fallback for mobile browsers where onend occasionally doesn't fire
      setTimeout(done, Math.max(2200, text.length * 320));
      window.speechSynthesis.speak(u);
    });
  }

  function playMp3(file, el, fallbackSpeak) {
    return new Promise(resolve => {
      clearActive();
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      if (el) el.classList.add('active');
      player.src = `audio/${file}`;
      const done = () => {
        if (el) el.classList.remove('active');
        resolve();
      };
      player.onended = done;
      player.onerror = () => {
        if (fallbackSpeak) {
          speakZh(fallbackSpeak, el).then(resolve);
        } else {
          done();
        }
      };
      player.play().catch(() => {
        if (fallbackSpeak) {
          speakZh(fallbackSpeak, el).then(resolve);
        } else {
          done();
        }
      });
    });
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

    if (hs.href) {
      const pill = document.createElement('span');
      pill.className = 'sub-pill';
      pill.textContent = hs.pill || '👉 进入';
      el.appendChild(pill);
    } else if (hs.mp3 && hs.speak) {
      const pill = document.createElement('span');
      pill.className = 'sub-pill';
      pill.textContent = hs.pill || '🔊 读词';
      pill.addEventListener('click', (e) => {
        e.stopPropagation();
        seqToken++;
        speakZh(hs.speak, el);
      });
      el.appendChild(pill);
    }

    el.addEventListener('click', async () => {
      seqToken++;
      if (hs.href) {
        if (hs.mp3) {
          await playMp3(hs.mp3, el, hs.speak);
        }
        location.href = hs.href;
        return;
      }
      if (hs.mp3) {
        await playMp3(hs.mp3, el, hs.speak || hs.title);
      } else if (hs.speak) {
        await speakZh(hs.speak, el);
      }
    });

    stage.appendChild(el);
    if (!hs.href && (hs.mp3 || hs.speak)) {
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
      if (hs.mp3) {
        await playMp3(hs.mp3, el, hs.speak || hs.title);
      } else if (hs.speak) {
        await speakZh(hs.speak, el);
      }
      if (token !== seqToken) return;
      await new Promise(r => setTimeout(r, 240));
    }
  });

  guideBtn.addEventListener('click', () => {
    stage.classList.toggle('show-guides');
  });

  const statusBar = document.createElement('div');
  statusBar.className = 'status-bar';
  statusBar.textContent = slide.note || '💡 点击原图上的任意拼音/字词热区即可听发音，按左右方向键快速翻页。';

  stageWrap.append(stage, statusBar);
  document.body.replaceChildren(topbar, stageWrap);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' && pageNum > 6) location.href = pageUrl(pageNum - 1);
    if (e.key === 'ArrowRight' && pageNum < 45) location.href = pageUrl(pageNum + 1);
  });

  // Swipe left/right support for Mobile & Tablet browsers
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
