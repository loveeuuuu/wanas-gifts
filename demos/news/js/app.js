/* جورنال: ملفوف ← صفحات بتتقلب */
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
const song = new Audio(), voice = new Audio();
song.loop = true;

function masthead(page) {
  const head = el(page, 'header');
  el(head, 'h1', '', CONFIG.paperName);
  const line = el(head, 'div', 'line');
  el(line, 'span', '', 'العدد رقم ' + days);
  el(line, 'span', '', new Date().toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }));
  el(line, 'span', '', 'الثمن: بوسة');
}
function photo(parent, i) {
  const fig = el(parent, 'figure');
  const img = el(fig, 'img');
  img.src = CONFIG.photos[i % CONFIG.photos.length]; img.alt = '';
  el(fig, 'figcaption', '', CONFIG.captions[i % CONFIG.captions.length]);
  // تدوسي على الصورة تتلون
  fig.addEventListener('click', () => fig.classList.toggle('color'));
}

const PAGES = [
  function front(p) {
    masthead(p);
    el(p, 'h2', 'headline', CONFIG.headline);
    photo(p, 0);
    el(p, 'p', 'lead', CONFIG.lead);
    el(p, 'div', 'box', '☀️ ' + CONFIG.weather);
  },
  function album(p) {
    el(p, 'h2', 'section', 'صفحة الصور');
    const grid = el(p, 'div', 'grid');
    CONFIG.photos.forEach((_, i) => photo(grid, i));
    el(p, 'p', 'hint', 'دوسي على الصورة عشان تتلون');
  },
  function archive(p) {
    el(p, 'h2', 'section', 'من الأرشيف');
    CONFIG.news.forEach(n => {
      const item = el(p, 'div', 'item');
      el(item, 'small', '', n.date);
      el(item, 'h3', '', n.title);
      el(item, 'p', '', n.text);
    });
  },
  function interview(p) {
    el(p, 'h2', 'section', 'حوار خاص مع ' + CONFIG.myName);
    CONFIG.interview.forEach(x => {
      el(p, 'p', 'q', 'الجورنال: ' + x.q);
      el(p, 'p', 'a', CONFIG.myName + ': ' + x.a);
    });
    const play = el(p, 'button', 'ink', '▶ اسمعي التسجيل بصوته');
    play.addEventListener('click', () => {
      if (!voice.paused) { voice.pause(); return; }
      if (!voice.src) voice.src = CONFIG.voice;
      song.pause();
      voice.play().then(() => play.textContent = '⏸ وقفي التسجيل').catch(() => play.textContent = 'التسجيل مش موجود');
      voice.onpause = () => play.textContent = '▶ اسمعي التسجيل بصوته';
    });
  },
  function fun(p) {
    el(p, 'h2', 'section', 'صفحة التسلية');
    el(p, 'div', 'box', '♥ ' + CONFIG.horoscope);
    el(p, 'h3', '', 'امسحي بصباعك');
    const card = el(p, 'div', 'scratch');
    el(card, 'b', '', CONFIG.scratch);
    scratchLayer(card);
    el(p, 'h3', '', 'كوبونات.. قصي اللي تحبيه');
    const list = el(p, 'div', 'coupons');
    CONFIG.coupons.forEach(c => {
      const b = el(list, 'button', 'coupon', '✂ ' + c);
      b.addEventListener('click', () => b.classList.toggle('used'));
    });
  },
  function back(p) {
    el(p, 'h2', 'section', 'الإعلانات');
    el(p, 'div', 'ad', CONFIG.letter);
    el(p, 'h2', 'headline', 'استفتاء العدد: بتحبيني؟');
    const poll = el(p, 'div', 'poll');
    ['أيوه', 'أيوه جدًا'].forEach(t => {
      el(poll, 'button', 'ink', t).addEventListener('click', () => {
        poll.innerHTML = '';
        el(poll, 'div', 'stamp', 'خبر مؤكد ❤');
      });
    });
  }
];

// طبقة فضي بتتمسح
function scratchLayer(card) {
  const c = el(card, 'canvas');
  c.width = 600; c.height = 220;
  const g = c.getContext('2d');
  const silver = g.createLinearGradient(0, 0, 600, 220);
  silver.addColorStop(0, '#9b9690'); silver.addColorStop(.5, '#e4e0da'); silver.addColorStop(1, '#8d8882');
  g.fillStyle = silver;
  g.fillRect(0, 0, 600, 220);
  g.fillStyle = '#4a443d';
  g.font = 'bold 42px sans-serif';
  g.textAlign = 'center';
  g.fillText('امسحي هنا ✨', 300, 125);
  let down = false, last = null;
  const at = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * 600 / r.width, (e.clientY - r.top) * 220 / r.height]; };
  const rub = e => {
    if (!down) return;
    const [x, y] = at(e);
    g.globalCompositeOperation = 'destination-out';
    g.lineWidth = 64; g.lineCap = 'round';
    g.beginPath(); g.moveTo(...(last || [x, y])); g.lineTo(x + .1, y); g.stroke();
    last = [x, y];
  };
  c.addEventListener('pointerdown', e => { down = true; last = null; c.setPointerCapture(e.pointerId); rub(e); });
  c.addEventListener('pointermove', rub);
  c.addEventListener('pointerup', () => down = false);
  c.addEventListener('pointercancel', () => down = false);
}

let current = 0, turning = false;
function show(n) {
  current = n;
  const page = $('page');
  voice.pause();
  page.innerHTML = '';
  page.className = PAGES[n].name;
  PAGES[n](page);
  page.scrollTop = 0;
  $('num').textContent = 'صفحة ' + (n + 1) + ' من ' + PAGES.length;
  $('prev').disabled = n === 0;
  $('next').disabled = n === PAGES.length - 1;
}
function turn(step) {
  const n = current + step;
  if (turning || n < 0 || n >= PAGES.length) return;
  turning = true;
  const page = $('page');
  page.classList.add('out');
  setTimeout(() => {
    show(n);
    page.classList.add('in');
    setTimeout(() => { page.classList.remove('in'); turning = false; }, 350);
  }, 350);
}

document.addEventListener('DOMContentLoaded', () => {
  const font = el(document.head, 'link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Lalezar&display=swap';
  const roll = $('roll');
  el(roll, 'span', 'tube');
  el(roll, 'b', '', 'جورنال النهارده وصل');
  el(roll, 'small', '', 'يا ' + CONFIG.herName + '.. دوسي عشان تفرديه');
  roll.addEventListener('click', () => {
    roll.classList.add('open');
    song.src = CONFIG.song;
    song.play().catch(() => {});
    setTimeout(() => { roll.hidden = true; $('paper').hidden = false; show(0); }, 700);
  });
  $('prev').addEventListener('click', () => turn(-1));
  $('next').addEventListener('click', () => turn(1));
});
