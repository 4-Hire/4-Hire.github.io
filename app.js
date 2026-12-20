// === Duelist Deck Data ===
const CARDS = [
  {
    id: 'push_swap',
    title: 'PUSH_SWAP',
    subtitle: 'BLACK CHAOS · OVER-FRAME RITUAL',
    score: '125 / 100',
    img: './assets/card_push_swap.svg',
    url: 'https://github.com/4-Hire/push-swap',
    kanji: '闇',
    orbBg: 'radial-gradient(circle at 35% 30%, #df9eff, #7b2cbf 55%, #2a0a47)',
    beltMeta: 'O(n log n) + Bonus',
    highlights: [
      '4 strategies: Selection O(n²), Sliding Range O(n√n) w/ dynamic ft_sqrt, Stack Quick Sort O(n log n), & Adaptive',
      'Pre-sort disorder metric + --bench stderr telemetry',
      'Full checker bonus validating instruction streams'
    ],
    tags: ['C', 'Algorithms', 'Big-O', 'Doubly-Linked List', 'Bonus']
  },
  {
    id: 'gnl',
    title: 'GET_NEXT_LINE',
    subtitle: 'EFFECT MONSTER · MULTI-FD',
    score: '125 / 100',
    img: './assets/card_gnl.svg',
    url: 'https://github.com/4-Hire/GNL',
    kanji: '闇',
    orbBg: 'radial-gradient(circle at 35% 30%, #ffbe85, #b85c24 55%, #4a1e08)',
    beltMeta: 'read() + static stash',
    highlights: [
      'Reads any file descriptor line-by-line across arbitrary BUFFER_SIZE chunks',
      'Persistent static stash preserving unread bytes after \\n',
      'Bonus: simultaneous interleaved multi-FD support'
    ],
    tags: ['C', 'read() Syscall', 'Static Storage', 'Multi-FD', 'Bonus']
  },
  {
    id: 'printf',
    title: 'FT_PRINTF',
    subtitle: 'SPELL CARD · VARIADIC',
    score: '100 / 100',
    img: './assets/card_printf.svg',
    url: 'https://github.com/4-Hire/ft_printf',
    kanji: '魔',
    orbBg: 'radial-gradient(circle at 35% 30%, #a8ffe6, #179c78 55%, #094736)',
    beltMeta: 'stdarg.h · %c%s%p%x',
    highlights: [
      'Re-implements C printf() using <stdarg.h> (va_list, va_start, va_arg, va_end)',
      'Supports %c %s %p %d %i %u %x %X %% with default promotions',
      'Accurate printed-character count & write() error handling'
    ],
    tags: ['C', 'Variadic', 'stdarg.h', 'write()']
  },
  {
    id: 'libft',
    title: 'LIBFT',
    subtitle: 'NORMAL MONSTER · CORE LIBRARY',
    score: '100 / 100',
    img: './assets/card_libft.svg',
    url: 'https://github.com/4-Hire/Libft',
    kanji: '地',
    orbBg: 'radial-gradient(circle at 35% 30%, #f7d69e, #a86d24 55%, #452707)',
    beltMeta: '43+ funcs + t_list',
    highlights: [
      '43+ custom libc memory, string, conversion, and FD output functions',
      'Singly-linked list toolkit (t_list) with zero leaks',
      'Reusable static archive (libft.a) powering all Milestone 1 projects'
    ],
    tags: ['C', 'Memory', 'Linked Lists', 'Makefile']
  }
];

const ATTRIBUTES = [
  { en: 'DARK', kj: '闇', name: 'C', bg: 'radial-gradient(circle at 35% 30%, #d896ff, #7b2cbf 50%, #2c0b4d)', glow: 'rgba(199,125,255,.55)' },
  { en: 'WATER', kj: '水', name: 'Python', bg: 'radial-gradient(circle at 35% 30%, #a8f0ff, #0096c7 50%, #03396c)', glow: 'rgba(79,209,197,.55)' },
  { en: 'LIGHT', kj: '光', name: 'Linux', bg: 'radial-gradient(circle at 35% 30%, #fff9cc, #e5b82c 50%, #7a5808)', glow: 'rgba(242,193,78,.55)' },
  { en: 'WIND', kj: '風', name: 'Bash', bg: 'radial-gradient(circle at 35% 30%, #b8ffd9, #2a9d68 50%, #0b462d)', glow: 'rgba(61,220,151,.55)' },
  { en: 'EARTH', kj: '地', name: 'Makefile', bg: 'radial-gradient(circle at 35% 30%, #f5d29a, #b0742c 50%, #4d2e0b)', glow: 'rgba(229,169,60,.55)' },
  { en: 'FIRE', kj: '炎', name: 'Git', bg: 'radial-gradient(circle at 35% 30%, #ffb899, #d63a24 50%, #5e0d08)', glow: 'rgba(255,107,107,.55)' },
  { en: 'DIVINE', kj: '神', name: 'VS Code', bg: 'radial-gradient(circle at 35% 30%, #fff4c4, #d4952a 50%, #4f2606)', glow: 'rgba(255,224,130,.6)' }
];

// === Optional Web Audio Synth SFX (zero external files) ===
let sfxOn = false;
let audioCtx = null;
function playTone(freq, dur, type = 'triangle', gainVal = 0.08) {
  if (!sfxOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.35, audioCtx.currentTime + dur);
    gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch (_) {}
}

const sfxBtn = document.getElementById('sfxBtn');
sfxBtn.addEventListener('click', () => {
  sfxOn = !sfxOn;
  sfxBtn.textContent = sfxOn ? '🔊 SFX' : '🔇 SFX';
  if (sfxOn) playTone(520, 0.14);
});

// === Render Battle City Scrolling Belt (duplicated for seamless loop) ===
const beltTrack = document.getElementById('beltTrack');
const beltCards = [
  ...CARDS,
  {
    id: 'python_next',
    title: 'PYTHON CIRCLE',
    score: 'SUMMONING',
    kanji: '水',
    orbBg: 'radial-gradient(circle at 35% 30%, #a8f0ff, #0096c7 55%, #03396c)',
    beltMeta: 'Locator Card #5'
  }
];
const makeBeltHTML = () => beltCards.map(c => `
  <div class="belt-item" data-jump="${c.id}">
    <div class="belt-kanji" style="background:${c.orbBg}">${c.kanji}</div>
    <div>
      <div class="belt-title">${c.title}</div>
      <div class="belt-meta">${c.beltMeta}</div>
      <div class="belt-score">${c.score}</div>
    </div>
  </div>
`).join('');
beltTrack.innerHTML = makeBeltHTML() + makeBeltHTML();

beltTrack.addEventListener('click', e => {
  const item = e.target.closest('.belt-item');
  if (!item) return;
  const id = item.dataset.jump;
  if (id === 'python_next') {
    document.getElementById('journey').scrollIntoView({ behavior: 'smooth' });
    return;
  }
  focusCard(id);
});

// === Render Interactive 3D Yu-Gi-Oh! Cards ===
const cardGrid = document.getElementById('cardGrid');
cardGrid.innerHTML = CARDS.map(c => `
  <div class="ygo-slot">
    <div class="ygo-card" data-id="${c.id}" tabindex="0" role="button" aria-label="Flip ${c.title} card">
      <div class="ygo-inner">
        <div class="ygo-face ygo-front">
          <img src="${c.img}" alt="${c.title} Yu-Gi-Oh Card" />
          <div class="ygo-glare"></div>
        </div>
        <div class="ygo-face ygo-back">
          <div class="back-head">
            <div class="back-type">${c.subtitle}</div>
            <h3 class="back-title">${c.title}</h3>
            <span class="back-score">SCORE ${c.score}</span>
          </div>
          <ul class="back-list">
            ${c.highlights.map(h => `<li>${h}</li>`).join('')}
          </ul>
          <div>
            <div class="back-tags">${c.tags.map(t => `<span>${t}</span>`).join('')}</div>
            <div class="back-actions">
              <a href="${c.url}" target="_blank" rel="noopener">OPEN GITHUB REPO ↗</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <span class="back-hint">Click card to flip · Hover to tilt</span>
  </div>
`).join('');

// 3D Tilt + Holographic Glare + Click to Flip
document.querySelectorAll('.ygo-card').forEach(card => {
  const glare = card.querySelector('.ygo-glare');

  function applyTilt(clientX, clientY) {
    const r = card.getBoundingClientRect();
    const px = (clientX - r.left) / r.width;
    const py = (clientY - r.top) / r.height;
    const rx = (0.5 - py) * 20;
    const ry = (px - 0.5) * 22;
    card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.03)`;
    glare.style.background = `radial-gradient(circle at ${Math.round(px * 100)}% ${Math.round(py * 100)}%, rgba(255,242,178,0.45), rgba(199,125,255,0.18) 38%, transparent 68%)`;
  }

  card.addEventListener('mousemove', e => applyTilt(e.clientX, e.clientY));
  card.addEventListener('touchmove', e => {
    if (e.touches[0]) applyTilt(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  card.addEventListener('touchend', () => { card.style.transform = ''; });

  card.addEventListener('click', e => {
    if (e.target.closest('a')) return; // Let GitHub link open without flipping
    card.classList.toggle('flipped');
    playTone(card.classList.contains('flipped') ? 440 : 330, 0.12);
  });
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.classList.toggle('flipped');
      playTone(440, 0.12);
    }
  });
});

// Flip All button
let allFlipped = false;
document.getElementById('flipAllBtn').addEventListener('click', () => {
  allFlipped = !allFlipped;
  document.querySelectorAll('.ygo-card').forEach(c => c.classList.toggle('flipped', allFlipped));
  document.getElementById('flipAllBtn').textContent = allFlipped ? 'Show Fronts' : 'Flip All Cards';
  playTone(390, 0.14);
});

// Summon / Draw Random Card
function focusCard(id, flipIt = false) {
  const el = document.querySelector(`.ygo-card[data-id="${id}"]`);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const flash = document.getElementById('summonFlash');
  flash.classList.add('active');
  setTimeout(() => flash.classList.remove('active'), 320);
  el.classList.remove('summoned');
  void el.offsetWidth;
  el.classList.add('summoned');
  if (flipIt) el.classList.add('flipped');
  playTone(580, 0.22, 'sawtooth', 0.06);
}

document.getElementById('drawBtn').addEventListener('click', () => {
  const pick = CARDS[Math.floor(Math.random() * CARDS.length)];
  focusCard(pick.id, true);
});

// === Render Deck Attribute Orbs (Clean, Name-Only) ===
const orbRow = document.getElementById('orbRow');
orbRow.innerHTML = ATTRIBUTES.map(a => `
  <div class="orb-btn">
    <span class="orb-sphere" style="background:${a.bg};box-shadow:0 0 18px ${a.glow}">
      <span class="orb-en">${a.en}</span>
      <span class="orb-kj">${a.kj}</span>
    </span>
    <span class="orb-name">${a.name}</span>
  </div>
`).join('');

// === Floating Dark Magician Arcane Embers Canvas ===
const canvas = document.getElementById('embers');
const ctx = canvas.getContext('2d');
let W = 0, H = 0;
const embers = [];

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

for (let i = 0; i < 42; i++) {
  embers.push({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 1 + Math.random() * 2.2,
    vy: -0.25 - Math.random() * 0.55,
    vx: (Math.random() - 0.5) * 0.25,
    col: Math.random() > 0.45 ? 'rgba(242,193,78,' : 'rgba(199,125,255,',
    a: 0.2 + Math.random() * 0.55
  });
}

function tick() {
  ctx.clearRect(0, 0, W, H);
  for (const e of embers) {
    e.x += e.vx;
    e.y += e.vy;
    if (e.y < -10) { e.y = H + 10; e.x = Math.random() * W; }
    if (e.x < -10) e.x = W + 10;
    if (e.x > W + 10) e.x = -10;
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
    ctx.fillStyle = `${e.col}${e.a})`;
    ctx.fill();
  }
  requestAnimationFrame(tick);
}
tick();
