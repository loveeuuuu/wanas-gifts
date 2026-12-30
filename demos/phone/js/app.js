/* موقع على شكل موبايل: شاشة قفل ← تطبيقات */
const $ = id => document.getElementById(id);
function el(parent, tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  if (tag === 'button') e.type = 'button';
  parent.appendChild(e);
  return e;
}
const daysTogether = () => Math.max(0, Math.floor((Date.now() - new Date(CONFIG.startDate + 'T00:00:00')) / 86400000));

/* ---------- الصوت (أغنية واحدة أو فويس واحد في المرة) ---------- */
const music = new Audio(), voice = new Audio();
let song = 0;
function playSong(i) {
  const n = CONFIG.songs.length;
  if (i !== undefined) { song = (i + n) % n; music.src = CONFIG.songs[song].file; }
  else if (!music.src) music.src = CONFIG.songs[song].file;
  voice.pause();
  return music.play().catch(() => {});
}
music.onended = () => playSong(song + 1);

/* ---------- الخلفية ---------- */
let wall = 0;
try { wall = Number(localStorage.getItem('wall')) || 0; } catch (e) { /* عادي */ }
function setWall(i) {
  wall = i % CONFIG.wallpapers.length;
  const [a, b] = CONFIG.wallpapers[wall];
  document.documentElement.style.setProperty('--a', a);
  document.documentElement.style.setProperty('--b', b);
  document.querySelector('meta[name="theme-color"]').content = a;
  try { localStorage.setItem('wall', wall); } catch (e) { /* عادي */ }
}

/* ---------- شاشة القفل ---------- */
function buildLock() {
  const lock = $('lock');
  const now = new Date();
  el(lock, 'div', 'clock', now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }));
  el(lock, 'div', 'date', now.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' }));
  const note = el(lock, 'div', 'notif');
  el(note, 'b', '', '💌 ' + CONFIG.myName);
  el(note, 'span', '', 'عملتلك حاجة يا ' + CONFIG.herName + '.. افتحي');
  el(lock, 'div', 'hint', CONFIG.passHint);
  const dots = el(lock, 'div', 'dots');
  for (let i = 0; i < 4; i++) el(dots, 'i');
  const pad = el(lock, 'div', 'pad');
  let typed = '';
  const draw = () => [...dots.children].forEach((d, i) => d.classList.toggle('on', i < typed.length));
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].forEach(k => {
    const key = el(pad, 'button', k ? 'key' : 'key blank', k);
    key.addEventListener('click', () => {
      if (!k) return;
      typed = k === '⌫' ? typed.slice(0, -1) : (typed + k).slice(0, 4);
      draw();
      if (typed.length < 4) return;
      if (typed === CONFIG.passcode) { lock.classList.add('open'); setTimeout(() => { lock.hidden = true; $('home').hidden = false; }, 500); }
      else { dots.classList.add('wrong'); setTimeout(() => { dots.classList.remove('wrong'); typed = ''; draw(); }, 500); }
    });
  });
}

/* ---------- الشاشة الرئيسية ---------- */
const APPS = [
  ['photos', '🖼️', 'الصور', appPhotos],
  ['chat', '💬', 'الرسايل', appChat],
  ['music', '🎵', 'أغانينا', appMusic],
  ['memories', '📅', 'ذكرياتنا', appMemories],
  ['reasons', '💘', 'ليه بحبك', appReasons],
  ['when', '📂', 'افتحي لما', appWhen],
  ['game', '🧩', 'لعبة صورنا', appGame],
  ['secret', '🔒', 'سر', appSecret],
  ['ask', '❓', 'سؤال', appAsk]
];
function buildHome() {
  const home = $('home');
  const widget = el(home, 'div', 'widget');
  el(widget, 'small', '', CONFIG.myName + ' ❤ ' + CONFIG.herName);
  el(widget, 'strong', '', daysTogether());
  el(widget, 'span', '', 'يوم وإحنا مع بعض');
  const grid = el(home, 'div', 'apps');
  APPS.forEach(([id, icon, name, open], i) => {
    const b = el(grid, 'button', 'icon ' + id);
    el(b, 'span', '', icon);
    el(b, 'small', '', name);
    b.style.animationDelay = i * .05 + 's';
    b.addEventListener('click', () => openApp(name, open, id));
  });
  const dock = el(home, 'div', 'dock');
  el(dock, 'button', '', '🎨 الخلفية').addEventListener('click', () => setWall(wall + 1));
  const play = el(dock, 'button', '', '▶ شغلي الأغنية');
  play.addEventListener('click', () => music.paused ? playSong() : music.pause());
  music.addEventListener('play', () => play.textContent = '⏸ وقفي الأغنية');
  music.addEventListener('pause', () => play.textContent = '▶ شغلي الأغنية');
}
function openApp(name, build, id) {
  $('appTitle').textContent = name;
  const body = $('appBody');
  body.innerHTML = '';
  body.className = 'app-' + id;
  body.scrollTop = 0;
  $('app').hidden = false;
  build(body);
}
function closeApp() { voice.pause(); $('app').hidden = true; $('appBody').innerHTML = ''; }

/* ---------- التطبيقات ---------- */
function showPhoto(src) { $('viewer').querySelector('img').src = src; $('viewer').hidden = false; }

function appPhotos(body) {
  CONFIG.photos.forEach(src => {
    const img = el(body, 'img');
    img.src = src; img.alt = '';
    img.addEventListener('click', () => showPhoto(src));
  });
}

function appChat(body) {
  CONFIG.messages.forEach(t => el(body, 'p', 'bubble', t));
  CONFIG.voices.forEach(v => {
    const row = el(body, 'div', 'voice ' + v.from);
    const b = el(row, 'button', '', '▶');
    const wave = el(row, 'div', 'wave');
    for (let i = 0; i < 24; i++) el(wave, 'i').style.height = 6 + Math.abs(Math.sin(i * 2.3)) * 20 + 'px';
    el(row, 'small', '', v.from === 'me' ? CONFIG.myName : CONFIG.herName);
    const reset = () => { b.textContent = '▶'; row.classList.remove('playing'); };
    b.addEventListener('click', () => {
      if (row.classList.contains('playing')) { voice.pause(); return; }
      voice.pause();
      body.querySelectorAll('.voice').forEach(x => { x.classList.remove('playing'); x.querySelector('button').textContent = '▶'; });
      music.pause();
      voice.src = v.file;
      voice.onpause = voice.onended = reset;
      // حدث pause القديم بيوصل متأخر، فبنعلّم الصف بعد ما الصوت يبدأ
      voice.play().then(() => { row.classList.add('playing'); b.textContent = '⏸'; }).catch(() => { b.textContent = '✕'; });
    });
  });
}

function appMusic(body) {
  const disc = el(body, 'div', 'disc');
  el(disc, 'span', '', '❤');
  const title = el(body, 'h3');
  const controls = el(body, 'div', 'controls');
  const prev = el(controls, 'button', '', '⏮'), play = el(controls, 'button', 'big', '▶'), next = el(controls, 'button', '', '⏭');
  const list = el(body, 'ol');
  const rows = CONFIG.songs.map((s, i) => {
    const li = el(list, 'li', '', s.title);
    li.addEventListener('click', () => { playSong(i); update(); });
    return li;
  });
  function update() {
    title.textContent = CONFIG.songs[song].title;
    play.textContent = music.paused ? '▶' : '⏸';
    disc.classList.toggle('spin', !music.paused);
    rows.forEach((r, i) => r.classList.toggle('on', i === song));
  }
  prev.addEventListener('click', () => { playSong(song - 1); update(); });
  next.addEventListener('click', () => { playSong(song + 1); update(); });
  play.addEventListener('click', () => { music.paused ? playSong() : music.pause(); update(); });
  music.onplay = music.onpause = () => { if (disc.isConnected) update(); };
  update();
}

// ستوريز: صورة كاملة، دوسة تروح للي بعدها
function appMemories(body) {
  const bars = el(body, 'div', 'bars');
  CONFIG.memories.forEach(() => el(bars, 'i'));
  const card = el(body, 'div', 'story');
  const img = el(card, 'img');
  const info = el(card, 'div', 'info');
  const date = el(info, 'small'), title = el(info, 'h3'), text = el(info, 'p');
  let n = 0;
  const show = () => {
    const m = CONFIG.memories[n];
    img.src = m.photo; date.textContent = m.date; title.textContent = m.title; text.textContent = m.text;
    [...bars.children].forEach((b, i) => b.classList.toggle('on', i <= n));
  };
  card.addEventListener('click', e => {
    const box = card.getBoundingClientRect();
    const back = e.clientX > box.left + box.width * .65;   // يمين = رجوع (عربي)
    n = (n + (back ? -1 : 1) + CONFIG.memories.length) % CONFIG.memories.length;
    show();
  });
  show();
}

// كروت فوق بعض، تسحبي الكارت يطير
function appReasons(body) {
  const deck = el(body, 'div', 'deck');
  el(body, 'p', 'tip', 'اسحبي الكارت ↔');
  const fill = () => CONFIG.reasons.slice().reverse().forEach((r, i) => {
    const card = el(deck, 'div', 'card');
    el(card, 'b', '', CONFIG.reasons.length - i);
    el(card, 'span', '', r);
    card.style.rotate = ((i % 3) - 1) * 4 + 'deg';
    let x0 = null, dx = 0;
    card.addEventListener('pointerdown', e => { x0 = e.clientX; dx = 0; card.setPointerCapture(e.pointerId); card.style.transition = 'none'; });
    card.addEventListener('pointermove', e => { if (x0 === null) return; dx = e.clientX - x0; card.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 18 + 'deg)'; });
    const up = () => {
      if (x0 === null) return;
      x0 = null;
      card.style.transition = '.4s';
      if (Math.abs(dx) < 70) { card.style.transform = ''; return; }
      card.style.transform = 'translateX(' + Math.sign(dx) * 500 + 'px) rotate(' + Math.sign(dx) * 25 + 'deg)';
      setTimeout(() => { card.remove(); if (!deck.children.length) fill(); }, 350);
    };
    card.addEventListener('pointerup', up);
    card.addEventListener('pointercancel', up);
  });
  fill();
}

function appWhen(body) {
  CONFIG.openWhen.forEach(w => {
    const folder = el(body, 'button', 'folder');
    el(folder, 'span', '', w.icon);
    el(folder, 'small', '', 'لما ' + w.title);
    folder.addEventListener('click', () => {
      const sheet = el(body, 'div', 'sheet');
      const box = el(sheet, 'div');
      el(box, 'span', '', w.icon);
      el(box, 'p', '', w.text);
      sheet.addEventListener('click', () => sheet.remove());
    });
  });
}

// لعبة الذاكرة بصوركم
function appGame(body) {
  const status = el(body, 'p', 'tip', 'لاقي كل صورتين شبه بعض');
  const board = el(body, 'div', 'board');
  const cards = CONFIG.photos.slice(0, 6).flatMap(p => [p, p]).sort(() => Math.random() - .5);
  let first = null, busy = false, found = 0;
  cards.forEach(src => {
    const c = el(board, 'button', 'tile');
    const img = el(c, 'img'); img.src = src; img.alt = '';
    el(c, 'span', '', '❤');
    c.addEventListener('click', () => {
      if (busy || c.classList.contains('flip')) return;
      c.classList.add('flip');
      if (!first) { first = c; return; }
      if (first.querySelector('img').src === img.src) {
        first = null;
        if (++found === cards.length / 2) status.textContent = 'كسبتي! جايزتك: خروجة على حسابي 🎟️';
      } else {
        busy = true;
        const a = first; first = null;
        setTimeout(() => { a.classList.remove('flip'); c.classList.remove('flip'); busy = false; }, 800);
      }
    });
  });
}

// ملاحظة مقفولة
function appSecret(body) {
  el(body, 'div', 'big-emoji', '🔐');
  el(body, 'p', 'tip', CONFIG.secret.hint);
  const input = el(body, 'input');
  input.placeholder = 'الكلمة السرية';
  const b = el(body, 'button', 'main-btn', 'افتحي');
  const open = () => {
    if (input.value.trim() !== CONFIG.secret.password) { input.classList.add('wrong'); setTimeout(() => input.classList.remove('wrong'), 500); return; }
    body.innerHTML = '';
    el(body, 'div', 'note', CONFIG.secret.text);
  };
  b.addEventListener('click', open);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
}

// كل ما تدوسي "لأ" بيصغر و"أيوه" بيكبر
function appAsk(body) {
  const q = CONFIG.question;
  const title = el(body, 'h3', '', q.ask);
  const yes = el(body, 'button', 'main-btn', q.yes);
  const no = el(body, 'button', 'ghost', q.no);
  let k = 0;
  no.addEventListener('click', () => {
    k++;
    yes.style.fontSize = 1.1 + k * .45 + 'rem';
    no.style.scale = Math.max(0, 1 - k * .2);
    if (k >= 5) no.remove();
  });
  yes.addEventListener('click', () => {
    title.textContent = q.after;
    yes.remove(); no.remove();
    for (let i = 0; i < 40; i++) {
      const h = el(body, 'i', 'fly', ['❤️', '💖', '💕'][i % 3]);
      h.style.left = Math.random() * 100 + '%';
      h.style.animationDelay = Math.random() * 1.5 + 's';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?' + CONFIG.fonts.map(f => 'family=' + encodeURIComponent(f)).join('&') + '&display=swap';
  document.head.appendChild(link);
  document.documentElement.style.setProperty('--title', "'" + CONFIG.fonts[0] + "'");
  document.documentElement.style.setProperty('--text', "'" + CONFIG.fonts[1] + "'");
  setWall(wall);
  buildLock();
  buildHome();
  $('back').addEventListener('click', closeApp);
  $('viewer').querySelector('button').addEventListener('click', () => $('viewer').hidden = true);
});
