/* سما: دوسة مطولة ← سما فيها صوركم وكواكبكم وبرجكم */
const $ = id => document.getElementById(id);
function el(parent, tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  if (tag === 'button') e.type = 'button';
  parent.appendChild(e);
  return e;
}
const nights = Math.max(0, Math.floor((Date.now() - new Date(CONFIG.startDate + 'T00:00:00')) / 86400000));
const audio = new Audio();
let loop = 0;                                   // حركة المشهد الحالي

/* ---------- النجوم اللي في الخلفية ---------- */
function starfield() {
  const c = $('stars'), g = c.getContext('2d');
  let dots = [], shoot = null;
  const size = () => {
    c.width = innerWidth; c.height = innerHeight;
    dots = Array.from({ length: 160 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, r: Math.random() * 1.5 + .3, p: Math.random() * 7 }));
  };
  addEventListener('resize', size);
  size();
  const draw = t => {
    g.clearRect(0, 0, c.width, c.height);
    dots.forEach(d => {
      g.globalAlpha = .35 + .65 * Math.abs(Math.sin(t / 900 + d.p));
      g.fillStyle = '#fff';
      g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.fill();
    });
    if (!shoot && Math.random() < .004) shoot = { x: Math.random() * c.width, y: Math.random() * c.height * .4, a: 1 };
    if (shoot) {
      g.globalAlpha = shoot.a;
      g.strokeStyle = '#fff';
      g.beginPath(); g.moveTo(shoot.x, shoot.y); g.lineTo(shoot.x - 70, shoot.y - 35); g.stroke();
      shoot.x += 9; shoot.y += 4.5; shoot.a -= .02;
      if (shoot.a <= 0) shoot = null;
    }
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

/* ---------- البوابة: دوسة مطولة ---------- */
function buildGate() {
  const gate = $('gate');
  el(gate, 'h1', '', 'يا ' + CONFIG.herName);
  el(gate, 'p', '', 'فيه سما معمولة ليكي لوحدك');
  const hold = el(gate, 'button', 'hold');
  hold.innerHTML = '<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54"/><circle class="fill" cx="60" cy="60" r="54"/></svg><span>❤</span>';
  el(gate, 'small', '', 'خليكي دايسة على القلب..');
  let timer = null;
  const start = e => {
    e.preventDefault();
    if (timer) return;
    hold.classList.add('on');
    timer = setTimeout(() => {
      gate.classList.add('done');
      setTimeout(() => { gate.hidden = true; $('sky').hidden = false; open('photos'); }, 800);
    }, 1800);
  };
  const stop = () => {
    if (gate.classList.contains('done')) return;
    clearTimeout(timer); timer = null;
    hold.classList.remove('on');
  };
  hold.addEventListener('pointerdown', start);
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => hold.addEventListener(n, stop));
  hold.addEventListener('contextmenu', e => e.preventDefault());
  // الأغنية لازم تبدأ من دوسة
  hold.addEventListener('click', () => { if (CONFIG.songs[0] && audio.paused) { audio.src = CONFIG.songs[0].file; audio.loop = true; audio.play().catch(() => {}); } });
}

/* ---------- الكارت اللي بيظهر ---------- */
function card(photo, title, text) {
  const back = el(document.body, 'div', 'pop');
  const box = el(back, 'div');
  if (photo) { const img = el(box, 'img'); img.src = photo; img.alt = ''; }
  if (title) el(box, 'h3', '', title);
  if (text) el(box, 'p', '', text);
  el(box, 'small', '', 'دوسي في أي حتة عشان تقفلي');
  back.addEventListener('click', () => back.remove());
}

/* ---------- ١) كرة الصور ---------- */
function photos(stage) {
  el(stage, 'p', 'tip', 'لفّي السما بصباعك، ودوسي على أي صورة');
  const space = el(stage, 'div', 'space');
  const n = CONFIG.photos.length;
  // توزيع الصور على سطح كرة
  const items = CONFIG.photos.map((src, i) => {
    const y = 1 - (i + .5) / n * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    const img = el(space, 'img', 'orb');
    img.src = src; img.alt = ''; img.draggable = false;
    return { img, src, x: Math.cos(a) * r, y: y * .85, z: Math.sin(a) * r };
  });
  let rot = 0, tilt = 0, speed = .004, last = null, moved = 0;
  space.addEventListener('pointerdown', e => { last = { x: e.clientX, y: e.clientY }; moved = 0; });
  space.addEventListener('pointermove', e => {
    if (!last) return;
    const dx = e.clientX - last.x, dy = e.clientY - last.y;
    moved += Math.abs(dx) + Math.abs(dy);
    speed = dx * .008;
    rot += speed; tilt = Math.max(-.6, Math.min(.6, tilt + dy * .005));
    last = { x: e.clientX, y: e.clientY };
  });
  const up = () => last = null;
  space.addEventListener('pointerup', e => {
    up();
    if (moved > 8) return;
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    if (hit && hit.classList.contains('orb')) card(hit.getAttribute('src'));
  });
  space.addEventListener('pointerleave', up);
  space.addEventListener('pointercancel', up);
  const frame = () => {
    if (!last) { rot += speed; speed += (.004 - speed) * .03; }
    const R = Math.min(space.clientWidth, space.clientHeight) * .38;
    items.forEach(p => {
      const x = p.x * Math.cos(rot) + p.z * Math.sin(rot), z0 = p.z * Math.cos(rot) - p.x * Math.sin(rot);
      const y = p.y * Math.cos(tilt) - z0 * Math.sin(tilt), z = p.y * Math.sin(tilt) + z0 * Math.cos(tilt);
      const s = .65 + (z + 1) * .28;
      p.img.style.transform = 'translate(-50%,-50%) translate(' + x * R * 1.15 + 'px,' + y * R * 1.25 + 'px) scale(' + s + ')';
      p.img.style.zIndex = Math.round((z + 1) * 100);
      p.img.style.opacity = .35 + (z + 1) * .33;
    });
    loop = requestAnimationFrame(frame);
  };
  frame();
}

/* ---------- ٢) الكواكب ---------- */
function planets(stage) {
  el(stage, 'p', 'tip', 'كل كوكب فيه ذكرى.. اصطاديه');
  const space = el(stage, 'div', 'space');
  el(space, 'div', 'sun', CONFIG.myName + ' ♥ ' + CONFIG.herName);
  const list = CONFIG.planets.map((p, i) => {
    const ring = el(space, 'i', 'ring');
    const b = el(space, 'button', 'planet');
    el(b, 'span').style.background = 'radial-gradient(circle at 30% 30%,#fff,' + p.color + ' 45%,#1a1440)';
    el(b, 'small', '', p.name);
    b.addEventListener('click', () => card(p.photo, p.name, p.text));
    return { b, ring, a: i * 1.9 };
  });
  const frame = () => {
    const max = Math.min(space.clientWidth / 2 - 34, space.clientHeight / 2 - 40);
    list.forEach((o, i) => {
      const r = 70 + (max - 70) * (list.length > 1 ? i / (list.length - 1) : 1);
      o.a += .006 / (1 + i * .5);
      o.ring.style.width = o.ring.style.height = r * 2 + 'px';
      o.b.style.transform = 'translate(-50%,-50%) translate(' + Math.cos(o.a) * r + 'px,' + Math.sin(o.a) * r + 'px)';
    });
    loop = requestAnimationFrame(frame);
  };
  frame();
}

/* ---------- ٣) برجنا: وصّلي النجوم ---------- */
function constellation(stage) {
  const tip = el(stage, 'p', 'tip', 'دوسي على النجمة رقم 1 وكمّلي بالترتيب');
  const box = el(stage, 'div', 'heart-box');
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 100 100');
  const line = document.createElementNS(ns, 'polyline');
  svg.appendChild(line);
  box.appendChild(svg);
  const word = el(stage, 'p', 'word', '');
  const n = CONFIG.stars.length;
  // نقط على شكل قلب
  const points = CONFIG.stars.map((_, i) => {
    const t = i / n * Math.PI * 2;
    return [50 + 16 * Math.pow(Math.sin(t), 3) * 2.7, 47 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 2.7];
  });
  let next = 0;
  points.forEach(([x, y], i) => {
    const s = el(box, 'button', 'star', i + 1);
    s.style.left = x + '%'; s.style.top = y + '%';
    if (!i) s.classList.add('next');
    s.addEventListener('click', () => {
      if (i !== next) return;
      next++;
      s.classList.remove('next'); s.classList.add('lit');
      word.textContent = CONFIG.stars[i];
      const drawn = points.slice(0, next);
      if (next === n) drawn.push(points[0]);
      line.setAttribute('points', drawn.map(p => p.join(',')).join(' '));
      if (next < n) box.querySelectorAll('.star')[next].classList.add('next');
      else { box.classList.add('complete'); tip.textContent = 'برجنا اكتمل'; word.textContent = CONFIG.constellationEnd; }
    });
  });
}

/* ---------- ٤) أمنيات ---------- */
function wishes(stage) {
  el(stage, 'p', 'tip', 'امسكي النجمة الواقعة.. كل واحدة فيها أمنية');
  const space = el(stage, 'div', 'space');
  const out = el(stage, 'p', 'word', '');
  let n = 0;
  const comet = el(space, 'button', 'comet', '🌠');
  const move = () => {
    comet.style.left = 8 + Math.random() * 68 + '%';
    comet.style.top = 8 + Math.random() * 68 + '%';
  };
  move();
  comet.addEventListener('click', () => {
    out.textContent = CONFIG.wishes[n % CONFIG.wishes.length];
    out.style.animation = 'none'; void out.offsetWidth; out.style.animation = '';
    n++;
    move();
  });
}

/* ---------- ٥) إشارات صوتية ---------- */
function signals(stage) {
  el(stage, 'p', 'tip', 'إشارات جاية من الفضا 📡');
  const list = el(stage, 'div', 'signals');
  CONFIG.voices.concat(CONFIG.songs).forEach(item => {
    const b = el(list, 'button', 'signal');
    const icon = el(b, 'span', '', '▶');
    el(b, 'b', '', item.title);
    b.addEventListener('click', () => {
      const same = b.classList.contains('on') && !audio.paused;
      list.querySelectorAll('.signal').forEach(x => { x.classList.remove('on'); x.firstChild.textContent = '▶'; });
      if (same) { audio.pause(); return; }
      audio.loop = false;
      audio.src = item.file;
      audio.play().then(() => { b.classList.add('on'); icon.textContent = '⏸'; }).catch(() => icon.textContent = '✕');
      audio.onended = () => { b.classList.remove('on'); icon.textContent = '▶'; };
    });
  });
}

const PLACES = [['photos', '🌌', 'سماءنا', photos], ['planets', '🪐', 'كواكبنا', planets], ['heart', '✨', 'برجنا', constellation], ['wish', '🌠', 'أمنيات', wishes], ['voices', '📡', 'إشارات', signals]];
function open(id) {
  cancelAnimationFrame(loop);
  const stage = $('stage');
  stage.innerHTML = '';
  stage.className = id;
  PLACES.find(p => p[0] === id)[3](stage);
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.id === id));
}

document.addEventListener('DOMContentLoaded', () => {
  const font = el(document.head, 'link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Reem+Kufi&family=Almarai&display=swap';
  starfield();
  buildGate();
  const head = document.querySelector('#sky header');
  el(head, 'strong', '', nights);
  el(head, 'span', '', 'ليلة وإحنا تحت نفس السما');
  PLACES.forEach(([id, icon, name]) => {
    const b = el(document.querySelector('nav'), 'button');
    b.dataset.id = id;
    el(b, 'span', '', icon);
    el(b, 'small', '', name);
    b.addEventListener('click', () => open(id));
  });
});
