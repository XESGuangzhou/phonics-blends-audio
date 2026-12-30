(() => {
  'use strict';

  const SPEEDS = [0.75, 1, 1.25];
  const AUDIO_VERSION = '20261230';
  const REPO_NAME = 'phonics-blends-audio';

  const LEVEL_GROUPS = [
    { id: 'U1', title: 'UNIT 1 · Consonant Digraphs（辅音二合字母 · Day 01–09）', cls: 'grp-u1' },
    { id: 'U2A', title: 'UNIT 2 · 词首辅音连缀 L / R / S-Blends（Day 10–15）', cls: 'grp-u2a' },
    { id: 'U2B', title: 'UNIT 2 · 词尾连缀、三辅音拓展与总挑战（Day 16–20）', cls: 'grp-u2b' }
  ];

  const DAYS = [
    { day: 1,  key: 'day01', group: 'U1',  badge: 'UNIT 1 · Digraphs', pattern: 'sh（词首）',      shortLabel: 'sh 词首',       desc: '合发一音 /ʃ/ · ship / shop / shut / shed / shell / shark' },
    { day: 2,  key: 'day02', group: 'U1',  badge: 'UNIT 1 · Digraphs', pattern: 'sh（词尾）',      shortLabel: 'sh 词尾',       desc: '词尾整体发音 · fish / dish / wish / wash / cash / brush' },
    { day: 3,  key: 'day03', group: 'U1',  badge: 'UNIT 1 · Digraphs', pattern: 'ch',              shortLabel: 'ch',            desc: '干脆清脆 /tʃ/ · chin / chat / chop / chick / lunch / bench' },
    { day: 4,  key: 'day04', group: 'U1',  badge: 'UNIT 1 · Digraphs', pattern: 'th（清辅音）',    shortLabel: 'th 清辅音',     desc: '轻咬舌尖送气 · thin / thick / three / thumb / bath / moth' },
    { day: 5,  key: 'day05', group: 'U1',  badge: 'UNIT 1 · Digraphs', pattern: 'th（浊辅音）',    shortLabel: 'th 浊辅音',     desc: '舌尖轻夹振动 · this / that / them / then / with / mother' },
    { day: 6,  key: 'day06', group: 'U1',  badge: 'UNIT 1 · Digraphs', pattern: 'wh',              shortLabel: 'wh',            desc: '圆唇轻送气 · when / whip / whisk / wheel / white / whale' },
    { day: 7,  key: 'day07', group: 'U1',  badge: 'UNIT 1 · Digraphs', pattern: 'ng',              shortLabel: 'ng',            desc: '词尾洪亮鼻音 · ring / sing / song / long / king / wing' },
    { day: 8,  key: 'day08', group: 'U1',  badge: 'UNIT 1 · Digraphs', pattern: 'ck',              shortLabel: 'ck',            desc: '短元音后清脆尾音 · duck / sock / neck / rock / kick / back' },
    { day: 9,  key: 'day09', group: 'U1',  badge: 'UNIT 1 · 综合复习',  pattern: 'Digraphs 复习',   shortLabel: 'Unit 1 复习',   desc: '综合复盘 sh/ch/th/ng/ck · ship / fish / chin / thin / ring / duck' },
    { day: 10, key: 'day10', group: 'U2A', badge: 'UNIT 2 · L-Blends', pattern: 'bl / cl / fl',    shortLabel: 'bl / cl / fl',  desc: 'L-Blends 滑读 · black / blue / clap / clock / flag / flip' },
    { day: 11, key: 'day11', group: 'U2A', badge: 'UNIT 2 · L-Blends', pattern: 'gl / pl / sl',    shortLabel: 'gl / pl / sl',  desc: 'L-Blends 滑读 · glad / glass / globe / plan / plum / slip' },
    { day: 12, key: 'day12', group: 'U2A', badge: 'UNIT 2 · R-Blends', pattern: 'br / cr / dr',    shortLabel: 'br / cr / dr',  desc: 'R-Blends 卷舌 · brown / brush / crab / crib / drum / dress' },
    { day: 13, key: 'day13', group: 'U2A', badge: 'UNIT 2 · R-Blends', pattern: 'fr / gr / tr',    shortLabel: 'fr / gr / tr',  desc: 'R-Blends 连读 · frog / from / grass / grin / tree / trip' },
    { day: 14, key: 'day14', group: 'U2A', badge: 'UNIT 2 · S-Blends', pattern: 'sk / sm / sn',    shortLabel: 'sk / sm / sn',  desc: 'S-Blends 连读 · skip / skin / smell / smile / snail / snap' },
    { day: 15, key: 'day15', group: 'U2A', badge: 'UNIT 2 · S-Blends', pattern: 'sp / st / sw',    shortLabel: 'sp / st / sw',  desc: 'S-Blends 连读 · spin / spot / stop / star / swim / swan' },
    { day: 16, key: 'day16', group: 'U2B', badge: 'UNIT 2 · 词尾连缀',  pattern: '-nd / -nt',       shortLabel: 'nd / nt',       desc: '词尾鼻音连缀 · hand / sand / land / tent / bent / sent' },
    { day: 17, key: 'day17', group: 'U2B', badge: 'UNIT 2 · 词尾连缀',  pattern: '-mp / -ft',       shortLabel: 'mp / ft',       desc: '词尾辅音连缀 · lamp / jump / camp / gift / soft / left' },
    { day: 18, key: 'day18', group: 'U2B', badge: 'UNIT 2 · 词尾连缀',  pattern: '-sk / -st / -sp', shortLabel: 'sk / st / sp',  desc: '词尾 s 连缀 · mask / desk / nest / best / wasp / crisp' },
    { day: 19, key: 'day19', group: 'U2B', badge: 'UNIT 2 · 三辅音拓展', pattern: 'str / spr / spl', shortLabel: 'str/spr/spl',   desc: '三辅音连缀 · strap / street / spring / spray / split / splash' },
    { day: 20, key: 'day20', group: 'U2B', badge: 'UNIT 2 · 综合大挑战', pattern: 'Digraphs & Blends', shortLabel: '综合大挑战', desc: '收官闯关 · black / ship / frog / brush / stand / spring' }
  ];

  const ALL_SLOTS = ['1', '2', '3'];

  const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.14-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4.5" width="4.5" height="15" rx="1.5"/><rect x="13.5" y="4.5" width="4.5" height="15" rx="1.5"/></svg>';

  const dayGroupsEl = document.getElementById('day-groups');
  const currentLevelEl = document.getElementById('current-level');
  const currentPatternEl = document.getElementById('current-pattern');
  const currentDescEl = document.getElementById('current-desc');
  const cardsContainerEl = document.getElementById('cards-container');

  let manifest = { days: {} };
  let currentDayObj = DAYS[0];
  let activeSlot = null;

  const cardRefs = {};
  const audioPool = {};
  const slotSettings = {
    '1': { loop: false, rate: 1 },
    '2': { loop: false, rate: 1 },
    '3': { loop: false, rate: 1 }
  };

  function getSectionsForDay(dayKey) {
    const hasSlot3 = Boolean(getAudioPath(dayKey, '3'));
    const list = [
      {
        slot: '1',
        title: hasSlot3 ? '单词和读音' : '单词和拼读',
        en: hasSlot3 ? 'Words & Sounds' : 'Words & Blending',
        theme: 'theme-vocab',
        art: './assets/vocabulary.svg'
      },
      {
        slot: '2',
        title: '开口说句子',
        en: "Let's Speak",
        theme: 'theme-speak',
        art: './assets/speaking.svg'
      }
    ];
    if (hasSlot3) {
      list.push({
        slot: '3',
        title: '单词小火车',
        en: 'Phonics Train',
        theme: 'theme-train',
        art: './assets/train.svg'
      });
    }
    return list;
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const total = Math.floor(sec);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function getInitialDay() {
    const params = new URLSearchParams(window.location.search);
    const dayParam = parseInt(params.get('day') || '', 10);
    if (Number.isInteger(dayParam) && dayParam >= 1 && dayParam <= DAYS.length) {
      return DAYS[dayParam - 1];
    }
    const patParam = (params.get('pattern') || params.get('key') || '').trim().toLowerCase();
    if (patParam) {
      const hit = DAYS.find(d => d.key === patParam || d.pattern.toLowerCase().includes(patParam));
      if (hit) return hit;
    }
    return DAYS[0];
  }

  function getAudioRelPath(dayKey, slot) {
    const entry = manifest.days && manifest.days[dayKey];
    const rel = entry && entry[slot];
    return rel ? rel.replace(/^\.\//, '') : null;
  }

  function buildCandidateUrls(relPath) {
    if (!relPath) return [];
    const clean = relPath.replace(/^\.\//, '');
    const q = `?v=${AUDIO_VERSION}`;
    const list = [`./${clean}${q}`];
    const host = window.location.hostname || '';
    if ((window.location.protocol === 'https:' || window.location.protocol === 'http:') && host.endsWith('github.io')) {
      list.push(`https://fastly.jsdelivr.net/gh/XESGuangzhou/${REPO_NAME}@main/${clean}${q}`);
      list.push(`https://cdn.jsdelivr.net/gh/XESGuangzhou/${REPO_NAME}@main/${clean}${q}`);
    }
    return list;
  }

  function getAudioPath(dayKey, slot) {
    const rel = getAudioRelPath(dayKey, slot);
    return rel ? `./${rel}?v=${AUDIO_VERSION}` : null;
  }

  function hasAnyAudio(dayKey) {
    return ALL_SLOTS.some(s => Boolean(getAudioRelPath(dayKey, s)));
  }

  function setCardStatus(slot, message, isError = false) {
    const ui = cardRefs[slot];
    if (!ui) return;
    ui.status.textContent = message || '';
    ui.status.classList.toggle('is-error', Boolean(message && isError));
  }

  function stopSlot(slot, resetTime = false) {
    const audio = audioPool[slot];
    const ui = cardRefs[slot];
    if (audio) {
      audio.pause();
      if (resetTime) {
        try { audio.currentTime = 0; } catch {}
      }
    }
    if (ui) {
      ui.card.classList.remove('is-playing');
      ui.playBtn.innerHTML = ICON_PLAY;
      ui.playBtn.setAttribute('aria-label', `播放${ui.section.title}`);
      if (resetTime) {
        ui.slider.value = '0';
        ui.curTime.textContent = '0:00';
      }
    }
    if (activeSlot === slot) activeSlot = null;
  }

  function stopAllAudio(resetTime = true) {
    for (const slot of ALL_SLOTS) {
      stopSlot(slot, resetTime);
      if (audioPool[slot]) {
        const old = audioPool[slot];
        old._disposed = true;
        old.pause();
        old.removeAttribute('src');
        try { old.load(); } catch {}
        delete audioPool[slot];
      }
    }
    activeSlot = null;
  }

  function formatErrorMessage(audio) {
    const code = audio && audio.error ? audio.error.code : 0;
    if (code === 2) return '音频加载失败（网络异常），请检查网络后点播放重试';
    if (code === 3 || code === 4) return '音频解码失败，请点播放重试或换浏览器打开';
    return '音频加载失败，请检查网络后点播放重试';
  }

  function ensureAudio(slot) {
    const rel = getAudioRelPath(currentDayObj.key, slot);
    if (!rel) return null;

    if (!audioPool[slot]) {
      const audio = new Audio();
      audio.preload = 'none';
      audio.playsInline = true;
      audio.setAttribute('playsinline', '');
      audio.setAttribute('webkit-playsinline', '');
      audio._disposed = false;
      audio._sources = buildCandidateUrls(rel);
      audio._sourceIdx = 0;
      audio._failedAll = false;
      audio.src = audio._sources[0];
      audio.loop = slotSettings[slot].loop;
      audio.playbackRate = slotSettings[slot].rate;

      audio.addEventListener('loadedmetadata', () => {
        if (audio._disposed) return;
        audio.playbackRate = slotSettings[slot].rate;
        const ui = cardRefs[slot];
        if (ui && Number.isFinite(audio.duration)) {
          ui.durTime.textContent = formatTime(audio.duration);
        }
      });

      audio.addEventListener('playing', () => {
        if (audio._disposed) return;
        audio.playbackRate = slotSettings[slot].rate;
        setCardStatus(slot, '', false);
      });

      audio.addEventListener('canplay', () => {
        if (audio._disposed) return;
        const ui = cardRefs[slot];
        if (activeSlot === slot && ui && !ui.status.classList.contains('is-error')) {
          setCardStatus(slot, '', false);
        }
      });

      audio.addEventListener('waiting', () => {
        if (audio._disposed || activeSlot !== slot) return;
        setCardStatus(slot, '正在加载音频…', false);
      });

      audio.addEventListener('timeupdate', () => {
        if (audio._disposed) return;
        const ui = cardRefs[slot];
        if (!ui || ui.isSeeking) return;
        const dur = audio.duration;
        ui.curTime.textContent = formatTime(audio.currentTime);
        if (Number.isFinite(dur) && dur > 0) {
          ui.slider.value = String((audio.currentTime / dur) * 100);
        }
      });

      audio.addEventListener('ended', () => {
        if (audio._disposed) return;
        if (!audio.loop) stopSlot(slot, true);
      });

      audio.addEventListener('error', () => {
        if (audio._disposed) return;
        if (audio._sourceIdx + 1 < audio._sources.length) {
          audio._sourceIdx += 1;
          setCardStatus(slot, '正在切换备用线路加载…', false);
          audio.src = audio._sources[audio._sourceIdx];
          audio.loop = slotSettings[slot].loop;
          audio.playbackRate = slotSettings[slot].rate;
          audio.load();
          if (activeSlot === slot) {
            const p = audio.play();
            if (p && typeof p.catch === 'function') {
              p.catch(err => {
                if (audio._disposed) return;
                if (err && err.name === 'NotAllowedError') {
                  stopSlot(slot, false);
                  setCardStatus(slot, '已切换备用线路，请再点一次播放', false);
                }
              });
            }
          }
          return;
        }
        audio._failedAll = true;
        stopSlot(slot, false);
        setCardStatus(slot, formatErrorMessage(audio), true);
      });

      audioPool[slot] = audio;
    }
    return audioPool[slot];
  }

  function togglePlay(slot) {
    const ui = cardRefs[slot];
    if (!ui || ui.disabled) return;

    const audio = ensureAudio(slot);
    if (!audio) return;

    if (activeSlot === slot && !audio.paused) {
      stopSlot(slot, false);
      setCardStatus(slot, '', false);
      return;
    }

    for (const other of ALL_SLOTS) {
      if (other !== slot) {
        stopSlot(other, false);
        const otherUi = cardRefs[other];
        if (otherUi && !otherUi.status.classList.contains('is-error')) {
          setCardStatus(other, '', false);
        }
      }
    }

    if (audio._failedAll || audio.error) {
      audio._failedAll = false;
      audio._sourceIdx = 0;
      audio.src = `${audio._sources[0]}&r=${Date.now()}`;
      audio.load();
    }

    setCardStatus(slot, audio.readyState < 3 ? '正在加载音频…' : '', false);
    audio.playbackRate = slotSettings[slot].rate;
    audio.loop = slotSettings[slot].loop;

    activeSlot = slot;
    ui.card.classList.add('is-playing');
    ui.playBtn.innerHTML = ICON_PAUSE;
    ui.playBtn.setAttribute('aria-label', `暂停${ui.section.title}`);

    const promise = audio.play();
    if (promise && typeof promise.catch === 'function') {
      promise.catch(err => {
        if (audio._disposed || activeSlot !== slot) return;
        if (err && err.name === 'NotAllowedError') {
          stopSlot(slot, false);
          setCardStatus(slot, '音频暂时无法播放，请再点一次试试', true);
          return;
        }
        if (audio._sourceIdx + 1 < audio._sources.length || audio._failedAll) {
          return;
        }
        stopSlot(slot, false);
        setCardStatus(slot, '音频暂时无法播放，请再点一次试试', true);
      });
    }
  }

  function renderDayGroups() {
    dayGroupsEl.innerHTML = '';
    for (const grp of LEVEL_GROUPS) {
      const wrap = document.createElement('div');
      wrap.className = `level-group ${grp.cls}`;

      const heading = document.createElement('div');
      heading.className = 'level-group-title';
      heading.textContent = grp.title;
      wrap.appendChild(heading);

      const grid = document.createElement('div');
      grid.className = 'day-grid';

      for (const d of DAYS.filter(x => x.group === grp.id)) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'day-btn';
        btn.dataset.day = String(d.day);
        btn.setAttribute('role', 'tab');
        const active = d.day === currentDayObj.day;
        btn.setAttribute('aria-selected', String(active));
        if (active) btn.classList.add('is-active');
        if (!hasAnyAudio(d.key)) btn.classList.add('is-empty');

        btn.innerHTML = `<span class="day-btn-no">Day ${String(d.day).padStart(2, '0')}</span><strong class="day-btn-pat">${d.shortLabel}</strong>`;
        btn.addEventListener('click', () => selectDay(d.day));
        grid.appendChild(btn);
      }

      wrap.appendChild(grid);
      dayGroupsEl.appendChild(wrap);
    }
  }

  function renderCards() {
    cardsContainerEl.innerHTML = '';
    for (const key of Object.keys(cardRefs)) delete cardRefs[key];

    const sections = getSectionsForDay(currentDayObj.key);
    for (const sec of sections) {
      const src = getAudioPath(currentDayObj.key, sec.slot);
      const disabled = !src;

      const card = document.createElement('article');
      card.className = `audio-card ${sec.theme}${disabled ? ' is-disabled' : ''}`;

      card.innerHTML = `
        <div class="card-header">
          <div class="card-art">
            <img src="${sec.art}" alt="${sec.title}插画" width="76" height="76">
          </div>
          <div class="card-meta">
            <div class="card-title-row">
              <h2 class="card-title">${sec.title}</h2>
              <span class="playing-notes" aria-hidden="true"><span></span><span></span><span></span></span>
            </div>
            <p class="card-en" lang="en">${sec.en}</p>
            <p class="card-status">${disabled ? '音频准备中' : ''}</p>
          </div>
          <button type="button" class="play-btn" ${disabled ? 'disabled' : ''} aria-label="播放${sec.title}">
            ${ICON_PLAY}
          </button>
        </div>

        <div class="player-body">
          <div class="progress-row">
            <span class="time-text time-cur">0:00</span>
            <input type="range" class="progress-slider" min="0" max="100" step="0.2" value="0" ${disabled ? 'disabled' : ''} aria-label="${sec.title}播放进度">
            <span class="time-text time-dur">0:00</span>
          </div>

          <div class="controls-row">
            <div class="control-group">
              <button type="button" class="pill-btn btn-replay" ${disabled ? 'disabled' : ''}>重播</button>
              <button type="button" class="pill-btn btn-loop${slotSettings[sec.slot].loop ? ' is-on' : ''}" ${disabled ? 'disabled' : ''} aria-pressed="${slotSettings[sec.slot].loop}">单曲循环</button>
            </div>
            <div class="speed-group" role="group" aria-label="播放倍速">
              ${SPEEDS.map(sp => `<button type="button" class="speed-btn${slotSettings[sec.slot].rate === sp ? ' is-on' : ''}" data-rate="${sp}" ${disabled ? 'disabled' : ''}>${sp}x</button>`).join('')}
            </div>
          </div>
        </div>
      `;

      const ui = {
        section: sec,
        card,
        disabled,
        isSeeking: false,
        playBtn: card.querySelector('.play-btn'),
        slider: card.querySelector('.progress-slider'),
        curTime: card.querySelector('.time-cur'),
        durTime: card.querySelector('.time-dur'),
        status: card.querySelector('.card-status'),
        replayBtn: card.querySelector('.btn-replay'),
        loopBtn: card.querySelector('.btn-loop'),
        speedBtns: [...card.querySelectorAll('.speed-btn')]
      };

      ui.playBtn.addEventListener('click', () => togglePlay(sec.slot));

      ui.replayBtn.addEventListener('click', async () => {
        if (disabled) return;
        const audio = ensureAudio(sec.slot);
        if (!audio) return;
        try { audio.currentTime = 0; } catch {}
        ui.slider.value = '0';
        ui.curTime.textContent = '0:00';
        if (activeSlot !== sec.slot || audio.paused) {
          await togglePlay(sec.slot);
        }
      });

      ui.loopBtn.addEventListener('click', () => {
        if (disabled) return;
        const next = !slotSettings[sec.slot].loop;
        slotSettings[sec.slot].loop = next;
        ui.loopBtn.classList.toggle('is-on', next);
        ui.loopBtn.setAttribute('aria-pressed', String(next));
        if (audioPool[sec.slot]) audioPool[sec.slot].loop = next;
      });

      ui.speedBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          if (disabled) return;
          const next = Number(btn.dataset.rate);
          slotSettings[sec.slot].rate = next;
          ui.speedBtns.forEach(b => b.classList.toggle('is-on', Number(b.dataset.rate) === next));
          if (audioPool[sec.slot]) audioPool[sec.slot].playbackRate = next;
        });
      });

      const startSeek = () => { ui.isSeeking = true; };
      const applySeek = () => {
        const audio = audioPool[sec.slot];
        if (audio && Number.isFinite(audio.duration) && audio.duration > 0) {
          const target = (Number(ui.slider.value) / 100) * audio.duration;
          audio.currentTime = target;
          ui.curTime.textContent = formatTime(target);
        }
        ui.isSeeking = false;
      };
      ui.slider.addEventListener('pointerdown', startSeek);
      ui.slider.addEventListener('touchstart', startSeek, { passive: true });
      ui.slider.addEventListener('input', () => {
        const audio = audioPool[sec.slot];
        if (audio && Number.isFinite(audio.duration) && audio.duration > 0) {
          ui.curTime.textContent = formatTime((Number(ui.slider.value) / 100) * audio.duration);
        }
      });
      ui.slider.addEventListener('change', applySeek);
      ui.slider.addEventListener('touchend', applySeek);

      cardRefs[sec.slot] = ui;
      cardsContainerEl.appendChild(card);
    }
  }

  function updateBanner() {
    const d = currentDayObj;
    currentLevelEl.textContent = `${d.badge} · Day ${String(d.day).padStart(2, '0')}`;
    currentPatternEl.textContent = d.pattern;
    currentDescEl.textContent = d.desc;
  }

  function selectDay(dayNum, syncUrl = true) {
    const target = DAYS.find(d => d.day === dayNum) || DAYS[0];
    if (target.day !== currentDayObj.day) {
      stopAllAudio(true);
      currentDayObj = target;
    }
    document.querySelectorAll('.day-btn').forEach(btn => {
      const isAct = Number(btn.dataset.day) === currentDayObj.day;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });
    updateBanner();
    renderCards();

    if (syncUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set('day', String(currentDayObj.day));
      window.history.replaceState({}, '', url);
    }
  }

  async function fetchManifest() {
    for (const url of buildCandidateUrls('audio-manifest.json')) {
      try {
        const res = await fetch(url, { cache: 'no-cache' });
        if (res.ok) return await res.json();
      } catch {}
    }
    return { days: {} };
  }

  async function init() {
    manifest = await fetchManifest();
    currentDayObj = getInitialDay();
    renderDayGroups();
    updateBanner();
    renderCards();
  }

  init();
})();
