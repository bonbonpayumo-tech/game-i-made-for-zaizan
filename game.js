(() => {
'use strict';
/* ================= EDIT YOUR LETTER HERE ================= */
const LETTER = {
  to: 'My dearest',
  lines: [
    'Wow, you’re so good, Mommyyy! You beat the game I made for you—so as a prize, please click this link I’ve prepared for you.',
    'By the way, congratulations, mahal ko.'
  ],
  from: 'Your someone special',
  link: 'https://bonbonpayumo-tech.github.io/GIFT-FOR-SWEET-ZAZAAA/',
  linkText: 'Open Your Prize',
};

const CONFIG = { gifts: 12, hearts: 3, time: 480, speed: 4, jump: 13, gravity: 0.6 };
/* ========================================================= */

const W = 960, H = 540, GROUND = 480, LEN = 12000, ENDX = LEN - 420;
const CH = [{ name: 'Snowy Village', end: 4000 }, { name: 'Candy Pine Forest', end: 8000 }, { name: 'Aurora Frost Hills', end: LEN }];
const chap = (x) => (x < CH[0].end ? 0 : x < CH[1].end ? 1 : 2);
const CHPAL = [
  { s0: '#140a36', s1: '#3a1a6a', s2: '#6a2a7a', far: '#2a1a5a', near: '#1c2a5a', snow: '#a898e8', house: '#4a2a6a' },
  { s0: '#0c1a3a', s1: '#1a4a6a', s2: '#2a7a8a', far: '#1a4a5a', near: '#14405a', snow: '#a8f0e0', house: '#2a6a6a' },
  { s0: '#08042a', s1: '#1a1a6a', s2: '#5a2a9a', far: '#2a2a7a', near: '#1a1a6a', snow: '#e0c8ff', house: '#4a3a9a' },
];
const hx = (c) => [1, 3, 5].map((i) => parseInt(c.substr(i, 2), 16));
const mixc = (a, b, t) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
function palette() { const c = camX + W / 2, i = chap(c), t = clamp((c - (CH[i].end - 500)) / 500, 0, 1), a = CHPAL[i], b = CHPAL[Math.min(2, i + 1)], o = {}; for (const k in a) o[k] = mixc(a[k], b[k], t); return o; }
const cv = document.getElementById('game'), ctx = cv.getContext('2d');
cv.width = W; cv.height = H; ctx.imageSmoothingEnabled = false;
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rnd = (a, b) => a + Math.random() * (b - a);
const FONT = "'Press Start 2P', monospace";
const rect = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
const pulse = (el, c) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); };
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* ---------- pixel sprites (text maps) ---------- */
function sprite(rows, pal, line) {
  const c = document.createElement('canvas'); c.width = rows[0].length; c.height = rows.length;
  const g = c.getContext('2d');
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (pal[ch]) { g.fillStyle = pal[ch]; g.fillRect(x, y, 1, 1); } }));
  if (!line) return c;
  const o = document.createElement('canvas'); o.width = c.width + 2; o.height = c.height + 2;
  const og = o.getContext('2d'), sil = document.createElement('canvas'); sil.width = c.width; sil.height = c.height;
  const sg = sil.getContext('2d'); sg.drawImage(c, 0, 0); sg.globalCompositeOperation = 'source-in'; sg.fillStyle = line; sg.fillRect(0, 0, c.width, c.height);
  [[0, 1], [2, 1], [1, 0], [1, 2]].forEach(([x, y]) => og.drawImage(sil, x, y)); og.drawImage(c, 1, 1);
  return o;
}
const PAL = { R: '#e8344e', W: '#ffffff', H: '#6a3a22', S: '#ffd9bf', K: '#2a1a2a', P: '#ff9fb3', G: '#ffd34d' };
const PALB = { ...PAL, R: '#c0283c', H: '#2e1c1c' };
const TOP = [
  '.....RRRR..WW.', '...RRRRRRRRWW.', '..RRRRRRRRRR..', '..WWWWWWWWWW..', '.HHSSSSSSSSHH.', '.HSSKSSSSKSSH.',
  '.HSSKSSSSKSSH.', '.HSPSSSSSSPSH.', '.HHSSSKKSSSHH.', '.HH.WWWWWW.HH.', '..RRRRRRRRRR..', '.SRRRRGGRRRRS.',
  '..RRRRRRRRRR..', '..WWWWWWWWWW..', '.RRRRRRRRRRRR.', '.RRRRRRRRRRRR.', '.WWWWWWWWWWWW.',
];
const LEGS = [
  ['...SS....SS...', '...KK....KK...', '..KKK....KKK..'],
  ['....SS..SS....', '...KK....KK...', '..KKK.....KKK.'],
  ['.....SSSS.....', '.....KKKK.....', '....KKKKKK....'],
  ['..SS......SS..', '..KK......KK..', '.KKK......KKK.'],
  ['..SS.....SS...', '..KK......KKK.', '.KKK..........'],
];
const GIRL = LEGS.map((l) => sprite([...TOP, ...l], PAL, '#3a1030'));
const bt = TOP.slice(4); bt[5] = '....WWWWWW....';
const BOY = sprite(['....HHHHHH....', '...HHHHHHHH...', '..HHHHHHHHHH..', '..HSSSSSSSSH..', ...bt, ...LEGS[0]], PALB, '#3a1030');
const HEART = sprite(['.PP.PP.', 'PPPPPPP', 'PPPPPPP', '.PPPPP.', '..PPP..', '...P...'], { P: '#ff5c8a' }, '#7a1238');
const RUN = [1, 2, 3, 2];

/* ---------- settings + screens ---------- */
const SCREENS = ['menu', 'howto', 'settings', 'pause', 'gameover', 'victory', 'scene', 'letter'];
const show = (n) => { SCREENS.forEach((s) => $(s).classList.toggle('hidden', s !== n)); $('hud').classList.toggle('hidden', n !== null); };
const settings = { vol: 50, mute: false };
try { Object.assign(settings, JSON.parse(localStorage.getItem('cl-settings') || '{}')); } catch (e) {}
$('vol').value = settings.vol; $('mute').checked = settings.mute;
function saveSettings() {
  settings.vol = +$('vol').value; settings.mute = $('mute').checked; Sound.vol = settings.vol / 100; Sound.muted = settings.mute;
  try { localStorage.setItem('cl-settings', JSON.stringify(settings)); } catch (e) {}
}

/* ---------- sound + music-box melody (generated) ---------- */
const Sound = {
  ctx: null, vol: settings.vol / 100, muted: settings.mute, timer: null, i: 0,
  init() { if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)(); if (this.ctx.state === 'suspended') this.ctx.resume(); },
  tone(f, d, type = 'triangle', v = 0.2, slide = 0) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f + slide), t + d);
    g.gain.setValueAtTime(v * this.vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + d);
  },
  jump() { this.tone(420, 0.14, 'square', 0.1, 320); },
  gift() { this.tone(784, 0.1, 'triangle', 0.3); setTimeout(() => this.tone(1175, 0.25, 'triangle', 0.3), 90); },
  hurt() { this.tone(200, 0.35, 'sawtooth', 0.25, -120); },
  win() { [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => this.tone(f, 0.4, 'triangle', 0.3), i * 160)); },
  music(on) {
    clearInterval(this.timer); this.timer = null; if (!on) return;
    const N = [523, 659, 784, 988, 784, 659, 587, 698, 880, 1047, 880, 698];
    this.timer = setInterval(() => { this.tone(N[this.i % N.length], 0.6, 'triangle', 0.1); if (this.i % 4 === 0) this.tone(262, 1, 'sine', 0.1); this.i++; }, 420);
  },
};

/* ---------- input ---------- */
const keys = { left: false, right: false, jump: false };
const KEYMAP = { KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right', Space: 'jump', KeyW: 'jump', ArrowUp: 'jump' };
addEventListener('keydown', (e) => { if (KEYMAP[e.code]) { keys[KEYMAP[e.code]] = true; e.preventDefault(); } if ((e.code === 'KeyP' || e.code === 'Escape') && !e.repeat) togglePause(); });
addEventListener('keyup', (e) => { if (KEYMAP[e.code]) keys[KEYMAP[e.code]] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; if (state === 'play') togglePause(); });
document.querySelectorAll('#touch button').forEach((b) => {
  const k = b.dataset.key;
  b.addEventListener('pointerdown', (e) => { e.preventDefault(); keys[k] = true; });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => b.addEventListener(ev, () => { keys[k] = false; }));
});

/* ---------- the adventure map (generated once) ---------- */
const rng = mulberry(2024);
const platforms = [], spots = [], pits = [];
{ let gx = 0;
  while (gx < LEN) {
    const seg = gx > LEN - 1300 ? LEN - gx : Math.floor(500 + rng() * 500);
    platforms.push({ x: gx, y: GROUND, w: seg, h: 60, ground: true }); gx += seg;
    if (gx < LEN - 1200 && gx > 1400) { const gw = Math.min(230, Math.floor(120 + rng() * 60 + gx / 200)); pits.push({ x: gx, w: gw }); gx += gw; }
  } }
{ let x = 380, y = 390, i = 0;
  while (x < LEN - 900) {
    y = clamp(y + rng() * 100 - 55, 290, 400); const w = Math.floor(140 + rng() * 80), mv = x > 3600 && i % 3 === 1;
    const p = { x, bx: x, y, w, h: 20, amp: mv ? 50 + rng() * 40 : 0, sp: 0.8 + rng() * 0.8 }; platforms.push(p); if (!mv) spots.push(p);
    x += w + (++i % 4 === 0 ? 240 + rng() * 100 : 90 + rng() * 50);
  } }
const onG = (x, w) => platforms.some((g) => g.ground && x > g.x + 10 && x + w < g.x + g.w - 10);
const GIFT_COLORS = ['#ff5c8a', '#ffd34d', '#5cc8ff', '#9a7dff', '#7be08a'];
const giftSpawns = Array.from({ length: CONFIG.gifts }, (_, k) => { const p = spots[Math.floor((k + 0.5) * spots.length / CONFIG.gifts)]; return { x: p.x + p.w / 2 - 12, y: p.y - 30, c: GIFT_COLORS[k % 5] }; });
const heartSpawns = [0.1, 0.25, 0.4, 0.55, 0.7, 0.85].map((f) => { const p = spots[Math.floor(f * spots.length)]; return { x: p.x + p.w / 2 - 10, y: p.y - 32 }; });
const spikes = Array.from({ length: 46 }, (_, k) => Math.floor(700 + k * (LEN - 1900) / 46 + rng() * 120)).filter((x) => onG(x, 36));
const snowmenSpawns = Array.from({ length: 24 }, (_, k) => { const c = 1100 + k * (LEN - 2300) / 24 + rng() * 100; return { x: c, x1: c - 90, x2: c + 90 }; }).filter((s) => onG(s.x1 - 20, 220));
const decor = []; for (let x = 150; x < LEN - 100; x += 110 + Math.floor(rng() * 200)) if (onG(x - 34, 68)) decor.push({ x, t: Math.floor(rng() * 8) });
const flyerSpawns = Array.from({ length: 16 }, (_, k) => ({ bx: 1600 + k * (LEN - 3200) / 16 + rng() * 200, y: 250 + rng() * 120, amp: 110, ph: rng() * 6 }));
const cks = [2400, 4800, 7200, 9600].map((t) => { const g = platforms.find((q) => q.ground && q.x + q.w > t + 200 && q.w > 400); return Math.max(t, g.x) + 60; });
const mtns = Array.from({ length: 70 }, (_, i) => ({ x: i * 70, h: 90 + Math.abs(Math.sin(i * 0.9)) * 90 + Math.random() * 40 }));
const stars = Array.from({ length: 90 }, () => ({ x: rnd(0, W), y: rnd(0, 300), s: Math.random() < 0.2 ? 3 : 2 }));
const farTrees = Array.from({ length: 60 }, (_, i) => ({ x: i * 80 + rnd(0, 40), h: rnd(90, 140) }));
const peaks = Array.from({ length: 40 }, (_, i) => ({ x: i * 170 + rnd(-30, 30), h: rnd(150, 260), w: rnd(240, 340) }));
const nearTrees = Array.from({ length: 48 }, (_, i) => ({ x: i * 210 + rnd(0, 80), h: rnd(220, 320) }));
const houses = Array.from({ length: 26 }, (_, i) => ({ x: i * 290 + rnd(0, 90), w: Math.floor(rnd(110, 150)), h: Math.floor(rnd(80, 105)), lit: [0, 1].map(() => Math.random() < 0.85), s: i }));
const flakes = Array.from({ length: 110 }, () => ({ x: rnd(0, W), y: rnd(0, H), v: rnd(0.6, 1.8), s: Math.random() < 0.3 ? 3 : 2 }));
const parts = [];
const burst = (x, y, n, c, spd = 3, up = 2) => { for (let i = 0; i < n; i++) parts.push({ x, y, vx: rnd(-spd, spd), vy: rnd(-spd, spd) - up, l: rnd(25, 45), c, s: Math.random() < 0.5 ? 2 : 3 }); };

/* ---------- state ---------- */
let roomT0 = 0, room = false, state = 'menu', frame = 0, camX = 0, hp, gifts, elapsed, invuln, shake, meetT, player, giftList, heartList, snowmen, icicles, texts, floaters = [], lastStep = 0, score = 0, flyers = [], ckX = 100, curCh = -1, bannerT = 0, wind = 0, windCd = 700;
function reset() {
  room = false; frame = 0; hp = CONFIG.hearts; gifts = 0; elapsed = 0; invuln = 0; shake = 0; meetT = 0; camX = 0; score = 0;
  parts.length = 0; icicles = []; texts = []; floaters = []; ckX = 100; curCh = -1; bannerT = 0; wind = 0; windCd = 700;
  player = { x: 100, y: GROUND - 62, w: 28, h: 62, vx: 0, vy: 0, face: 1, onGround: true, dj: 1, jh: false, on: null };
  giftList = giftSpawns.map((g) => ({ ...g, got: false })); heartList = heartSpawns.map((h) => ({ ...h, got: false }));
  snowmen = snowmenSpawns.map((s) => ({ ...s, dir: 1, alive: true }));
  flyers = flyerSpawns.map((f) => ({ ...f, alive: true, x: f.bx, cy: f.y }));
}
reset();

/* ---------- flow ---------- */
function play() { Sound.init(); saveSettings(); reset(); state = 'play'; show(null); Sound.music(true); }
function toMenu() { room = false; state = 'menu'; Sound.music(false); reset(); show('menu'); }
function togglePause() { if (state === 'play') { state = 'pause'; show('pause'); $('hud').classList.remove('hidden'); } else if (state === 'pause') { state = 'play'; show(null); } }
const fmt = (s) => { s = Math.max(0, Math.ceil(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
function lose() { state = 'over'; Sound.music(false); Sound.hurt(); $('overStats').textContent = `Gifts: ${gifts}/${CONFIG.gifts}`; show('gameover'); }
function startMeet() { room = false; state = 'meet'; meetT = 0; Sound.music(false); Sound.win(); }
$('letterTo').textContent = LETTER.to + ' \u2665,';
$('letterBody').innerHTML = LETTER.lines.map((l) => `<p>${l.replace(/</g, '&lt;')}</p>`).join('');
$('letterFrom').textContent = '\u2014 ' + LETTER.from; $('letterLink').href = LETTER.link; $('letterLink').textContent = '\u{1F517} ' + LETTER.linkText;

/* ---------- update ---------- */
function hurt() { hp--; invuln = 100; shake = 14; Sound.hurt(); burst(player.x + 14, player.y + 28, 12, '#ff9fb3', 3, 3); player.vy = -8; pulse($('hearts'), 'hit'); if (hp <= 0) lose(); }
function respawn() {
  hp--; pulse($('hearts'), 'hit'); Sound.hurt(); shake = 14; if (hp <= 0) { lose(); return; }
  const p = player; p.x = ckX; p.y = GROUND - p.h; p.vy = 0; p.vx = 0; p.on = null; invuln = 120; camX = clamp(p.x - 380, 0, LEN - W);
  texts.push({ x: p.x + 14, y: p.y - 30, t: 'TRY AGAIN!', l: 70, c: '#ff9ac2' }); burst(p.x + 14, p.y + 28, 16, '#ffd9ef', 3, 3);
}
const hit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
function moveBodies() {
  for (let i = parts.length - 1; i >= 0; i--) { const q = parts[i]; q.x += q.vx; q.y += q.vy; q.vy += 0.15; if (--q.l <= 0) parts.splice(i, 1); }
}
function update() {
  frame++; elapsed = frame / 60; const p = player;
  for (const pl of platforms) if (pl.amp) { const nx = pl.bx + Math.sin(frame * pl.sp / 30) * pl.amp; pl.dx = nx - pl.x; pl.x = nx; }
  if (p.on && p.on.dx) p.x += p.on.dx;
  const cx = p.x + p.w / 2, ch = chap(p.x); if (ch !== curCh) { curCh = ch; bannerT = 220; } if (bannerT > 0) bannerT--;
  const d = (keys.right ? 1 : 0) - (keys.left ? 1 : 0); p.vx = d * CONFIG.speed; if (d) p.face = d;
  const jp = keys.jump && !p.jh; p.jh = keys.jump;
  if (jp && (p.onGround || p.dj > 0)) { if (!p.onGround) { p.dj--; burst(cx, p.y + p.h, 12, '#ffd9ef', 2.2, 0.2); } p.vy = -CONFIG.jump * (p.onGround ? 1 : 0.9); p.onGround = false; Sound.jump(); burst(cx, p.y + p.h, 5, '#fff', 1.5, 0.5); }
  const maxX = gifts >= CONFIG.gifts ? LEN - p.w : ENDX - 70;
  p.x = clamp(p.x + p.vx, 0, maxX);
  const prevBottom = p.y + p.h, wasAir = !p.onGround, fall = p.vy;
  p.vy += CONFIG.gravity; p.y += p.vy; p.onGround = false; p.on = null;
  if (p.vy >= 0) for (const pl of platforms) if (p.x + p.w > pl.x && p.x < pl.x + pl.w && prevBottom <= pl.y + 1 && p.y + p.h >= pl.y) { p.y = pl.y - p.h; p.vy = 0; p.onGround = true; p.on = pl; }
  if (p.onGround) p.dj = 1;
  if (p.y > H + 80) { respawn(); return; }
  if (wasAir && p.onGround && fall > 5) burst(cx, p.y + p.h, 7, '#fff', 2, 0.5);
  if (p.onGround && p.vx && frame - lastStep > 14) { lastStep = frame; burst(cx - p.face * 8, p.y + p.h, 2, '#ffe', 0.8, 0.4); }

  for (const g of giftList) if (!g.got && hit(p, { x: g.x, y: g.y, w: 24, h: 24 })) {
    g.got = true; gifts++; score += 100; Sound.gift(); pulse($('giftCount'), 'pop'); burst(g.x + 12, g.y + 12, 20, '#ffd34d', 3.5, 2); texts.push({ x: g.x + 12, y: g.y - 6, t: `${gifts}/${CONFIG.gifts}`, l: 50, c: '#ffd34d' });
    if (gifts === CONFIG.gifts) texts.push({ x: p.x + 14, y: p.y - 30, t: 'GO TO THE END!', l: 120, c: '#ff9ac2' });
  }
  for (const h of heartList) if (!h.got && hp < CONFIG.hearts && hit(p, { x: h.x, y: h.y, w: 20, h: 18 })) { h.got = true; hp++; Sound.gift(); burst(h.x + 10, h.y + 9, 14, '#ff5c8a', 3, 2); texts.push({ x: h.x + 10, y: h.y - 6, t: '+1 LIFE', l: 60, c: '#ff9ac2' }); }

  for (const c of cks) if (c > ckX && p.x > c) { ckX = c; Sound.gift(); texts.push({ x: c, y: GROUND - 110, t: 'CHECKPOINT \u2665', l: 90, c: '#ffd9ef' }); burst(c, GROUND - 60, 20, '#ffd34d', 3, 2); }
  if (invuln <= 0) for (const s of spikes) if (p.x + p.w - 6 > s && p.x + 6 < s + 36 && p.y + p.h > GROUND - 22) { hurt(); break; }
  for (const sn of snowmen) {
    if (!sn.alive) continue;
    sn.x += sn.dir * (1.1 + chap(sn.x) * 0.35); if (sn.x < sn.x1 || sn.x > sn.x2) sn.dir *= -1;
    if (hit(p, { x: sn.x - 14, y: GROUND - 46, w: 28, h: 46 })) {
      if (p.vy > 1 && p.y + p.h < GROUND - 22) { sn.alive = false; p.vy = -9; p.dj = 1; score += 150; Sound.gift(); burst(sn.x, GROUND - 24, 18, '#fff', 3.5, 2); texts.push({ x: sn.x, y: GROUND - 60, t: 'POP!', l: 40, c: '#fff' }); }
      else if (invuln <= 0) hurt();
    }
  }
  for (const f of flyers) {
    if (!f.alive) continue; f.x = f.bx + Math.sin(frame / 50 + f.ph) * f.amp; f.cy = f.y + Math.sin(frame / 25 + f.ph) * 28;
    if (hit(p, { x: f.x - 14, y: f.cy - 14, w: 28, h: 28 })) {
      if (p.vy > 1 && p.y + p.h < f.cy + 6) { f.alive = false; p.vy = -10; p.dj = 1; score += 200; Sound.gift(); burst(f.x, f.cy, 20, '#bff4ff', 3.5, 1); texts.push({ x: f.x, y: f.cy - 20, t: 'POP! +200', l: 50, c: '#bff4ff' }); }
      else if (invuln <= 0) hurt();
    }
  }
  if (ch >= 1 && --windCd <= 0) { wind = 170; windCd = 600 + Math.random() * 400; }
  if (wind > 0) { wind--; p.x = Math.max(0, p.x - 1.4); }
  if (p.x > 1200 && frame % Math.max(90, 220 - ch * 50) === 0) icicles.push({ x: clamp(camX + rnd(120, W - 120), 20, LEN - 20), y: -30, warn: 55, vy: 0 });
  for (let i = icicles.length - 1; i >= 0; i--) {
    const ic = icicles[i]; if (ic.warn > 0) { ic.warn--; continue; }
    ic.vy = Math.min(14, ic.vy + 0.5); ic.y += ic.vy;
    if (invuln <= 0 && hit(p, { x: ic.x - 6, y: ic.y, w: 12, h: 30 })) { burst(ic.x, ic.y + 30, 8, '#cfe8ff', 3, 2); icicles.splice(i, 1); hurt(); }
    else if (ic.y > GROUND - 30) { burst(ic.x, GROUND, 10, '#fff', 3, 3); icicles.splice(i, 1); }
  }
  for (let i = texts.length - 1; i >= 0; i--) { texts[i].y -= 0.6; if (--texts[i].l <= 0) texts.splice(i, 1); }
  if (invuln > 0) invuln--; if (shake > 0) shake--;
  moveBodies();
  if (gifts >= CONFIG.gifts && p.x >= ENDX - 60) { startMeet(); return; }
  if (CONFIG.time - elapsed <= 0) lose();
  camX = clamp(p.x - 380, 0, LEN - W); updateHud();
}
function updateMeet() {
  frame++; const p = player; p.face = 1; p.y = GROUND - p.h; p.vy = 0; p.onGround = true; moveBodies();
  if (p.x < ENDX + 30) { p.x += 2.2; p.vx = 2.2; } else { p.vx = 0; meetT++; if (meetT % 14 === 0) floaters.push({ x: ENDX + 70 + rnd(-20, 20), y: GROUND - 70, v: rnd(0.6, 1.2) }); if (meetT === 160) { state = 'done'; room = true; roomT0 = frame; Sound.music(true); show('scene'); } }
  for (const f of floaters) f.y -= f.v;
  camX = clamp(p.x - 480, 0, LEN - W);
}
function updateMenu() { frame++; camX = (camX + 0.9) % 3000; player.x = camX + 200; player.vx = 1; player.face = 1; player.onGround = true; player.y = GROUND - player.h; moveBodies(); if (frame % 12 === 0) burst(player.x + 6, GROUND, 1, '#fff', 0.8, 0.4); }
function updateHud() {
  let h = ''; for (let i = 0; i < CONFIG.hearts; i++) h += `<span class="${i < hp ? 'full' : 'empty'}">&#9829;</span>`;
  $('hearts').innerHTML = h; $('stars').innerHTML = [0, 1, 2, 3, 4].map((i) => `<i class="${i < Math.floor(gifts * 5 / CONFIG.gifts) ? 'on' : ''}">&#9733;</i>`).join(''); $('giftCount').textContent = `\u{1F381} ${gifts}/${CONFIG.gifts}`; $('timer').textContent = '\u23F1 ' + fmt(CONFIG.time - elapsed);
}

/* ---------- drawing ---------- */
function pixelTree(x, base, w0, h, color, snow) {
  const n = 6, st = h / n;
  for (let i = 0; i < n; i++) { const w = w0 * (1 - i / n); rect(x - w / 2, base - (i + 1) * st, w, st + 1, color); rect(x - w / 2, base - (i + 1) * st, w, 3, snow); }
  rect(x - 5, base, 10, 14, '#3a2040');
}
function drawXmasTree(x, scale = 1, fx = false) {
  const sx = fx ? x : x - camX; if (sx < -120 || sx > W + 80) return;
  const lv = 5, st = 26 * scale;
  for (let i = 0; i < lv; i++) { const w = (100 - i * 18) * scale; rect(sx - w / 2, GROUND - (i + 1) * st, w, st + 1, i % 2 ? '#1f7a4a' : '#17603a'); rect(sx - w / 2, GROUND - (i + 1) * st, w, 3, '#fff'); }
  rect(sx - 6, GROUND - 8, 12, 8, '#5a3a22');
  const cols = ['#ff5c8a', '#ffd34d', '#5cc8ff', '#ff9a3a'];
  for (let i = 0; i < 18; i++) { const row = i % lv, w = (100 - row * 18) * scale, px = sx - w / 2 + 8 + ((i * 37) % (w - 16)), py = GROUND - (row + 1) * st + 8 + (i % 3) * 6; ctx.globalAlpha = 0.5 + 0.5 * Math.sin(frame / 12 + i); rect(px, py, 4, 4, cols[i % 4]); ctx.globalAlpha = 1; }
  ctx.fillStyle = '#ffd34d'; ctx.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, r = k % 2 ? 5 : 12; ctx.lineTo(sx + Math.cos(a) * r, GROUND - lv * st - 10 + Math.sin(a) * r); } ctx.fill();
}
function drawGarland() {
  for (let gx = Math.floor(camX / 320) * 320 - 320; gx < camX + W + 320; gx += 320) {
    const x0 = gx - camX; ctx.strokeStyle = '#2a1a3a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, 50); ctx.quadraticCurveTo(x0 + 160, 150, x0 + 320, 50); ctx.stroke();
    for (let i = 1; i < 10; i++) {
      const t = i / 10, u = 1 - t, x = u * u * x0 + 2 * u * t * (x0 + 160) + t * t * (x0 + 320), y = u * u * 50 + 2 * u * t * 150 + t * t * 50;
      const c = ['#ff5c8a', '#ffd34d', '#5cc8ff', '#7be08a'][(i + Math.floor(frame / 25)) % 4];
      ctx.globalAlpha = 0.18; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y + 6, 9, 0, 7); ctx.fill(); ctx.globalAlpha = 1; rect(x - 3, y + 2, 6, 8, c);
    }
  }
}
function pine(x, base, h, w, c, snow, lights) {
  const tiers = 4, th = h / (tiers + 0.6); rect(x - 3, base - 8, 6, 10, '#2a1a30');
  for (let i = 0; i < tiers; i++) {
    const yb = base - 6 - i * th * 0.78, tw = w * (1 - i * 0.2), yt = yb - th * 1.15, hh = yb - yt;
    ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x, yt); ctx.lineTo(x + tw / 2, yb); for (let k = 2; k >= -2; k--) ctx.lineTo(x + k * tw / 5, yb - (k % 2 ? 5 : 0)); ctx.lineTo(x - tw / 2, yb); ctx.fill();
    ctx.fillStyle = snow; ctx.beginPath(); ctx.moveTo(x, yt); ctx.lineTo(x + tw * 0.28, yt + hh * 0.42); ctx.lineTo(x + tw * 0.12, yt + hh * 0.36); ctx.lineTo(x, yt + hh * 0.48); ctx.lineTo(x - tw * 0.14, yt + hh * 0.38); ctx.lineTo(x - tw * 0.28, yt + hh * 0.42); ctx.fill();
    if (lights) for (let k = 0; k < 3; k++) { ctx.globalAlpha = 0.5 + 0.5 * Math.sin(frame / 10 + i * 3 + k); rect(x + (k - 1) * tw * 0.25, yb - 8 - (k % 2) * 6, 4, 4, ['#ff5c8a', '#ffd34d', '#5cc8ff'][k]); ctx.globalAlpha = 1; }
  }
}
function cabin(x, by, w, h, P, seed, lit) {
  rect(x, by - h, w, h, P.house); ctx.fillStyle = 'rgba(0,0,0,.2)'; for (let yy = 8; yy < h; yy += 12) ctx.fillRect(x, by - h + yy, w, 2);
  const ap = by - h - w * 0.4; ctx.fillStyle = '#f2ecff'; ctx.beginPath(); ctx.moveTo(x - 12, by - h + 6); ctx.lineTo(x + w / 2, ap); ctx.lineTo(x + w + 12, by - h + 6); ctx.fill();
  ctx.fillStyle = '#b8a8e0'; ctx.fillRect(x - 12, by - h + 4, w + 24, 6); for (let k = 0; k < w / 14; k++) { ctx.beginPath(); ctx.moveTo(x - 10 + k * 14, by - h + 10); ctx.lineTo(x - 4 + k * 14, by - h + 10); ctx.lineTo(x - 7 + k * 14, by - h + 17 + (k % 3) * 4); ctx.fill(); }
  for (let k = 0; k <= w / 16; k++) { ctx.globalAlpha = 0.6 + 0.4 * Math.sin(frame / 9 + k + seed); rect(x - 10 + k * 16, by - h + 12 + (k % 2) * 3, 4, 4, ['#ff5c8a', '#ffd34d', '#5cc8ff', '#7be08a'][k % 4]); } ctx.globalAlpha = 1;
  const cx2 = x + w * 0.72; rect(cx2, ap + 10, 14, 30, '#5a3a6a'); rect(cx2 - 2, ap + 6, 18, 6, '#fff');
  for (let k = 0; k < 4; k++) { const t = ((frame * 0.5 + k * 18 + seed * 7) % 72) / 72; ctx.globalAlpha = (1 - t) * 0.35; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx2 + 7 + t * 14, ap - t * 46, 4 + t * 7, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
  [0.18, 0.62].forEach((f, i) => { const wx = x + w * f, wy = by - h + 20; if (lit[i]) { ctx.globalAlpha = 0.25 + 0.05 * Math.sin(frame / 14 + seed); ctx.fillStyle = '#ffb84a'; ctx.beginPath(); ctx.arc(wx + 9, wy + 9, 24, 0, 7); ctx.fill(); ctx.globalAlpha = 1; rect(wx, wy, 18, 18, '#ffc85a'); rect(wx + 8, wy, 2, 18, '#6a3a2a'); rect(wx, wy + 8, 18, 2, '#6a3a2a'); } else rect(wx, wy, 18, 18, '#2a1a40'); rect(wx - 2, wy + 18, 22, 3, '#fff'); });
  rect(x + w * 0.4, by - 36, 16, 36, '#3a2218'); ctx.strokeStyle = '#2a9a5a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x + w * 0.4 + 8, by - 26, 6, 0, 7); ctx.stroke(); rect(x + w * 0.4 + 6, by - 21, 4, 4, '#ff5c8a');
}
function drawGround(pl, x0, x1) {
  const g = ctx.createLinearGradient(0, pl.y, 0, H); g.addColorStop(0, '#5a3a86'); g.addColorStop(1, '#24123e'); ctx.fillStyle = g; ctx.fillRect(x0, pl.y, x1 - x0, H - pl.y);
  for (let r = 0, yy = pl.y + 16; yy < H; r++, yy += 18) {   /* cobblestones */
    const off = r % 2 ? 22 : 0;
    for (let wx = Math.floor((x0 + camX - off) / 44) * 44 + off; wx < x1 + camX; wx += 44) {
      const bx = wx - camX; ctx.fillStyle = (Math.floor(wx / 44) + r) % 3 ? 'rgba(120,80,190,.35)' : 'rgba(80,50,140,.35)'; ctx.fillRect(bx + 1, yy + 1, 42, 16);
      ctx.fillStyle = 'rgba(20,6,50,.55)'; ctx.fillRect(bx, yy, 44, 2); ctx.fillRect(bx, yy, 2, 18);
    }
  }
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x0, pl.y + 12);
  for (let bx = x0; bx <= x1 + 12; bx += 12) ctx.lineTo(bx, pl.y - 5 + Math.sin((bx + camX) / 26) * 3 + Math.sin((bx + camX) / 9) * 1.5);
  ctx.lineTo(x1, pl.y + 12); ctx.fill(); ctx.fillStyle = '#d6c8f4'; ctx.fillRect(x0, pl.y + 6, x1 - x0, 5);
  ctx.fillStyle = '#cfe8ff'; for (let wx = Math.ceil((x0 + camX) / 22) * 22; wx < x1 + camX; wx += 22) { const bx = wx - camX, ih = 6 + (wx * 7) % 12; ctx.beginPath(); ctx.moveTo(bx, pl.y + 10); ctx.lineTo(bx + 8, pl.y + 10); ctx.lineTo(bx + 4, pl.y + 10 + ih); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,255,255,.8)'; for (let bx = Math.ceil((x0 + camX) / 53) * 53 - camX; bx < x1; bx += 53) if ((frame + bx) % 90 < 30) ctx.fillRect(bx, pl.y - 9 + Math.sin((bx + camX) / 26) * 3, 3, 3);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; if (pl.x > 0 && pl.x - camX > -2) ctx.fillRect(x0, pl.y, 6, H - pl.y); if (pl.x + pl.w - camX < W) ctx.fillRect(x1 - 6, pl.y, 6, H - pl.y);
}
function drawBackground() {
  const P = palette();
  const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, P.s0); sky.addColorStop(0.55, P.s1); sky.addColorStop(1, P.s2);
  ctx.fillStyle = sky; ctx.fillRect(-10, -10, W + 20, H + 20);
  for (const s of stars) rect(s.x, s.y, s.s, s.s, `rgba(255,235,255,${0.5 + 0.5 * Math.sin(frame / 30 + s.x)})`);
  const mg = ctx.createRadialGradient(220, 110, 20, 220, 110, 200); mg.addColorStop(0, 'rgba(255,220,240,.4)'); mg.addColorStop(1, 'rgba(255,220,240,0)'); ctx.fillStyle = mg; ctx.fillRect(0, 0, 440, 320);
  ctx.fillStyle = '#ffe9f4'; ctx.beginPath(); ctx.arc(220, 110, 66, 0, 7); ctx.fill(); ctx.fillStyle = '#f2cfe3'; [[198, 90, 13], [242, 130, 10], [238, 82, 6], [204, 132, 7], [262, 100, 5]].forEach(([a, b, r]) => { ctx.beginPath(); ctx.arc(a, b, r, 0, 7); ctx.fill(); });
  drawSleigh((frame * 0.35) % 1500 - 200, 118 - Math.sin(frame / 200) * 10);
  for (let b = 0; b < 3; b++) {   /* aurora curtains */
    ctx.fillStyle = AURG[b]; ctx.globalAlpha = 0.75 + 0.2 * Math.sin(frame / 70 + b);
    for (let x = 0; x < W; x += 6) { const y0 = 40 + b * 26 + Math.sin(x / 120 + frame / 90 + b * 2) * 34, hh = 90 + Math.sin(x / 37 + frame / 50 + b) * 30; ctx.fillRect(x, y0, 6, hh); }
  }
  ctx.globalAlpha = 1;
  const fogC = hx(P.s2).join(','), haze = (y0, y1, al) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(${fogC},0)`); g.addColorStop(1, `rgba(${fogC},${al})`); ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0); };
  [[0.07, 0.85, 0.55], [0.14, 0.6, 0.9]].forEach(([par, sc, al], L) => {
    ctx.globalAlpha = al; peaks.forEach((m, i) => {
      const x = m.x + (L ? 85 : 0) - camX * par, hh = m.h * sc, w = m.w; if (x < -w || x > W + w) return;
      ctx.fillStyle = L ? mixc(P.far, '#000000', 0.25) : P.far; ctx.beginPath(); ctx.moveTo(x - w / 2, GROUND); ctx.lineTo(x, GROUND - 40 - hh); ctx.lineTo(x + w / 2, GROUND); ctx.fill();
      ctx.fillStyle = P.snow; ctx.globalAlpha = al * 0.55; ctx.beginPath(); ctx.moveTo(x, GROUND - 40 - hh); ctx.lineTo(x + w * 0.12, GROUND - 40 - hh * 0.72); ctx.lineTo(x + w * 0.04, GROUND - 40 - hh * 0.78); ctx.lineTo(x - w * 0.02, GROUND - 40 - hh * 0.68); ctx.lineTo(x - w * 0.12, GROUND - 40 - hh * 0.72); ctx.fill(); ctx.globalAlpha = al;
    }); ctx.globalAlpha = 1;
  });
  haze(GROUND - 260, GROUND - 60, 0.35);
  [260, 1380, 2500].forEach((c) => { const cx3 = c - camX * 0.12; if (cx3 > -300 && cx3 < W + 300) drawCastle(cx3, GROUND - 50, 1, P); });
  ctx.globalAlpha = 0.85; for (const t of farTrees) { const x = t.x - camX * 0.25; if (x > -60 && x < W + 60) pine(x, GROUND - 24, t.h, t.h * 0.5, P.far, P.snow); } ctx.globalAlpha = 1;
  haze(GROUND - 200, GROUND - 20, 0.4);
  for (const h of houses) { const x = h.x - camX * 0.45; if (x > -200 && x < W + 60) cabin(x, GROUND - 12, h.w, h.h, P, h.s, h.lit); }
  haze(GROUND - 120, GROUND, 0.25);
  for (const t of nearTrees) { const x = t.x - camX * 0.7; if (x > -90 && x < W + 90) pine(x, GROUND + 6, t.h, t.h * 0.55, P.near, P.snow); }
  drawGarland();
}
function drawPlatform(pl, i) {
  const x = pl.x - camX; if (x + pl.w < 0 || x > W) return; const x0 = Math.max(0, x), x1 = Math.min(W, x + pl.w);
  if (pl.ground) { drawGround(pl, x0, x1); return; }
  rect(x0, pl.y, x1 - x0, pl.h, '#4e2f78'); ctx.fillStyle = '#2c1650';
  for (let r = 0; r < 2; r++) { ctx.fillRect(x0, pl.y + 9 + r * 10, x1 - x0, 2); const off = (((x + (r ? 14 : 0)) % 28) + 28) % 28; for (let bx = x0 - off; bx < x1; bx += 28) if (bx > x0) ctx.fillRect(bx, pl.y + r * 10, 2, 10); }
  ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(x0, pl.y + 2, x1 - x0, 2);
  rect(x0, pl.y - 6, x1 - x0, 8, '#fff'); rect(x0, pl.y + 2, x1 - x0, 3, '#d6c8f0');
  for (let bx = Math.ceil(x0 / 24) * 24; bx < x1; bx += 24) rect(bx + ((bx * 7) % 5), pl.y - 9, 10 + (bx % 3) * 2, 4, '#fff');
  if (!pl.ground) for (let bx = Math.ceil(x0 / 28) * 28; bx < x1; bx += 28) { ctx.fillStyle = '#d6ecff'; ctx.beginPath(); ctx.moveTo(bx, pl.y + pl.h); ctx.lineTo(bx + 8, pl.y + pl.h); ctx.lineTo(bx + 4, pl.y + pl.h + 8 + (bx % 3) * 5); ctx.fill(); }
}
function drawDecor(d) {
  const x = d.x - camX; if (x < -60 || x > W + 60) return;
  if (d.t === 0) { for (let i = 0; i < 5; i++) { rect(x + i * 12 - 30, GROUND - 38, 8, 38, '#8a5a3a'); rect(x + i * 12 - 30, GROUND - 40, 8, 4, '#fff'); } rect(x - 32, GROUND - 28, 64, 5, '#8a5a3a'); ctx.strokeStyle = '#2a9a5a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, GROUND - 22, 9, 0, 7); ctx.stroke(); rect(x - 3, GROUND - 14, 6, 5, '#ff5c8a'); }
  else if (d.t === 1) { rect(x - 20, GROUND - 6, 40, 6, '#fff'); rect(x - 12, GROUND - 12, 24, 6, '#fff'); rect(x - 4, GROUND - 16, 8, 4, '#fff'); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x + 14, GROUND - 4); ctx.lineTo(x + 14, GROUND - 34); ctx.arc(x + 21, GROUND - 34, 7, Math.PI, 0); ctx.stroke(); ctx.strokeStyle = '#ff3d6e'; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]); }
  else if (d.t === 2) { rect(x - 12, GROUND - 22, 24, 22, '#ff5c8a'); rect(x - 2, GROUND - 22, 4, 22, '#ffd34d'); rect(x - 12, GROUND - 13, 24, 4, '#ffd34d'); rect(x - 6, GROUND - 28, 12, 6, '#ffd34d'); rect(x + 12, GROUND - 16, 16, 16, '#5cc8ff'); rect(x + 18, GROUND - 16, 4, 16, '#fff'); }
  else if (d.t === 3) { rect(x - 3, GROUND - 100, 6, 100, '#3a2a4a'); rect(x - 10, GROUND - 108, 20, 5, '#3a2a4a'); const fl = 0.3 + 0.05 * Math.sin(frame / 7 + d.x); ctx.globalAlpha = fl; ctx.fillStyle = '#ffc85a'; ctx.beginPath(); ctx.arc(x, GROUND - 90, 46, 0, 7); ctx.fill(); ctx.globalAlpha = 1; rect(x - 7, GROUND - 98, 14, 18, '#ffd878'); rect(x - 3, GROUND - 94, 6, 10, '#fff4c0'); ctx.strokeStyle = '#2a9a5a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, GROUND - 64, 9, 0, 7); ctx.stroke(); rect(x - 6, GROUND - 58, 12, 6, '#ff3d6e'); rect(x - 2, GROUND - 60, 4, 4, '#ffd34d'); }
  else if (d.t === 4) { pine(x, GROUND, 100, 62, '#1f7a4a', '#fff', true); rect(x - 4, GROUND - 112, 8, 10, '#ffd34d'); }
  else if (d.t === 6) { rect(x - 3, GROUND - 46, 6, 46, '#6a3a22'); rect(x - 26, GROUND - 62, 46, 22, '#8a5030'); rect(x - 26, GROUND - 66, 46, 5, '#fff'); ctx.fillStyle = '#8a5030'; ctx.beginPath(); ctx.moveTo(x + 20, GROUND - 64); ctx.lineTo(x + 36, GROUND - 51); ctx.lineTo(x + 20, GROUND - 38); ctx.fill(); rect(x - 18, GROUND - 53, 30, 4, '#ffe9b0'); ctx.fillStyle = '#ffe9b0'; ctx.beginPath(); ctx.moveTo(x + 12, GROUND - 60); ctx.lineTo(x + 25, GROUND - 51); ctx.lineTo(x + 12, GROUND - 42); ctx.fill(); }
  else if (d.t === 7) { drawXmasTree(d.x, 0.62); }
  else { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, GROUND - 14, 15, 0, 7); ctx.arc(x, GROUND - 36, 11, 0, 7); ctx.fill(); rect(x - 12, GROUND - 30, 24, 5, '#5cc8ff'); rect(x - 9, GROUND - 52, 18, 4, '#2a1a3a'); rect(x - 6, GROUND - 62, 12, 11, '#2a1a3a'); rect(x - 5, GROUND - 40, 3, 3, '#2a1a3a'); rect(x + 3, GROUND - 40, 3, 3, '#2a1a3a'); rect(x - 1, GROUND - 36, 9, 3, '#ff9a3a'); rect(x - 2, GROUND - 14, 3, 3, '#2a1a3a'); }
}
function drawGift(g) {
  const y = g.y + Math.sin(frame / 15 + g.x) * 3, x = g.x - camX; if (x < -40 || x > W + 40) return;
  rect(x, y + 6, 24, 18, g.c); rect(x - 2, y + 2, 28, 7, g.c); rect(x + 10, y + 2, 4, 22, '#fff'); rect(x - 2, y + 4, 28, 3, '#fff'); rect(x + 4, y - 3, 6, 5, '#fff'); rect(x + 14, y - 3, 6, 5, '#fff');
  ctx.globalAlpha = 0.2; ctx.fillStyle = '#ffd34d'; ctx.beginPath(); ctx.arc(x + 12, y + 14, 26, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  if ((frame + Math.floor(g.x)) % 60 < 8) { rect(x + 10, y - 12, 4, 4, '#fff'); rect(x + 6, y - 10, 12, 1, '#fff'); rect(x + 11, y - 14, 1, 8, '#fff'); }
}
function drawFlyer(f) {
  if (!f.alive) return; const x = f.x - camX, y = f.cy; if (x < -40 || x > W + 40) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(frame / 40); ctx.strokeStyle = '#bff4ff'; ctx.lineWidth = 3; ctx.beginPath();
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 16, Math.sin(a) * 16); ctx.moveTo(Math.cos(a) * 9, Math.sin(a) * 9); ctx.lineTo(Math.cos(a + 0.6) * 14, Math.sin(a + 0.6) * 14); }
  ctx.stroke(); ctx.restore(); rect(x - 5, y - 5, 10, 10, '#ff7ab0'); rect(x - 3, y - 3, 6, 6, '#fff'); rect(x - 3, y - 2, 2, 2, '#2a1a3a'); rect(x + 1, y - 2, 2, 2, '#2a1a3a');
}
function drawCheckpoint(c) {
  const x = c - camX; if (x < -40 || x > W + 40) return; const on = ckX >= c;
  rect(x - 2, GROUND - 90, 4, 90, '#7a5a6a'); ctx.fillStyle = on ? '#ff5c8a' : '#8a6a9a'; ctx.beginPath(); ctx.moveTo(x + 2, GROUND - 90); ctx.lineTo(x + 40, GROUND - 78 + Math.sin(frame / 8) * 3); ctx.lineTo(x + 2, GROUND - 62); ctx.fill();
  rect(x - 5, GROUND - 94, 10, 6, on ? '#ffd34d' : '#8a6a9a');
}
function drawSpike(s) {
  const x = s - camX; if (x < -40 || x > W + 40) return;
  for (let k = 0; k < 3; k++) { const bx = x + k * 12; ctx.fillStyle = '#9fe0ff'; ctx.beginPath(); ctx.moveTo(bx, GROUND); ctx.lineTo(bx + 6, GROUND - 24 + (k % 2) * 6); ctx.lineTo(bx + 12, GROUND); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(bx + 3, GROUND); ctx.lineTo(bx + 6, GROUND - 22 + (k % 2) * 6); ctx.lineTo(bx + 7, GROUND); ctx.fill(); }
}
function drawSnowman(sn) {
  const x = sn.x - camX; if (!sn.alive || x < -40 || x > W + 40) return; const b = Math.sin(frame / 10 + sn.x) * 1.5;
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, GROUND - 14, 15, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x, GROUND - 34 + b, 11, 0, 7); ctx.fill();
  rect(x - 12, GROUND - 28 + b, 24, 5, '#ff4d6e'); rect(x + 6, GROUND - 26 + b, 5, 12, '#ff4d6e'); rect(x - 9, GROUND - 52 + b, 18, 4, '#2a1a3a'); rect(x - 6, GROUND - 62 + b, 12, 11, '#2a1a3a');
  rect(x - 5, GROUND - 38 + b, 3, 3, '#2a1a3a'); rect(x + 3, GROUND - 38 + b, 3, 3, '#2a1a3a'); rect(x - 1, GROUND - 34 + b, 8, 3, '#ff9a3a'); rect(x - 2, GROUND - 14, 3, 3, '#2a1a3a'); rect(x - 2, GROUND - 6, 3, 3, '#2a1a3a');
}
function drawPeople() {
  const bx = ENDX + 95 - camX;
  if (bx > -60 && bx < W + 60) {
    drawBoy(bx, GROUND, 1.55, -1, state === 'meet' ? 'happy' : 'idle');
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const lg = ctx.createRadialGradient(bx, GROUND - 44, 2, bx, GROUND - 44, 38);
    lg.addColorStop(0, `rgba(255,200,230,${0.22 + 0.08 * Math.sin(frame / 9)})`); lg.addColorStop(1, 'rgba(255,200,230,0)'); ctx.fillStyle = lg; ctx.fillRect(bx - 50, GROUND - 90, 100, 100); ctx.restore();
  }
  for (const f of floaters) ctx.drawImage(HEART, f.x - camX, f.y, 21, 18);
}
function drawGirl(p) {
  if (invuln > 0 && Math.floor(frame / 5) % 2) return;
  const pose = !p.onGround ? 'jump' : p.vx ? 'run' : state === 'meet' ? 'happy' : 'idle';
  drawGirlPose({ x: p.x - camX + p.w / 2, y: p.y + p.h + 1, s: 0.95, dir: p.face, pose, vy: p.vy });
}
function drawEnd() {
  const gx = ENDX - 60 - camX;
  if (ENDX - camX > -320 && ENDX - camX < W + 320) { drawEndHouse(ENDX + 35); drawXmasTree(ENDX + 395, 0.85); drawXmasTree(ENDX - 150, 0.7); }
  if (gx < -80 || gx > W + 80) return;
  if (gifts < CONFIG.gifts) { for (let i = 0; i < 9; i++) { ctx.globalAlpha = 0.3 + 0.3 * Math.sin(frame / 8 + i); rect(gx + 22, GROUND - 20 - i * 20, 6, 14, '#ff9ac2'); } ctx.globalAlpha = 1; if (player.x > ENDX - 500) { ctx.font = `10px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText('COLLECT ALL GIFTS!', gx, GROUND - 210); ctx.textAlign = 'left'; } }
}
/* ================= v2: chibi characters + prettier scenes ================= */
const OUT = '#2e1228';
const fillS = (g, c, st = true) => { g.fillStyle = c; g.fill(); if (st) g.stroke(); };
const AURG = [['rgba(80,255,210,.6)', 'rgba(90,160,255,.36)'], ['rgba(190,110,255,.5)', 'rgba(255,120,200,.3)'], ['rgba(110,200,255,.46)', 'rgba(120,255,200,.28)']].map(([c1, c2]) => { const g = ctx.createLinearGradient(0, 30, 0, 260); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.3, c1); g.addColorStop(0.65, c2); g.addColorStop(1, 'rgba(0,0,0,0)'); return g; });
function drawChibi(o) {
  const g = o.g || ctx, { x, y, s = 1, dir = 1, who = 'girl', pose = 'idle', letter = false } = o, t = o.t === undefined ? frame : o.t;
  const girl = who === 'girl', run = pose === 'run', air = pose === 'jump', sit = pose === 'sad', give = pose === 'give', wave = pose === 'wave';
  const sw = Math.sin(t * 0.3), up = -(run ? Math.abs(sw) * 2.5 : air ? 0 : Math.sin(t * 0.07) * 1.2);
  const hs = run ? 7 + sw * 3 : air ? -2 : Math.sin(t * 0.05) * 2 + 1, hat = run ? -4 + sw * 2 : air ? 3 : Math.sin(t * 0.05 + 1) * 1.5;
  g.save(); g.translate(x, y); g.scale(dir * s, s); g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 1.7;
  g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(0, 1, sit ? 26 : 17, 4, 0, 0, 7); g.fill();
  if (sit) g.translate(0, 14);
  if (girl) {                      /* long hair streaming behind */
    const ty = air ? -28 : -16;
    g.beginPath(); g.moveTo(-13, -64 + up); g.bezierCurveTo(-25 - hs * 0.4, -58 + up, -27 - hs * 0.8, -36 + up, -22 - hs * 1.4, ty + up);
    g.lineTo(-15 - hs * 1.1, ty - 4 + up); g.lineTo(-11 - hs, ty + 2 + up); g.lineTo(-5 - hs * 0.5, ty - 3 + up); g.lineTo(-2, -34 + up); g.lineTo(8, -52 + up); g.closePath(); fillS(g, '#5a3220');
    g.strokeStyle = '#8a5232'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-14, -58 + up); g.quadraticCurveTo(-22 - hs * 0.6, -40 + up, -17 - hs, ty - 2 + up); g.stroke(); g.strokeStyle = OUT; g.lineWidth = 1.7;
  }
  if (!sit) {
    const leg = (hx2, a, lift) => {
      const fx = hx2 + a, fy = -lift;
      g.strokeStyle = girl ? '#ffe0cc' : '#3a3a5a'; g.lineWidth = 5.5; g.beginPath(); g.moveTo(hx2, -21 + up); g.lineTo(fx, fy - 9); g.stroke(); g.strokeStyle = OUT; g.lineWidth = 1.7;
      g.beginPath(); g.moveTo(fx - 4.8, fy - 12); g.lineTo(fx + 4.8, fy - 12); g.lineTo(fx + 4.8, fy - 6); g.lineTo(fx + 10, fy - 4); g.lineTo(fx + 10, fy); g.lineTo(fx - 4.8, fy); g.closePath(); fillS(g, girl ? '#b52a40' : '#6a3a22');
      g.beginPath(); g.roundRect(fx - 6, fy - 15, 12, 4.5, 2); fillS(g, '#fff');
    };
    leg(-4, air ? -5 : run ? -sw * 8 : -3, air ? 7 : run ? Math.max(0, -sw) * 5 : 0); leg(5, air ? 6 : run ? sw * 8 : 2, air ? 3 : run ? Math.max(0, sw) * 5 : 0);
  } else { g.beginPath(); g.ellipse(0, -8, 23, 9, 0, 0, 7); fillS(g, '#d8283e'); g.beginPath(); g.ellipse(14, -3, 6, 4, 0, 0, 7); fillS(g, '#b52a40'); }
  const hw = girl ? 12 + (run ? Math.abs(sw) * 1.5 : 0) : 10, sk = run ? sw * 2 : 0, rc = girl ? '#d8283e' : '#c42a3c';
  const arm = (sx2, sy2, hx2, hy2) => {
    g.strokeStyle = OUT; g.lineWidth = 8.4; g.beginPath(); g.moveTo(sx2, sy2); g.lineTo(hx2, hy2); g.stroke();
    g.strokeStyle = rc; g.lineWidth = 5.4; g.beginPath(); g.moveTo(sx2, sy2); g.lineTo(hx2, hy2); g.stroke();
    g.strokeStyle = OUT; g.lineWidth = 1.7; g.beginPath(); g.arc(hx2, hy2, 3.6, 0, 7); fillS(g, '#fff');
  };
  arm(-7, -41 + up, run ? -9 - sw * 5 : air ? -13 : -10, run ? -31 + up : air ? -50 : -29 + up);
  g.beginPath(); g.moveTo(-8, -44 + up); g.lineTo(8, -44 + up); g.lineTo(hw + 2 + sk, -21 + up);
  if (girl) for (let i = 4; i >= -4; i--) g.lineTo(i * hw / 4 + sk * 0.5, -19 + up + (i % 2 ? 2 : 0)); else { g.lineTo(hw + 2 + sk, -20 + up); g.lineTo(-hw - 2 + sk, -20 + up); }
  g.lineTo(-hw - 2 + sk, -21 + up); g.closePath(); fillS(g, rc);
  g.fillStyle = 'rgba(0,0,0,.13)'; g.beginPath(); g.moveTo(3, -43 + up); g.lineTo(8, -44 + up); g.lineTo(hw + 2 + sk, -21 + up); g.lineTo(5, -21 + up); g.fill();
  g.beginPath(); g.roundRect(-hw - 3 + sk, -25 + up, 2 * hw + 6, 6, 3); fillS(g, '#fff');
  g.beginPath(); g.roundRect(-8, -36 + up, 16, 3, 1); fillS(g, '#3a1a2a'); g.fillStyle = '#ffd34d'; g.fillRect(-2.5, -37 + up, 5, 5);
  if (!girl) { g.fillStyle = '#fff'; g.fillRect(-1.5, -43 + up, 3, 7); }
  g.beginPath(); g.ellipse(0, -44 + up, 10, 3.6, 0, 0, 7); fillS(g, girl ? '#fff' : '#f4f0ff');
  if (!girl) { g.fillStyle = '#d8283e'; g.fillRect(-9, -45 + up, 4, 3); g.fillRect(-1, -45 + up, 4, 3); g.fillRect(6, -45 + up, 4, 3); g.beginPath(); g.roundRect(4, -44 + up, 5, 14, 2); fillS(g, '#f4f0ff'); }
  let nx = run ? 9 + Math.sin(-sw * 0.9) * 11 : 10, ny = run ? -41 + up + Math.cos(sw * 0.9) * 11 : -29 + up;
  if (air) { nx = 14; ny = -54; } if (wave) { nx = 15 + Math.sin(t * 0.25) * 4; ny = -66 + up; } if (give) { nx = 24; ny = -40 + up + Math.sin(t * 0.1); } if (sit) { nx = 9; ny = -46 + up; }
  arm(7, -41 + up, nx, ny);
  if (letter) {
    g.save(); g.translate(nx + 6, ny - 2); g.rotate(-0.15); g.beginPath(); g.roundRect(-11, -8, 22, 15, 1.5); fillS(g, '#fff6ec');
    g.strokeStyle = '#d8b8a8'; g.beginPath(); g.moveTo(-11, -8); g.lineTo(0, 0); g.lineTo(11, -8); g.stroke();
    g.fillStyle = '#ff3d6e'; g.beginPath(); g.moveTo(0, 5); g.bezierCurveTo(-6, 0, -3, -4, 0, -1); g.bezierCurveTo(3, -4, 6, 0, 0, 5); g.fill(); g.restore();
  }
  /* head */
  g.save(); g.translate(1, -54 + up); if (sit) g.rotate(0.14);
  g.beginPath(); g.arc(0, 0, 16.5, 0, 7); fillS(g, '#ffe0cc');
  g.fillStyle = 'rgba(255,120,150,.55)'; g.beginPath(); g.ellipse(-9.5, 6.5, 3.6, 2.3, 0, 0, 7); g.ellipse(9.5, 6.5, 3.6, 2.3, 0, 0, 7); g.fill();
  for (const e of [-6, 6.5]) {
    if (!girl && !sit) { g.strokeStyle = OUT; g.lineWidth = 2; g.beginPath(); g.arc(e, 2.5, 3.2, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
    else {
      g.fillStyle = '#2a1a2a'; g.beginPath(); g.ellipse(e, 0, 3.9, 5.6, 0, 0, 7); g.fill();
      g.fillStyle = sit ? '#7ac0d0' : '#4aa862'; g.beginPath(); g.ellipse(e, 1.6, 3.1, 3.8, 0, 0, 7); g.fill();
      g.fillStyle = '#1a1020'; g.beginPath(); g.ellipse(e, 1, 1.6, 2.4, 0, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(e - 1.4, -1.8, 1.6, 0, 7); g.arc(e + 1.3, 3, 0.9, 0, 7); g.fill();
      g.strokeStyle = OUT; g.lineWidth = 1.2; g.beginPath(); g.arc(e, -0.4, 4.1, Math.PI * 1.12, Math.PI * 1.88); g.stroke();
    }
    if (sit) { g.fillStyle = 'rgba(150,220,255,.85)'; g.fillRect(e - 1, 6, 2.2, 9 + Math.sin(t * 0.2 + e) * 2); }
  }
  g.strokeStyle = girl ? '#5a3220' : '#2a1a1a'; g.lineWidth = 1.8; g.beginPath();
  if (sit) { g.moveTo(-9, -6); g.lineTo(-3, -9); g.moveTo(10, -6); g.lineTo(4, -9); } else if (!girl) { g.moveTo(-9, -9); g.lineTo(-3, -10); g.moveTo(4, -10); g.lineTo(10, -9); }
  g.stroke(); g.strokeStyle = '#b04050'; g.lineWidth = 1.6;
  if (!girl && !sit) { g.beginPath(); g.arc(0, 7.5, 4.2, 0.05 * Math.PI, 0.95 * Math.PI); g.closePath(); g.strokeStyle = OUT; fillS(g, '#a03040'); }
  else { g.beginPath(); if (sit) g.arc(0, 13, 3, Math.PI * 1.15, Math.PI * 1.85); else g.arc(0, 8, give || wave ? 4 : 3, 0.12 * Math.PI, 0.88 * Math.PI); g.stroke(); }
  g.strokeStyle = OUT; g.lineWidth = 1.7; const hc = girl ? '#7a4528' : '#3a2828';
  g.beginPath(); g.moveTo(-16.5, 1); g.bezierCurveTo(-17.5, -14, -8, -20, 0, -20); g.bezierCurveTo(9, -20, 17.5, -14, 16.5, 1);
  [[15, -12], [11, -9], [6, -14], [1, -10], [-4, -15], [-9, -10], [-14, -13]].forEach(([a, b]) => g.lineTo(a, b)); g.closePath(); fillS(g, hc);
  g.strokeStyle = girl ? '#b0703c' : '#6a4a48'; g.lineWidth = 2; g.beginPath(); g.moveTo(-10, -15); g.quadraticCurveTo(-2, -19, 6, -17); g.stroke(); g.strokeStyle = OUT; g.lineWidth = 1.7;
  if (girl) {
    g.beginPath(); g.moveTo(-16.5, -4); g.bezierCurveTo(-20, 4, -20, 13, -15, 19); g.lineTo(-12, 8); g.lineTo(-13, -4); g.closePath(); fillS(g, hc);
    g.beginPath(); g.moveTo(16.5, -4); g.bezierCurveTo(19, 2, 19, 8, 15.5, 12); g.lineTo(13, 4); g.lineTo(13, -4); g.closePath(); fillS(g, hc);
  }
  g.beginPath(); g.moveTo(-15, -16); g.bezierCurveTo(-15, -36, 11, -39, 15, -16); g.closePath(); fillS(g, '#d8283e');
  const tx = -26 + hat * 1.2, ty = -12 + (air ? -9 : 0) + (sit ? 6 : 0);
  g.beginPath(); g.moveTo(-9, -27); g.bezierCurveTo(-21, -37, tx - 5, ty - 14, tx, ty); g.bezierCurveTo(tx + 7, ty - 9, -12, -19, -5, -24); g.closePath(); fillS(g, '#d8283e');
  g.beginPath(); g.arc(tx, ty, 5.6, 0, 7); fillS(g, '#fff');
  g.beginPath(); g.roundRect(-18.5, -19, 37, 8.5, 4.2); fillS(g, '#fff');
  g.restore(); g.restore();
}
function drawPortrait() {
  const pc = $('portrait'); if (!pc) return; const g = pc.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 0, 56); bg.addColorStop(0, '#6a4ab0'); bg.addColorStop(1, '#3a2468'); g.fillStyle = bg; g.fillRect(0, 0, 56, 56);
  if (sheetOK) { g.imageSmoothingEnabled = false; g.drawImage(SHEET, 7 * 64 + 8, 0, 48, 48, 0, 0, 56, 56); }
  else drawChibi({ g, x: 27, y: 92, s: 1.15, dir: 1, who: 'girl', pose: 'idle', t: 0 });
}
/* ---- the girl uses your pixel-art sprite sheet (assets/girl_santa.png, 28 frames of 64x64) ---- */
const SHEET = new Image(); let sheetOK = false;
SHEET.onload = () => { sheetOK = true; drawPortrait(); }; SHEET.src = 'assets/girl_santa.png';
const IDLEF = [7, 7, 7, 8, 9, 8], RUNF = [21, 23, 22, 23], HAPPYF = [24, 25, 26, 27];
function drawGirlPose(o) {
  if (!sheetOK) { drawChibi({ ...o, who: 'girl' }); return; }
  const { x, y, dir = 1, pose = 'idle' } = o, t = o.t === undefined ? frame : o.t;
  let s = (o.s || 1) * 1.58; if (s > 2) s = Math.round(s);
  let fr = IDLEF[Math.floor(t / 12) % 6], bob = Math.sin(t * 0.07), rot = 0, sy = 1, flip = dir;
  if (pose === 'run') { fr = RUNF[Math.floor(t / 6) % 4]; bob = Math.abs(Math.sin(t * 0.3)) * 2; rot = dir * 0.05; }
  else if (pose === 'jump') { fr = (o.vy || 0) < 0 ? 11 : 12; bob = 0; rot = dir * 0.04; }
  else if (pose === 'wave') { fr = Math.floor(t / 18) % 2 ? 11 : 24; }
  else if (pose === 'happy') { fr = HAPPYF[Math.floor(t / 9) % 4]; }
  else if (pose === 'face') { fr = dir < 0 ? 6 : 0; flip = 1; }
  else if (pose === 'back') { fr = 3; flip = 1; bob = Math.sin(t * 0.06) * 1.5; }
  else if (pose === 'sad') { fr = 20; rot = -0.09; sy = 0.93; bob = 0; }
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(x, y + 1, 18 * s / 1.5, 4 * s / 1.5, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.translate(Math.round(x), Math.round(y - bob * s / 1.5)); ctx.rotate(rot); ctx.scale(flip * s, s * sy); ctx.imageSmoothingEnabled = false;
  ctx.drawImage(SHEET, fr * 64, 0, 64, 64, -31, -63, 64, 64); ctx.restore();
  if (pose === 'sad') for (let k = 0; k < 2; k++) { const tt = (t * 0.8 + k * 20) % 40; ctx.fillStyle = 'rgba(160,225,255,.9)'; ctx.fillRect(Math.round(x + (k ? 6 : -9) * s), Math.round(y - (25 - tt * 0.4) * s), 2 * s, 3 * s); }
}
/* the boy: same chunky pixel look (drawn small once, then scaled up with no smoothing) */
const BOYC = (() => {
  const c = document.createElement('canvas'); c.width = 72; c.height = 72; const g = c.getContext('2d');
  drawChibi({ g, x: 36, y: 69, s: 0.66, dir: 1, who: 'boy', pose: 'give', letter: true, t: 0 });
  const d = g.getImageData(0, 0, 72, 72); for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 110 ? 255 : 0; g.putImageData(d, 0, 0); return c;
})();
/* ---- the boy uses your pixel-art sprite sheet (assets/boy.png, 23 frames of 64x64) ---- */
const BOYSHEET = new Image(); let boyOK = false;
BOYSHEET.onload = () => { boyOK = true; }; BOYSHEET.src = 'assets/boy.png';
const BOY_IDLE = [3, 14, 15, 22, 15, 14, 3, 16];   /* front-facing, holding the letter (16 = blink) */
const BOY_HAPPY = [18, 0, 18, 22];                  /* big smile, letter ready to hand over */
function drawBoy(x, y, s, dir, pose = 'idle') {
  if (!boyOK) { drawBoyOld(x, y, s, dir); return; }
  const fr = pose === 'happy' ? BOY_HAPPY[Math.floor(frame / 14) % BOY_HAPPY.length] : BOY_IDLE[Math.floor(frame / 16) % BOY_IDLE.length];
  const bob = Math.abs(Math.sin(frame * 0.07)) * 1.2 * s;
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(x, y + 1, 16 * s, 3.6 * s, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.translate(Math.round(x), Math.round(y - bob)); ctx.scale(s, s); ctx.imageSmoothingEnabled = false;
  ctx.drawImage(BOYSHEET, fr * 64, 0, 64, 64, -32, -63, 64, 64); ctx.restore();
}
function drawBoyOld(x, y, s, dir) {
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.ellipse(x, y + 1, 18 * s / 1.5, 4 * s / 1.5, 0, 0, 7); ctx.fill();
  ctx.save(); ctx.translate(Math.round(x), Math.round(y + Math.round(Math.sin(frame / 18)) * s)); ctx.scale(dir * s, s); ctx.imageSmoothingEnabled = false; ctx.drawImage(BOYC, -36, -69); ctx.restore();
}
function giftBox(x, y, w, c) {
  rect(x, y - w, w, w, c); rect(x + w / 2 - 2, y - w, 4, w, '#fff'); rect(x, y - w / 2 - 2, w, 4, '#fff');
  rect(x + w / 2 - 7, y - w - 5, 6, 6, '#fff'); rect(x + w / 2 + 1, y - w - 5, 6, 6, '#fff');
}
function drawSleigh(x, y) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#1a0c3e'; ctx.strokeStyle = '#1a0c3e'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, -2); ctx.quadraticCurveTo(4, 14, 22, 14); ctx.lineTo(56, 14); ctx.quadraticCurveTo(62, 8, 60, -6); ctx.lineTo(46, -4); ctx.quadraticCurveTo(36, -2, 28, -8); ctx.lineTo(10, -6); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-2, 20); ctx.quadraticCurveTo(-6, 26, 6, 26); ctx.lineTo(60, 26); ctx.stroke();
  ctx.beginPath(); ctx.arc(24, -12, 6, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(19, -15); ctx.lineTo(24, -26); ctx.lineTo(29, -14); ctx.fill();
  ctx.beginPath(); ctx.arc(8, -8, 10, 0, 7); ctx.fill();
  for (let i = 0; i < 4; i++) {
    const rx = 74 + i * 26, ph = frame / 6 + i, gy = Math.sin(ph) * 3; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(i ? rx - 20 : 58, i ? Math.sin(ph - 1) * 3 : 2); ctx.lineTo(rx, gy); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(rx + 6, gy, 9, 4, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(rx + 16, gy - 4, 3.2, 0, 7); ctx.fill();
    ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(rx + 16, gy - 6); ctx.lineTo(rx + 13, gy - 13); ctx.moveTo(rx + 16, gy - 6); ctx.lineTo(rx + 20, gy - 13); ctx.stroke();
    for (const lg of [0, 6]) { ctx.beginPath(); ctx.moveTo(rx + 1 + lg, gy + 3); ctx.lineTo(rx + 1 + lg + Math.sin(ph + lg) * 6, gy + 11); ctx.stroke(); }
  }
  ctx.restore();
}
function drawCastle(x, by, s, P) {
  const body = mixc(P.far, '#10083a', 0.55), side = mixc(P.far, '#2a1a6a', 0.35), roof = mixc(P.far, '#3a2a8a', 0.2);
  ctx.save(); ctx.translate(x, by); ctx.scale(s, s);
  ctx.fillStyle = mixc(P.snow, P.far, 0.4); ctx.beginPath(); ctx.ellipse(0, 4, 230, 46, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = body; ctx.fillRect(-92, -86, 184, 86);
  const tower = (tx, w, h, rh, wins) => {
    ctx.fillStyle = body; ctx.fillRect(tx - w / 2, -h, w, h); ctx.fillStyle = side; ctx.fillRect(tx + w * 0.15, -h, w * 0.35, h);
    ctx.fillStyle = roof; ctx.beginPath(); ctx.moveTo(tx - w / 2 - 4, -h); ctx.lineTo(tx, -h - rh); ctx.lineTo(tx + w / 2 + 4, -h); ctx.fill();
    ctx.fillStyle = 'rgba(235,228,255,.85)'; ctx.beginPath(); ctx.moveTo(tx - w * 0.2, -h - rh * 0.6); ctx.lineTo(tx, -h - rh); ctx.lineTo(tx + w * 0.2, -h - rh * 0.6); ctx.fill();
    ctx.fillStyle = body; ctx.fillRect(tx - 0.8, -h - rh - 14, 1.6, 14); ctx.fillStyle = '#ff7ab0'; ctx.beginPath(); ctx.moveTo(tx + 0.8, -h - rh - 14); ctx.lineTo(tx + 9, -h - rh - 10); ctx.lineTo(tx + 0.8, -h - rh - 6); ctx.fill();
    for (let k = 0; k < wins; k++) { ctx.fillStyle = Math.sin(frame / 30 + tx + k * 3) > -0.85 ? '#ffd27a' : '#5a3a3a'; ctx.fillRect(tx - 2.5, -h + 16 + k * 22, 5, 10); }
  };
  [[-126, 30, 96, 52, 3], [-84, 24, 128, 46, 4], [-36, 26, 112, 44, 3], [38, 26, 118, 44, 3], [84, 24, 132, 46, 4], [126, 30, 100, 52, 3], [0, 40, 168, 78, 5]].forEach((a) => tower(...a));
  ctx.fillStyle = '#ffd27a'; for (let k = 0; k < 9; k++) if (Math.sin(frame / 26 + k * 2) > -0.8) ctx.fillRect(-84 + k * 21, -52, 6, 10);
  ctx.restore();
}
/* ---- your pixel-art house (assets/house.png, 128x128). The door sits at x~41 of the image. ---- */
const HOUSEIMG = new Image(); let houseOK = false;
HOUSEIMG.onload = () => { houseOK = true; }; HOUSEIMG.src = 'assets/house.png';
function drawEndHouse(hx) {
  if (!houseOK) { drawEndHouseOld(hx); return; }
  const sc = 2.5, x = hx - camX; if (x < -340 || x > W + 80) return;
  const dx = x, dy = GROUND + 4 - 116 * sc;            /* snow base of the image (y=116) sits on the ground */
  ctx.save(); ctx.imageSmoothingEnabled = false; ctx.drawImage(HOUSEIMG, Math.round(dx), Math.round(dy), 128 * sc, 128 * sc); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const fl = 0.34 + 0.06 * Math.sin(frame / 7), wx = dx + 80 * sc, wy = dy + 87 * sc;                /* warm window glow */
  const wg = ctx.createRadialGradient(wx, wy, 6, wx, wy, 120); wg.addColorStop(0, `rgba(255,190,90,${fl})`); wg.addColorStop(1, 'rgba(255,190,90,0)'); ctx.fillStyle = wg; ctx.fillRect(wx - 130, wy - 130, 260, 260);
  const lx = dx + 41 * sc, ly = GROUND - 30, lg = ctx.createRadialGradient(lx, ly, 6, lx, ly, 150);   /* light spilling in front of the door */
  lg.addColorStop(0, 'rgba(255,200,120,.22)'); lg.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = lg; ctx.fillRect(lx - 160, ly - 120, 320, 200);
  ctx.restore();
  for (let k = 0; k < 4; k++) { const tt = ((frame * 0.5 + k * 22) % 88) / 88; ctx.globalAlpha = (1 - tt) * 0.35; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(dx + 84 * sc + Math.sin(tt * 5 + k) * 6 + tt * 18, dy + 22 * sc - tt * 60, 4 + tt * 8, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
}
function drawEndHouseOld(hx) {
  const x = hx - camX; if (x < -260 || x > W + 80) return; const w = 210, h = 140, by = GROUND + 4, cols = ['#ff5c8a', '#ffd34d', '#5cc8ff', '#7be08a'];
  const wg = ctx.createLinearGradient(0, by - h, 0, by); wg.addColorStop(0, '#8a5a3e'); wg.addColorStop(1, '#5a3424'); ctx.fillStyle = wg; ctx.fillRect(x, by - h, w, h);
  ctx.fillStyle = 'rgba(0,0,0,.22)'; for (let yy = 12; yy < h; yy += 14) ctx.fillRect(x, by - h + yy, w, 2);
  ctx.fillStyle = '#4a3070'; ctx.beginPath(); ctx.moveTo(x - 20, by - h + 8); ctx.lineTo(x + w / 2, by - h - 84); ctx.lineTo(x + w + 20, by - h + 8); ctx.fill();
  ctx.fillStyle = '#f4efff'; ctx.beginPath(); ctx.moveTo(x - 22, by - h + 10); ctx.lineTo(x + w / 2, by - h - 90); ctx.lineTo(x + w + 22, by - h + 10); ctx.lineTo(x + w + 6, by - h + 5); ctx.lineTo(x + w / 2, by - h - 66); ctx.lineTo(x - 6, by - h + 5); ctx.fill();
  ctx.fillStyle = '#cfe8ff'; for (let k = 0; k < 15; k++) { const ix = x - 14 + k * 16; ctx.beginPath(); ctx.moveTo(ix, by - h + 10); ctx.lineTo(ix + 7, by - h + 10); ctx.lineTo(ix + 3, by - h + 18 + (k % 3) * 4); ctx.fill(); }
  rect(x + w * 0.74, by - h - 70, 22, 46, '#6a4a5a'); rect(x + w * 0.74 - 3, by - h - 75, 28, 8, '#f4efff');
  for (let k = 0; k < 4; k++) { const tt = ((frame * 0.5 + k * 18) % 72) / 72; ctx.globalAlpha = (1 - tt) * 0.4; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + w * 0.74 + 11 + tt * 14, by - h - 78 - tt * 46, 4 + tt * 7, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
  for (let k = 0; k <= 13; k++) { ctx.globalAlpha = 0.6 + 0.4 * Math.sin(frame / 9 + k); rect(x + k * (w / 13) - 2, by - h + 24 + Math.sin(k * 0.9) * 3, 5, 5, cols[k % 4]); } ctx.globalAlpha = 1;
  [0.08, 0.7].forEach((f) => {
    const wx = x + w * f, wy = by - h + 40;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gl = ctx.createRadialGradient(wx + 17, wy + 19, 4, wx + 17, wy + 19, 56); gl.addColorStop(0, 'rgba(255,190,90,.4)'); gl.addColorStop(1, 'rgba(255,190,90,0)'); ctx.fillStyle = gl; ctx.fillRect(wx - 40, wy - 40, 114, 114); ctx.restore();
    rect(wx, wy, 34, 38, '#4a2a1a'); rect(wx + 3, wy + 3, 28, 32, '#ffd27a'); rect(wx + 16, wy + 3, 2, 32, '#4a2a1a'); rect(wx + 3, wy + 18, 28, 2, '#4a2a1a'); rect(wx - 3, wy + 38, 40, 4, '#fff');
    rect(wx - 2, wy + 3, 6, 32, 'rgba(232,146,58,.9)'); rect(wx + 30, wy + 3, 6, 32, 'rgba(232,146,58,.9)');
  });
  const dx = x + w / 2 - 20; rect(dx - 5, by - 92, 50, 92, '#3a1e12'); const dg = ctx.createLinearGradient(0, by - 86, 0, by); dg.addColorStop(0, '#ffe7a8'); dg.addColorStop(1, '#ffb85a'); ctx.fillStyle = dg; ctx.fillRect(dx, by - 86, 40, 86);
  rect(dx + 19, by - 86, 2, 86, '#7a4a2a');
  ctx.strokeStyle = '#2a9a5a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(dx + 20, by - 102, 12, 0, 7); ctx.stroke(); rect(dx + 14, by - 94, 12, 7, '#ff3d6e'); rect(dx + 18, by - 97, 4, 4, '#ffd34d');
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const dl = ctx.createRadialGradient(dx + 20, by - 30, 6, dx + 20, by - 30, 130); dl.addColorStop(0, 'rgba(255,200,110,.35)'); dl.addColorStop(1, 'rgba(255,200,110,0)'); ctx.fillStyle = dl; ctx.fillRect(dx - 110, by - 160, 260, 170); ctx.restore();
  rect(dx - 10, by - 6, 60, 6, '#e8e0ff'); rect(dx - 16, by - 2, 72, 6, '#cfc4f4');
}
function strings(y, amp) {
  ctx.strokeStyle = '#2a1a1a'; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= W; x += 8) { const yy = y + amp * Math.sin(Math.PI * ((x % 480) / 480)); x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke();
  for (let x = 20; x < W; x += 40) { const yy = y + amp * Math.sin(Math.PI * ((x % 480) / 480)), c = ['#ff5c8a', '#ffd34d', '#5cc8ff', '#7be08a'][(x / 40 | 0) % 4]; ctx.globalAlpha = 0.5 + 0.5 * Math.sin(frame / 10 + x); rect(x - 3, yy + 2, 6, 8, c); ctx.globalAlpha = 1; }
}
function drawEnvelope(x, y, rot, sc) {
  ctx.save(); ctx.translate(Math.round(x), Math.round(y)); ctx.rotate(rot); ctx.scale(sc, sc);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 34); g.addColorStop(0, 'rgba(255,190,225,.55)'); g.addColorStop(1, 'rgba(255,190,225,0)'); ctx.fillStyle = g; ctx.fillRect(-36, -36, 72, 72); ctx.restore();
  rect(-15, -10, 30, 21, '#3a1030'); rect(-13, -8, 26, 17, '#fff4f9'); rect(-13, 5, 26, 4, '#f4d4e4');
  ctx.fillStyle = '#ffc4dc'; ctx.beginPath(); ctx.moveTo(-13, -8); ctx.lineTo(0, 3); ctx.lineTo(13, -8); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#d98aa8'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-13, -8); ctx.lineTo(0, 3); ctx.lineTo(13, -8); ctx.stroke();
  ctx.drawImage(HEART, -5, -2, 10, 9); ctx.restore();
}
/* ---- the room is now a painted picture: assets/room.png (960x540). Only fire, snow, candles and lights are animated on top. ---- */
const ROOMIMG = new Image(); let roomOK = false;
ROOMIMG.onload = () => { roomOK = true; }; ROOMIMG.src = 'assets/room.png';
const TREE_LIGHTS = [[130,388,"#ff4d5e"],[85,403,"#ffd24a"],[124,385,"#ff4d5e"],[91,394,"#ffd24a"],[139,397,"#ffd24a"],[160,403,"#7be08a"],[97,364,"#ffd24a"],[103,334,"#7be08a"],[169,358,"#5aa9ff"],[133,370,"#5aa9ff"],[133,361,"#5aa9ff"],[142,328,"#ff4d5e"],[130,286,"#ff4d5e"],[142,307,"#ff4d5e"],[127,271,"#ff4d5e"],[121,271,"#5aa9ff"],[100,289,"#5aa9ff"],[145,301,"#ff4d5e"],[100,250,"#ff4d5e"],[124,232,"#7be08a"],[139,235,"#5aa9ff"],[121,238,"#ffd24a"],[121,238,"#7be08a"],[127,232,"#5aa9ff"],[115,196,"#7be08a"],[124,184,"#ff4d5e"],[133,205,"#5aa9ff"],[121,199,"#ff4d5e"],[109,208,"#7be08a"],[130,196,"#ffd24a"]];
function drawRoomImage() {
  ctx.imageSmoothingEnabled = false; ctx.drawImage(ROOMIMG, 0, 0, W, H);
  ctx.save(); ctx.beginPath(); ctx.rect(372, 72, 216, 153); ctx.clip();                                   /* snow falling outside the window */
  for (let i = 0; i < 46; i++) { const sx = 372 + Math.round(((i * 53 + frame * (0.12 + (i % 3) * 0.06) + Math.sin((frame + i * 19) / 45) * 9) % 216) / 3) * 3, sy = 72 + Math.round(((i * 37 + frame * (0.45 + (i % 3) * 0.22)) % 153) / 3) * 3; rect(sx, sy, 3, 3, i % 4 ? 'rgba(255,255,255,.85)' : 'rgba(210,225,255,.9)'); }
  ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter';                                                    /* warm light: fire, sconce, shelf lantern */
  const fl = 0.34 + 0.07 * Math.sin(frame / 5) + 0.04 * Math.sin(frame / 2.3), fgl = ctx.createRadialGradient(800, 360, 10, 800, 360, 240); fgl.addColorStop(0, `rgba(255,140,50,${fl})`); fgl.addColorStop(1, 'rgba(255,140,50,0)'); ctx.fillStyle = fgl; ctx.fillRect(540, 100, 420, 440);
  [[270, 138, 110, 0.2], [90, 105, 80, 0.16]].forEach(([gx, gy, gr, ga], k) => { const lg = ctx.createRadialGradient(gx, gy, 4, gx, gy, gr); lg.addColorStop(0, `rgba(255,205,120,${ga + 0.04 * Math.sin(frame / 11 + k * 3)})`); lg.addColorStop(1, 'rgba(255,205,120,0)'); ctx.fillStyle = lg; ctx.fillRect(gx - gr, gy - gr, gr * 2, gr * 2); });
  TREE_LIGHTS.forEach(([lx, ly, lc], i) => { const a = Math.sin(frame / 9 + i * 1.9); if (a > 0.45) { const lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, 13); lg.addColorStop(0, lc); lg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = (a - 0.45) * 1.1; ctx.fillStyle = lg; ctx.fillRect(lx - 13, ly - 13, 26, 26); ctx.globalAlpha = 1; } });
  ctx.restore();
  for (let k = 0; k < 5; k++) { const fh = 60 + Math.sin(frame / 4 + k * 2) * 14 + (k === 2 ? 26 : 0), cx4 = 756 + k * 22;   /* the fire */
    ctx.fillStyle = '#ff7a1a'; ctx.beginPath(); ctx.moveTo(cx4 - 12, 394); ctx.quadraticCurveTo(cx4 - 8, 394 - fh * 0.6, cx4, 394 - fh); ctx.quadraticCurveTo(cx4 + 8, 394 - fh * 0.6, cx4 + 12, 394); ctx.fill();
    ctx.fillStyle = '#ffd34d'; ctx.beginPath(); ctx.moveTo(cx4 - 6, 394); ctx.quadraticCurveTo(cx4 - 4, 394 - fh * 0.4, cx4, 394 - fh * 0.62); ctx.quadraticCurveTo(cx4 + 4, 394 - fh * 0.4, cx4 + 6, 394); ctx.fill(); }
  for (let k = 0; k < 7; k++) { const t = ((frame * 0.8 + k * 29) % 100) / 100; ctx.globalAlpha = 1 - t; rect(Math.round((752 + ((k * 41) % 96) + Math.sin(t * 7 + k) * 6) / 3) * 3, Math.round((380 - t * 120) / 3) * 3, 3, 3, k % 2 ? '#ffb040' : '#ffe9a0'); } ctx.globalAlpha = 1;
  [714, 882].forEach((cx5) => { const fy = 61 + Math.sin(frame / 6 + cx5) * 1.5;                              /* candle flames */
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const cg = ctx.createRadialGradient(cx5, fy, 2, cx5, fy, 34); cg.addColorStop(0, 'rgba(255,210,120,.32)'); cg.addColorStop(1, 'rgba(255,210,120,0)'); ctx.fillStyle = cg; ctx.fillRect(cx5 - 34, fy - 34, 68, 68); ctx.restore();
    ctx.fillStyle = '#ffcf6a'; ctx.beginPath(); ctx.ellipse(cx5, fy, 4, 8, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#fff6d0'; ctx.beginPath(); ctx.ellipse(cx5, fy + 2, 2, 4, 0, 0, 7); ctx.fill(); });
}
function drawRoomBgOld() {
  const wg = ctx.createLinearGradient(0, 0, 0, 400); wg.addColorStop(0, '#5a2450'); wg.addColorStop(1, '#8a4660'); ctx.fillStyle = wg; ctx.fillRect(0, 0, W, 400);
  ctx.fillStyle = 'rgba(0,0,0,.12)'; for (let x = 0; x < W; x += 48) ctx.fillRect(x, 0, 2, 400);
  rect(0, 300, W, 100, '#6a3a3a'); rect(0, 298, W, 5, '#9a6a52');
  const fg = ctx.createLinearGradient(0, 400, 0, H); fg.addColorStop(0, '#8a5a3c'); fg.addColorStop(1, '#4a2a22'); ctx.fillStyle = fg; ctx.fillRect(0, 400, W, H - 400);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; for (let i = 0; i < 6; i++) ctx.fillRect(0, 400 + i * i * 4 + i * 8, W, 2);
  rect(296, 64, 178, 196, '#5a3420'); ctx.save(); ctx.beginPath(); ctx.rect(304, 72, 162, 180); ctx.clip();
  const sg = ctx.createLinearGradient(0, 72, 0, 252); sg.addColorStop(0, '#140a40'); sg.addColorStop(1, '#4a2a8a'); ctx.fillStyle = sg; ctx.fillRect(304, 72, 162, 180);
  ctx.fillStyle = '#ffe9f4'; ctx.beginPath(); ctx.arc(400, 118, 22, 0, 7); ctx.fill(); ctx.fillStyle = '#e8e0ff'; ctx.beginPath(); ctx.ellipse(385, 262, 120, 40, 0, Math.PI, 0); ctx.fill();
  for (let i = 0; i < 26; i++) rect(304 + (i * 53 + frame * (0.3 + (i % 3) * 0.1)) % 162, 72 + (i * 37 + frame * 0.8) % 180, 2, 2, '#fff');
  ctx.restore(); rect(382, 64, 6, 196, '#5a3420'); rect(296, 150, 178, 6, '#5a3420'); rect(288, 258, 194, 8, '#7a4a30'); rect(288, 254, 194, 5, '#fff');
  ctx.fillStyle = '#e8923a'; ctx.beginPath(); ctx.moveTo(296, 64); ctx.lineTo(344, 64); ctx.quadraticCurveTo(330, 160, 338, 262); ctx.lineTo(296, 262); ctx.fill();
  ctx.beginPath(); ctx.moveTo(474, 64); ctx.lineTo(426, 64); ctx.quadraticCurveTo(440, 160, 432, 262); ctx.lineTo(474, 262); ctx.fill();
  ctx.strokeStyle = 'rgba(120,50,10,.45)'; ctx.lineWidth = 2; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(304 + k * 11, 66); ctx.lineTo(306 + k * 9, 258); ctx.moveTo(466 - k * 11, 66); ctx.lineTo(464 - k * 9, 258); ctx.stroke(); }
  rect(284, 56, 206, 12, '#c0702a');
  ctx.strokeStyle = '#2a9a5a'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(570, 150, 26, 0, 7); ctx.stroke(); ctx.fillStyle = '#d8283e'; for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.arc(570 + Math.cos(k * 0.9) * 26, 150 + Math.sin(k * 0.9) * 26, 3, 0, 7); ctx.fill(); }
  rect(556, 172, 28, 8, '#d8283e'); rect(560, 166, 20, 10, '#ff3d6e'); rect(567, 168, 6, 6, '#ffd34d');
  const fx = 700; rect(fx, 120, 200, 290, '#7a7a96'); ctx.fillStyle = 'rgba(30,20,50,.35)';
  for (let r = 0; r < 14; r++) { ctx.fillRect(fx, 126 + r * 20, 200, 2); for (let c = (r % 2) * 25; c < 200; c += 50) ctx.fillRect(fx + c, 126 + r * 20, 2, 20); }
  rect(fx - 14, 112, 228, 18, '#5a3420'); rect(fx - 14, 108, 228, 5, '#7a4a30'); rect(fx + 36, 230, 128, 180, '#1a0a10');
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const fgl = ctx.createRadialGradient(fx + 100, 350, 10, fx + 100, 350, 260); fgl.addColorStop(0, `rgba(255,140,50,${0.4 + 0.08 * Math.sin(frame / 5)})`); fgl.addColorStop(1, 'rgba(255,140,50,0)'); ctx.fillStyle = fgl; ctx.fillRect(fx - 160, 100, 520, 400); ctx.restore();
  rect(fx + 50, 392, 100, 14, '#5a3420'); rect(fx + 60, 382, 80, 12, '#7a4a30');
  for (let k = 0; k < 5; k++) { const fh = 60 + Math.sin(frame / 4 + k * 2) * 14 + (k === 2 ? 26 : 0), cx4 = fx + 56 + k * 22; ctx.fillStyle = '#ff7a1a'; ctx.beginPath(); ctx.moveTo(cx4 - 12, 392); ctx.quadraticCurveTo(cx4 - 8, 392 - fh * 0.6, cx4, 392 - fh); ctx.quadraticCurveTo(cx4 + 8, 392 - fh * 0.6, cx4 + 12, 392); ctx.fill(); ctx.fillStyle = '#ffd34d'; ctx.beginPath(); ctx.moveTo(cx4 - 6, 392); ctx.quadraticCurveTo(cx4 - 4, 392 - fh * 0.4, cx4, 392 - fh * 0.62); ctx.quadraticCurveTo(cx4 + 4, 392 - fh * 0.4, cx4 + 6, 392); ctx.fill(); }
  for (let k = 0; k < 3; k++) { const sx2 = fx + 30 + k * 70; rect(sx2, 130, 24, 30, k % 2 ? '#fff' : '#d8283e'); rect(sx2 - 4, 158, 32, 12, k % 2 ? '#d8283e' : '#fff'); rect(sx2 + 16, 168, 14, 8, k % 2 ? '#fff' : '#d8283e'); }
  [fx + 6, fx + 188].forEach((cx5) => { rect(cx5 - 5, 78, 10, 30, '#fff4d8'); ctx.fillStyle = '#ffcf6a'; ctx.beginPath(); ctx.ellipse(cx5, 72 + Math.sin(frame / 6 + cx5) * 1.5, 4, 8, 0, 0, 7); ctx.fill(); });
  strings(18, 52);
  const rg = '#b02a48'; ctx.fillStyle = rg; ctx.beginPath(); ctx.ellipse(480, 445, 260, 34, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#f0c870'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(480, 445, 236, 28, 0, 0, 7); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.ellipse(480, 445, 200, 20, 0, 0, 7); ctx.fill();
}
function drawRoom() {
  if (roomOK) drawRoomImage(); else drawRoomBgOld();
  if (!roomOK) {
  drawXmasTree(115, 1.55, true); giftBox(32, 484, 34, '#ff5c8a'); giftBox(190, 484, 30, '#5cc8ff'); giftBox(228, 484, 22, '#ffd34d'); giftBox(70, 492, 26, '#9a7dff');
  }
  const rt = frame - roomT0, fl = clamp((rt - 40) / 80, 0, 1), fe = fl * fl * (3 - 2 * fl);     /* envelope flight, starts after 40 frames */
  drawGirlPose({ x: 372, y: 440, s: 1.9, dir: 1, pose: fl >= 1 ? 'happy' : 'face' });
  drawBoy(598, 440, 3, -1, 'happy');
  if (rt > 40) {
    const ex = 566 + (398 - 566) * fe, ey = 372 + (372 - 372) * fe - Math.sin(fe * Math.PI) * 70 + (fl >= 1 ? Math.sin(frame / 14) * 4 : 0);
    drawEnvelope(ex, ey, Math.sin(fe * Math.PI * 2) * 0.35 * (1 - fl), 1 + 0.5 * fe);
    for (let k = 0; k < 6; k++) { const an = frame / 16 + k * 1.05, rr2 = 26 + Math.sin(frame / 9 + k * 2) * 6, tw = 0.5 + 0.5 * Math.sin(frame / 6 + k * 1.7); ctx.globalAlpha = tw; rect(ex + Math.cos(an) * rr2, ey + Math.sin(an) * rr2 * 0.7, 3, 3, k % 2 ? '#ffd34d' : '#fff'); rect(ex + Math.cos(an) * rr2 - 3, ey + Math.sin(an) * rr2 * 0.7 + 1, 9, 1, '#fff'); } ctx.globalAlpha = 1;
    if (rt === 41) Sound.win();
  }
  for (let i = 0; i < 9; i++) { const t2 = (frame * 0.7 + i * 50) % 230; ctx.globalAlpha = Math.max(0, 1 - t2 / 230); ctx.drawImage(HEART, 462 + Math.sin(t2 / 18 + i) * 46, 330 - t2 * 0.9, 21, 18); } ctx.globalAlpha = 1;
  const v = ctx.createRadialGradient(W / 2, H / 2, 280, W / 2, H / 2, 640); v.addColorStop(0, 'rgba(40,10,30,0)'); v.addColorStop(1, 'rgba(40,10,30,.5)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}
function drawVictory() {
  const P = palette(); drawBackground();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const cg = ctx.createRadialGradient(480, 300, 20, 480, 300, 300); cg.addColorStop(0, 'rgba(255,170,230,.3)'); cg.addColorStop(1, 'rgba(255,170,230,0)'); ctx.fillStyle = cg; ctx.fillRect(100, 0, 760, 540); ctx.restore();
  drawCastle(480, GROUND - 30, 1.9, P);
  const gg = ctx.createLinearGradient(0, GROUND - 20, 0, H); gg.addColorStop(0, '#efe8ff'); gg.addColorStop(1, '#6a4aa0'); ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(0, GROUND - 8);
  for (let x = 0; x <= W; x += 20) ctx.lineTo(x, GROUND - 12 + Math.sin(x / 70) * 8); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
  drawXmasTree(120, 1.3, true); drawXmasTree(850, 1.3, true);
  giftBox(30, 510, 36, '#ff5c8a'); giftBox(72, 514, 26, '#ffd34d'); giftBox(880, 512, 34, '#5cc8ff'); giftBox(924, 516, 24, '#9a7dff');
  drawGirlPose({ x: 300, y: GROUND + 24, s: 2.1, dir: 1, pose: 'back' });
  for (let i = 0; i < 40; i++) { const sx2 = (i * 97) % W, sy = 30 + (i * 53) % 330, a = 0.5 + 0.5 * Math.sin(frame / 12 + i); ctx.globalAlpha = a; rect(sx2, sy, 3, 3, '#fff'); rect(sx2 - 3, sy + 1, 9, 1, '#fff'); rect(sx2 + 1, sy - 3, 1, 9, '#fff'); } ctx.globalAlpha = 1;
}
function drawEndScene() {
  if (room) drawRoom(); else drawVictory();
  if (!room) for (const f of flakes) { f.y += f.v; f.x += Math.sin((f.y + f.x) / 40) * 0.4; if (f.y > H) { f.y = -4; f.x = rnd(0, W); } rect(f.x, f.y, f.s, f.s, 'rgba(255,255,255,.85)'); }
}
function drawMenuProps() {
  drawXmasTree(800, 1.35, true); giftBox(600, 486, 30, '#ff5c8a'); giftBox(640, 486, 24, '#5cc8ff');
  giftBox(40, 486, 34, '#9a7dff'); giftBox(80, 486, 26, '#ffd34d');
  drawGirlPose({ x: 185, y: GROUND + 8, s: 2.1, dir: 1, pose: 'wave' });
}
function drawOverScene() {
  ctx.fillStyle = 'rgba(10,4,30,.5)'; ctx.fillRect(0, 0, W, H);
  drawGirlPose({ x: 240, y: GROUND + 4, s: 1.9, dir: 1, pose: 'sad' });
  ctx.font = '30px serif'; ctx.textAlign = 'center'; for (let i = 0; i < 4; i++) { ctx.globalAlpha = 0.5 + 0.4 * Math.sin(frame / 15 + i); ctx.fillText('\u{1F494}', 120 + i * 70 + Math.sin(frame / 20 + i) * 10, 250 - ((frame * 0.4 + i * 40) % 80)); } ctx.globalAlpha = 1; ctx.textAlign = 'left';
}
function drawWorld() {
  if (state === 'done') { drawEndScene(); return; }
  const sh = shake > 0 ? rnd(-3, 3) : 0; ctx.save(); ctx.translate(sh, sh);
  drawBackground(); drawEnd();
  const vg = ctx.createLinearGradient(0, GROUND, 0, H); vg.addColorStop(0, '#2a0f4a'); vg.addColorStop(1, '#07021a'); ctx.fillStyle = vg; ctx.fillRect(0, GROUND, W, H - GROUND);
  cks.forEach(drawCheckpoint); platforms.forEach(drawPlatform); decor.forEach(drawDecor); spikes.forEach(drawSpike);
  heartList.forEach((h) => { if (!h.got) ctx.drawImage(HEART, h.x - camX - 3, h.y - 3 + Math.sin(frame / 12) * 3, 27, 24); });
  giftList.forEach((g) => { if (!g.got) drawGift(g); }); snowmen.forEach(drawSnowman); flyers.forEach(drawFlyer);
  icicles.forEach((ic) => { const x = ic.x - camX; if (ic.warn > 0) { ctx.fillStyle = `rgba(255,90,140,${0.4 + 0.4 * Math.sin(frame / 3)})`; ctx.fillRect(x - 8, GROUND - 4, 16, 4); ctx.fillRect(x - 3, 8, 6, 14); } else { ctx.fillStyle = '#bfe8ff'; ctx.beginPath(); ctx.moveTo(x - 6, ic.y); ctx.lineTo(x + 6, ic.y); ctx.lineTo(x, ic.y + 30); ctx.fill(); } });
  drawPeople(); if (state === 'menu') drawMenuProps(); else if (state === 'over') drawOverScene(); else drawGirl(player);
  for (const q of parts) rect(q.x - camX, q.y, q.s, q.s, q.c);
  ctx.restore();
  ctx.globalCompositeOperation = 'lighter';
  const glow = (x, y, r, c) => { const g = ctx.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); };
  glow(player.x - camX + 14, player.y + 28, 110, 'rgba(255,150,200,.14)');
  giftList.forEach((g) => { if (!g.got) glow(g.x - camX + 12, g.y + 12, 60, 'rgba(255,211,77,.28)'); });
  flyers.forEach((f) => { if (f.alive) glow(f.x - camX, f.cy, 50, 'rgba(150,240,255,.25)'); });
  cks.forEach((c) => { if (ckX >= c) glow(c - camX, GROUND - 80, 70, 'rgba(255,120,180,.25)'); });
  ctx.globalCompositeOperation = 'source-over';
  for (const f of flakes) { f.y += f.v; f.x += Math.sin((f.y + f.x) / 40) * 0.4; if (f.y > H) { f.y = -4; f.x = rnd(0, W); } rect(f.x, f.y, f.s, f.s, 'rgba(255,255,255,.85)'); }
  if (wind > 0) for (let i = 0; i < 30; i++) rect((((i * 97 - frame * 14) % W) + W) % W, (i * 53) % H, 40, 1, 'rgba(255,255,255,.45)');
  const v = ctx.createRadialGradient(W / 2, H / 2, 300, W / 2, H / 2, 620); v.addColorStop(0, 'rgba(40,10,60,0)'); v.addColorStop(1, 'rgba(40,10,60,.45)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  if (state === 'play' || state === 'pause') {
    ctx.font = `10px ${FONT}`; ctx.textAlign = 'center'; texts.forEach((q) => { ctx.globalAlpha = Math.min(1, q.l / 20); ctx.fillStyle = q.c; ctx.fillText(q.t, q.x - camX + Math.sin(q.l / 4) * 3, q.y); }); ctx.globalAlpha = 1;
    if (wind > 0) { ctx.font = `16px ${FONT}`; ctx.fillStyle = '#e0f4ff'; ctx.fillText('BLIZZARD!', W / 2, 130 + Math.sin(frame / 4) * 4); }
    if (bannerT > 0 && state === 'play') {
      const t = 220 - bannerT, a = Math.min(1, t / 20, bannerT / 30), sc = 1 + Math.max(0, (20 - t) / 20) * 0.5;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(W / 2, 250); ctx.scale(sc, sc); ctx.font = `12px ${FONT}`; ctx.fillStyle = '#ffd9ef'; ctx.fillText(`CHAPTER ${curCh + 1}`, 0, -22 + Math.sin(frame / 10) * 3);
      ctx.font = `26px ${FONT}`; ctx.shadowColor = '#ff5c8a'; ctx.shadowBlur = 20; ctx.fillStyle = '#fff'; ctx.fillText(CH[curCh].name.toUpperCase(), 0, 14); ctx.restore();
    }
    const bx = 330, bw = 300, by = 66, f = (x) => bx + clamp(x / LEN, 0, 1) * bw; ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(20,8,40,.6)'; ctx.fillRect(bx - 12, by - 12, bw + 24, 26); rect(bx, by, bw, 4, 'rgba(255,255,255,.3)'); cks.forEach((c) => rect(f(c), by - 2, 2, 8, '#ffd9ef')); giftList.forEach((g) => { if (!g.got) rect(f(g.x), by - 3, 5, 5, '#ffd34d'); }); rect(f(ENDX + 90), by - 5, 8, 10, '#ff5c8a'); rect(f(player.x), by - 4, 6, 10, '#fff');
    if (state === 'play' && frame < 200) { ctx.font = `10px ${FONT}`; ctx.fillStyle = '#ffd9ef'; ctx.globalAlpha = clamp((200 - frame) / 60, 0, 1); ctx.fillText('COLLECT 12 GIFTS, THEN FIND HIM', W / 2 - 200, 310); ctx.globalAlpha = 1; }
  }
}

let typer; const esc = (t) => t.replace(/</g, '&lt;');
function typeLetter() {
  clearInterval(typer); const full = LETTER.lines.join('\n'), lk = $('letterLink'); let i = 0; lk.style.opacity = 0; $('letterBody').innerHTML = '';
  typer = setInterval(() => { i++; $('letterBody').innerHTML = full.slice(0, i).split('\n').map((l) => `<p>${esc(l)}</p>`).join(''); if (i >= full.length) { clearInterval(typer); lk.style.opacity = 1; } }, 40);
}
document.querySelectorAll('.title span, .title b, .title i, .wavy').forEach((el) => { el.innerHTML = [...el.textContent].map((c, i) => `<em style="animation-delay:${i * 0.09}s">${c === ' ' ? '&nbsp;' : c}</em>`).join(''); });
/* ---------- loop + buttons ---------- */
let last = 0, acc = 0;
function loop(ts) {
  requestAnimationFrame(loop); const dt = Math.min(100, ts - last); last = ts;
  if (state === 'play') { acc += dt; while (acc >= 16.667) { update(); acc -= 16.667; if (state !== 'play') break; } } else { acc = 0; if (state === 'meet') updateMeet(); else if (state === 'menu') updateMenu(); else if (state !== 'pause') frame++; }
  drawWorld();
}
requestAnimationFrame(loop);
$('btnPlay').onclick = play; $('btnRetry').onclick = play;
$('btnHow').onclick = () => show('howto'); $('btnSettings').onclick = () => show('settings');
$('btnExit').onclick = () => { window.close(); $('exitNote').classList.remove('hidden'); };
document.querySelectorAll('.back').forEach((b) => (b.onclick = () => { saveSettings(); show('menu'); }));
document.querySelectorAll('.toMenu').forEach((b) => (b.onclick = toMenu));
$('pauseBtn').onclick = togglePause; $('btnResume').onclick = togglePause; $('btnQuit').onclick = toMenu;
$('btnLetter').onclick = () => { room = true; Sound.music(true); show('scene'); }; $('btnOpen').onclick = () => { show('letter'); typeLetter(); }; $('btnCloseLetter').onclick = () => show('scene');
['vol', 'mute'].forEach((id) => $(id).addEventListener('input', saveSettings));
drawPortrait(); hp = CONFIG.hearts; updateHud(); show('menu');
})();