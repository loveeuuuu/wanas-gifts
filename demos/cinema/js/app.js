/* فيلم حكايتنا: تذكرة ← ستارة ← مشاهد */
const $ = id => document.getElementById(id);
function el(parent, tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  if (tag === 'button') e.type = 'button';
  parent.appendChild(e);
  return e;
}
const days = Math.max(0, Math.floor((Date.now() - new Date(CONFIG.startDate + 'T00:00:00')) / 86400000));

/* ---------- الصوت: حاجة واحدة بس تشتغل ---------- */
const audio = new Audio();
let playing = null;                       // { src, button }
function toggle(src, button) {
  if (playing && playing.src === src && !audio.paused) { audio.pause(); return; }
  if (playing) playing.button.textContent = '▶';
  if (!playing || playing.src !== src) audio.src = src;
  playing = { src, button };
  audio.play().then(() => button.textContent = '⏸').catch(() => button.textContent = '✕');
}
audio.addEventListener('pause', () => { if (playing && playing.button.textContent === '⏸' && audio.paused) playing.button.textContent = '▶'; });

// البكر بيلف وهو شغال
const spin = on => {
  document.querySelectorAll('.tape').forEach(t => t.classList.remove('on'));
  if (on && playing && playing.button.isConnected) playing.button.parentNode.classList.add('on');
};
audio.addEventListener('playing', () => spin(true));
audio.addEventListener('pause', () => spin(false));

/* ---------- شباك التذاكر ---------- */
function buildBox() {
  const box = $('box');
  el(box, 'h1', '', 'شباك التذاكر');
  const ticket = el(box, 'div', 'ticket');
  const main = el(ticket, 'div', 'ticket-main');
  el(main, 'small', '', 'سينما القلوب تقدم');
  el(main, 'h2', '', CONFIG.movieName);
  el(main, 'p', '', 'بطولة: ' + CONFIG.hero + ' و' + CONFIG.heroine);
  el(main, 'p', 'price', 'السعر: بوسة واحدة 😘');
  const stub = el(ticket, 'div', 'ticket-stub');
  el(stub, 'small', '', 'كرسي رقم');
  const seat = el(stub, 'input');
  seat.inputMode = 'numeric';
  seat.placeholder = '؟';
  el(stub, 'small', '', CONFIG.seatHint);
  const cut = el(box, 'button', 'gold', '✂ اقطعي التذكرة');
  cut.addEventListener('click', () => {
    if (seat.value.trim() !== CONFIG.seat) {
      ticket.classList.add('wrong');
      setTimeout(() => ticket.classList.remove('wrong'), 500);
      return;
    }
    cut.disabled = true;
    seat.blur();
    ticket.classList.add('torn');
    setTimeout(openCurtain, 900);
  });
  seat.addEventListener('keydown', e => { if (e.key === 'Enter') cut.click(); });
}

/* ---------- الستارة والعد التنازلي ---------- */
function openCurtain() {
  const curtain = $('curtain'), number = curtain.querySelector('b');
  curtain.hidden = false;
  $('box').hidden = true;
  $('movie').hidden = false;
  show(0);
  let n = 3;
  number.textContent = n;
  const tick = setInterval(() => {
    if (--n > 0) { number.textContent = n; return; }
    clearInterval(tick);
    number.textContent = '';
    curtain.classList.add('open');
    setTimeout(() => curtain.hidden = true, 1700);
  }, 800);
}

/* ---------- المشاهد ---------- */
function poster(s) {
  const p = el(s, 'div', 'poster');
  const img = el(p, 'img'); img.src = CONFIG.photos[0]; img.alt = '';
  const info = el(p, 'div');
  el(info, 'small', '', 'فيلم من إخراج القدر');
  el(info, 'h1', '', CONFIG.movieName);
  el(info, 'p', '', CONFIG.hero + ' ♥ ' + CONFIG.heroine);
  el(info, 'p', 'stars', '★★★★★');
  el(s, 'p', 'runtime', 'مدة العرض لحد دلوقتي: ' + days + ' يوم.. ولسه');
}

function strip(s) {
  const wrap = el(s, 'div', 'filmstrip');
  CONFIG.photos.forEach((src, i) => {
    const frame = el(wrap, 'figure');
    const img = el(frame, 'img'); img.src = src; img.alt = '';
    el(frame, 'figcaption', '', 'لقطة ' + (i + 1));
    frame.addEventListener('click', () => {
      const big = el(document.body, 'div', 'big');
      el(big, 'img').src = src;
      big.addEventListener('click', () => big.remove());
    });
  });
  el(s, 'p', 'tip', 'اسحبي الشريط ↔ ودوسي على اللقطة');
}

function clap(s) {
  CONFIG.scenes.forEach((sc, i) => {
    const card = el(s, 'button', 'clap');
    const top = el(card, 'div', 'clap-top');
    el(top, 'i');
    const body = el(card, 'div', 'clap-body');
    el(body, 'small', '', 'مشهد ' + (i + 1) + ' · ' + sc.date);
    el(body, 'h3', '', sc.title);
    const more = el(body, 'div', 'clap-more');
    const img = el(more, 'img'); img.src = sc.photo; img.alt = '';
    el(more, 'p', '', sc.line);
    card.addEventListener('click', () => card.classList.toggle('action'));
  });
}

function script(s) {
  const page = el(s, 'div', 'script');
  el(page, 'small', '', 'داخلي - قلبي - ليل');
  el(page, 'b', '', CONFIG.hero);
  el(page, 'p', '', CONFIG.script);
}

function awards(s) {
  CONFIG.awards.forEach(a => {
    const card = el(s, 'button', 'award');
    el(card, 'span', 'cup', '🏆');
    const t = el(card, 'div');
    el(t, 'h3', '', a.name);
    const win = el(t, 'p', '', 'دوسي تعرفي الفايزة..');
    card.addEventListener('click', () => {
      card.classList.add('won');
      win.textContent = CONFIG.heroine + '! ' + a.why;
    });
  });
}

function soundtrack(s) {
  const row = (list, cls) => list.forEach(item => {
    const r = el(s, 'div', cls);
    const reels = el(r, 'div', 'reels'); el(reels, 'i'); el(reels, 'i');
    el(r, 'span', '', item.title);
    const b = el(r, 'button', '', playing && playing.src === item.file && !audio.paused ? '⏸' : '▶');
    if (playing && playing.src === item.file) playing.button = b;
    b.addEventListener('click', () => toggle(item.file, b));
  });
  row(CONFIG.songs, 'tape');
  el(s, 'p', 'tip', 'تعليقات صوتية 🎙');
  row(CONFIG.voices, 'tape voice');
}

function deleted(s) {
  el(s, 'div', 'lock-icon', '🎞🔒');
  el(s, 'p', 'tip', CONFIG.deleted.hint);
  const input = el(s, 'input', 'field');
  input.placeholder = 'كلمة السر';
  const b = el(s, 'button', 'gold', 'شغلي المشهد');
  const open = () => {
    if (input.value.trim() !== CONFIG.deleted.password) { input.classList.add('wrong'); setTimeout(() => input.classList.remove('wrong'), 500); return; }
    s.querySelectorAll('.lock-icon,.tip,.field,.gold').forEach(x => x.remove());
    el(s, 'div', 'screen-text', CONFIG.deleted.text);
  };
  b.addEventListener('click', open);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
}

function ending(s) {
  const roll = el(s, 'div', 'credits');
  const inner = el(roll, 'div');
  [['البطولة', CONFIG.hero], ['البطلة', CONFIG.heroine], ['قصة', 'القدر'], ['إخراج', 'قلبي'], ['الموسيقى', 'ضحكتك'],
    ['المشهد المفضل', 'وإنتِ جنبي'], ['شكر خاص', 'للصدفة اللي جمعتنا']].forEach(([k, v]) => { el(inner, 'small', '', k); el(inner, 'p', '', v); });
  const q = CONFIG.ending;
  const title = el(s, 'h3', 'ask', q.ask);
  const row = el(s, 'div', 'answers');
  const yes = el(row, 'button', 'gold', q.yes), no = el(row, 'button', 'ghost', q.no);
  // "لأ" بيتحول لـ "أيوه"
  no.addEventListener('click', () => { no.textContent = q.yes; no.className = 'gold'; no.onclick = () => yes.click(); }, { once: true });
  yes.addEventListener('click', () => {
    title.textContent = q.after;
    row.remove();
    for (let i = 0; i < 40; i++) {
      const c = el(document.body, 'i', 'confetti', ['❤️', '✨', '🎬', '🍿'][i % 4]);
      c.style.left = Math.random() * 100 + '%';
      c.style.animationDelay = Math.random() * 1.5 + 's';
      setTimeout(() => c.remove(), 5000);
    }
  });
}

const SCENES = [
  ['البوستر', poster], ['شريط الفيلم', strip], ['مشاهدنا', clap], ['السيناريو', script],
  ['جوايز السنة', awards], ['الساوندتراك', soundtrack], ['مشهد محذوف', deleted], ['تتر النهاية', ending]
];
let current = 0;
function show(n) {
  current = Math.max(0, Math.min(SCENES.length - 1, n));
  const [name, build] = SCENES[current];
  const scene = $('scene');
  scene.innerHTML = '';
  scene.className = 'scene-' + build.name;
  scene.scrollTop = 0;
  if (current) el(scene, 'h2', 'scene-title', name);
  build(scene);
  scene.style.animation = 'none'; void scene.offsetWidth; scene.style.animation = '';
  $('prev').disabled = current === 0;
  $('next').disabled = current === SCENES.length - 1;
  [...$('reel').children].forEach((d, i) => d.classList.toggle('on', i === current));
}

document.addEventListener('DOMContentLoaded', () => {
  const font = el(document.head, 'link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Rakkas&family=Cairo:wght@400;700&display=swap';
  SCENES.forEach(() => el($('reel'), 'i'));
  buildBox();
  $('prev').addEventListener('click', () => show(current - 1));
  $('next').addEventListener('click', () => show(current + 1));
});
