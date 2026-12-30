/* ===== كود الموقع. الكلام والصور في config.js ===== */

const $ = id => document.getElementById(id);
const START_DATE = new Date(CONFIG.startDate + 'T00:00:00');

function make(parent, tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  parent.appendChild(el);
  return el;
}
function formatTime(s) {
  if (!s || isNaN(s)) return '0:00';
  return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
}

/* ---------- الظرف ---------- */
const ENVELOPES = {
  // 1) كريمي ملكي بختم شمع وحروفكم
  1: { back: '#d9c7a3', flapIn: '#8b1a2a', side: '#efe4cc', bottom: '#f7efdc', flap: '#f3e9d2', line: '#e8899f',
    deco: '<rect x="12" y="12" width="296" height="186" rx="4" fill="none" stroke="#e8899f" stroke-width="1.5" stroke-dasharray="6 4"/>',
    seal: '<circle cx="160" cy="116" r="30" fill="#7a1022"/><circle cx="160" cy="116" r="23" fill="none" stroke="#e8c878" stroke-width="1.5"/>' +
      '<text x="160" y="123" text-anchor="middle" font-family="Amiri,Georgia,serif" font-size="19" fill="#ffd3dd">M♥E</text>' },
  // 2) ورق كرافت مربوط بخيط وكارت باسمها
  2: { back: '#8f6a45', flapIn: '#6e4f31', side: '#b98f63', bottom: '#c79d70', flap: '#c2976a', line: '#8f6a45',
    deco: '<path d="M0 138H320M96 0V210" stroke="#f3eadb" stroke-width="3" fill="none"/>' +
      '<g transform="translate(96 138)"><path d="M0 0C-34-30-44 8 0 0C34-30 44 8 0 0L-18 30M0 0L20 28" stroke="#f3eadb" stroke-width="3" fill="none"/></g>',
    seal: '<g transform="rotate(-7 222 160)"><rect x="170" y="142" width="104" height="38" rx="5" fill="#faf6ec" stroke="#58101c"/>' +
      '<circle cx="180" cy="161" r="3.5" fill="#58101c"/><text x="228" y="168" text-anchor="middle" font-family="Amiri,Georgia,serif" font-size="19" fill="#58101c">My Love</text></g>' },
  // 3) نبيتي قطيفة بشريطة دهبي وفيونكة
  3: { back: '#3d060e', flapIn: '#e8899f', side: '#6d1221', bottom: '#7c1728', flap: '#86192c', line: '#e8899f',
    deco: '<path d="M138 0H182V210H138z" fill="#d4b06a" opacity=".95"/><path d="M146 0V210M174 0V210" stroke="#f5e0a8" stroke-width="2"/>',
    seal: '<g transform="translate(160 108)" stroke="#b35a72" stroke-width="2"><path d="M-6 8L-30 62L-12 52L-4 66L8 10z M6 8L30 62L12 52L4 66L-8 10z" fill="#e8899f"/>' +
      '<path d="M0 0C-28-40-78-30-62 4C-52 26-18 14 0 0zM0 0C28-40 78-30 62 4C52 26 18 14 0 0z" fill="#ffd3dd"/><circle r="13" fill="#ffc2d1"/></g>' },
  // 4) ليلة بنجوم وقمر
  4: { back: '#5c0c26', flapIn: '#ffc2d1', side: '#b81f48', bottom: '#cc2a55', flap: '#d9365f', line: '#ffd3dd',
    deco: '<g fill="#ffc2d1">' + [[34,150,18],[66,182,12],[286,148,16],[256,184,11],[30,92,10],[292,90,12],[108,172,9],[214,166,9]]
      .map(p => '<text x="' + p[0] + '" y="' + p[1] + '" font-size="' + p[2] + '" text-anchor="middle">♥</text>').join('') + '</g>',
    seal: '<path d="M160 150c-22-16-42-30-42-50c0-13 10-22 22-22c9 0 16 5 20 12c4-7 11-12 20-12c12 0 22 9 22 22c0 20-20 34-42 50z" fill="#fff5f6" stroke="#ffc2d1" stroke-width="3"/>' +
      '<text x="160" y="112" text-anchor="middle" font-family="Georgia,serif" font-size="18" fill="#b81f48">M♥E</text>' },
  // 5) أحمر بختم قلب دهبي
  5: { back: '#6e0d17', flapIn: '#8a1420', side: 'url(#redSide)', bottom: 'url(#redBottom)', flap: 'url(#redFlap)', line: '#b8303c', scallop: true,
    defs: '<linearGradient id="redSide" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9c1a26"/><stop offset="1" stop-color="#7c0f1b"/></linearGradient>' +
      '<linearGradient id="redBottom" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#99182400"/><stop offset="0" stop-color="#991824"/><stop offset="1" stop-color="#7e101c"/></linearGradient>' +
      '<linearGradient id="redFlap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a81f2c"/><stop offset="1" stop-color="#8c1421"/></linearGradient>' +
      '<radialGradient id="gold" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#ffe2a0"/><stop offset=".55" stop-color="#c08a35"/><stop offset="1" stop-color="#855817"/></radialGradient>',
    deco: '',
    seal: '<g transform="translate(160 122)" style="filter:drop-shadow(0 4px 4px rgba(0,0,0,.45))">' +
      '<path d="M0 30C-7 31-12 24-19 18C-29 9-34 1-32-10C-30-22-19-28-9-24C-4-22-2-19 1-18C5-22 11-27 20-24C31-20 35-9 31 2C28 11 20 16 13 22C8 26 6 30 0 30Z" fill="url(#gold)"/>' +
      '<path d="M0 20C-12 11-23 3-23-7C-23-15-17-19-11-19C-6-19-2-16 0-12C2-16 6-19 11-19C17-19 23-15 23-7C23 3 12 11 0 20Z" fill="none" stroke="#7a4f12" stroke-width="2.5"/>' +
      '<path d="M0 11C-7 6-13 1-13-5C-13-9-10-11-7-11C-4-11-1-9 0-6C1-9 4-11 7-11C10-11 13-9 13-5C13 1 7 6 0 11Z" fill="#b37e2c" stroke="#ffe2a0" stroke-width="1.2"/></g>' }
};

function buildEnvelope() {
  const asked = new URLSearchParams(location.search).get('env');
  if (String(asked || CONFIG.envelopeStyle) === '6') { build3DEnvelope(); return; }
  if (String(asked || CONFIG.envelopeStyle) === '7') { buildBowEnvelope(); return; }
  if (String(asked || CONFIG.envelopeStyle) === '8') { buildRibbonEnvelope(); return; }
  if (String(asked || CONFIG.envelopeStyle) === '9') { buildHandEnvelope(); return; }
  const style = ENVELOPES[asked] || ENVELOPES[CONFIG.envelopeStyle] || ENVELOPES[5];
  const flap = 'M0 0H320L172 118Q160 127 148 118Z';
  $('envelopeBtn').innerHTML =
    '<svg class="env-svg-new" viewBox="0 0 320 210">' +
      '<defs>' + (style.defs || '') + '</defs>' +
      '<rect width="320" height="210" rx="6" fill="' + style.back + '"/>' +
      '<path class="env-flap-back" d="' + flap + '" fill="' + style.flapIn + '"/>' +
      '<g class="env-letter">' + (style.scallop
        ? '<path d="M22 20' + 'q11.5-7 23 0t23 0'.repeat(6) + 'V188H22Z" fill="#f1e8db"/>'
        : '<rect x="22" y="18" width="276" height="170" rx="6" fill="#fbf7ee" stroke="#e8899f"/>') +
        '<text class="env-top" x="160" y="62" text-anchor="middle" font-family="\'Great Vibes\',cursive" font-size="40" fill="#c4374f"></text>' +
        '<text class="env-name" x="160" y="96" text-anchor="middle" font-family="\'Great Vibes\',cursive" font-size="28" fill="#6d1233"></text></g>' +
      '<path d="M0 0L160 118L0 210Z M320 0L160 118L320 210Z" fill="' + style.side + '" stroke="' + style.line + '" stroke-opacity=".5"/>' +
      '<path d="M0 210L146 104Q160 95 174 104L320 210Z" fill="' + style.bottom + '" stroke="' + style.line + '" stroke-opacity=".6"/>' +
      '<path class="env-flap-front" d="' + flap + '" fill="' + style.flap + '" stroke="' + style.line + '" stroke-width="1.5"/>' +
      '<g class="env-deco">' + style.deco + style.seal + '</g>' +
    '</svg>';
  document.querySelector('.env-top').textContent = CONFIG.envelopeText;
  document.querySelector('.env-name').textContent = CONFIG.herName + ' ♥';
}

let envelopeOpening = false;
function openEnvelope() {
  if (envelopeOpening) return;
  envelopeOpening = true;
  $('envelopeBtn').classList.add('opening');
  $('openText').classList.add('fade-out');
  setTimeout(() => {
    $('screen1').classList.add('leaving');
    setTimeout(() => goToScreen(2), 400);
  }, 2400);
}

/* ---------- التنقل والجواب وكلمة السر ---------- */
function goToScreen(n) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $('screen' + n).classList.add('active');
  if (n === 3) setTimeout(() => $('passwordInput').focus(), 300);
  if (n === 4) tryPlayMusic();
}

// الجواب بيظهر كله مرة واحدة على الورقة
function showLetter() {
  $('letterBody').textContent = CONFIG.letter;
}

let unlocking = false;
function checkPassword() {
  if (unlocking) return;
  const screen = $('screen3');
  if ($('passwordInput').value.trim() === CONFIG.password) {
    unlocking = true;
    $('errorMsg').style.display = 'none';
    $('passwordInput').blur();
    screen.classList.add('unlocked');
    launchConfetti();
    setTimeout(() => goToScreen(4), 1300);
  } else {
    $('errorMsg').style.display = 'block';
    screen.classList.remove('wrong');
    void screen.offsetWidth;
    screen.classList.add('wrong');
    setTimeout(() => screen.classList.remove('wrong'), 600);
  }
}

function checkSecret() {
  const value = $('secretInput').value.trim().toLowerCase();
  if (CONFIG.secretWords.includes(value)) {
    $('secretLock').style.display = 'none';
    $('secretContent').classList.add('show');
  } else {
    $('secretError').style.display = 'block';
  }
}

/* ---------- رسم المحتوى من config.js ---------- */
function renderContent() {
  document.querySelectorAll('[data-text]').forEach(el => el.textContent = CONFIG.text[el.dataset.text]);
  document.querySelectorAll('[data-placeholder]').forEach(el => el.placeholder = CONFIG.text[el.dataset.placeholder]);
  $('myName').textContent = CONFIG.myName;
  $('herName').textContent = CONFIG.herName;
  $('secretHint').textContent = CONFIG.secretHint;
  $('secretText').textContent = CONFIG.secretMessage;
  $('longText').textContent = CONFIG.longMessage;
  showLetter();
  ['letterPaper', 'secretContent'].forEach(id => tearPaper($(id)));
  $('vnLabel0').textContent = CONFIG.voiceNotes.mineLabel;
  $('vnLabel1').textContent = CONFIG.voiceNotes.hersLabel;

  CONFIG.dates.forEach(d => {
    const item = make($('datesList'), 'div', 'date-item');
    make(item, 'div', 'date-dot');
    const box = make(item, 'div');
    make(box, 'div', 'date-value', '❤️ ' + d.date);
    make(box, 'div', 'date-desc', d.text);
  });
  CONFIG.details.forEach((text, i) => {
    const item = make($('detailsList'), 'li', 'detail-item');
    make(item, 'div', 'detail-num', i + 1);
    make(item, 'div', 'detail-text', text);
  });
  const hearts = ['❤️', '💗', '💖', '🤍', '💕', '💘'];
  CONFIG.reasons.forEach((text, i) => {
    const card = make($('reasonsGrid'), 'div', 'reason-card');
    const inner = make(card, 'div', 'flip-inner');
    const front = make(inner, 'div', 'flip-face flip-front');
    make(front, 'div', 'heart-icon', hearts[i % hearts.length]);
    make(front, 'div', 'reason-hint', CONFIG.text.tap_here);
    make(make(inner, 'div', 'flip-face flip-back'), 'div', 'reason-text', text);
    card.addEventListener('click', () => card.classList.toggle('revealed'));
  });
  CONFIG.openWhen.forEach(o => {
    const item = make($('openWhenList'), 'div', 'open-when-item');
    const header = make(item, 'div', 'open-when-header');
    make(header, 'span', '', o.title);
    make(make(item, 'div', 'open-when-body'), 'div', 'open-when-content', o.text);
    header.addEventListener('click', () => item.classList.toggle('open'));
  });
  CONFIG.dreams.forEach(d => {
    const item = make($('dreamsList'), 'li', 'dream-item');
    make(item, 'span', 'dream-icon', d.icon);
    make(item, 'span', 'dream-text', d.text);
  });
}

async function buildPhotos() {
  let added = [];
  try {
    const stop = new AbortController();
    setTimeout(() => stop.abort(), 4000);
    const res = await fetch('images/added.json?t=' + Date.now(), { cache: 'no-store', signal: stop.signal });
    if (res.ok) added = await res.json();
  } catch (e) { /* مفيش صور مضافة */ }
  buildCollage(CONFIG.photos.concat(added));
}

/* ---------- الصور: كبيرة وتحتها اتنين ---------- */
function buildCollage(list) {
  const box = $('polaroidStack');
  const observer = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); observer.unobserve(e.target); }
  }), { threshold: .12 });
  let count = 0;
  const notes = CONFIG.photoNotes || [];
  const add = (src, video) => {
    // رسالة صغيرة بعد كل 3 صور
    if (count && count % 3 === 0 && notes.length) {
      const note = make(box, 'p', 'note', notes[(count / 3 - 1) % notes.length]);
      observer.observe(note);
    }
    const frame = make(box, 'div', 'shot ' + (count % 3 === 0 ? 'big' : 'small') + (video ? ' is-video' : ''));
    const media = make(frame, video ? 'video' : 'img');
    if (video) {
      media.muted = true;
      media.playsInline = true;
      media.preload = 'metadata';
      media.src = src + (src.startsWith('blob:') ? '' : '#t=0.1');   // عشان الآيفون يعرض أول صورة
    } else {
      media.src = src;
      media.alt = '';
      media.loading = 'lazy';
    }
    frame.addEventListener('click', () => openLightbox(src, video ? 'video' : 'img'));
    observer.observe(frame);
    count++;
  };
  list.forEach(src => add(src, /\.(mp4|mov|webm)$/i.test(src)));
  box.addPhoto = add;
}

/* ---------- صفحتين ---------- */
function showPage(n) {
  $('page1').hidden = n !== 1;
  $('page2').hidden = n !== 2;
  window.scrollTo(0, 0);
  $('screen4').scrollTop = 0;
}

/* ---------- العداد ---------- */
function startCounter() {
  const update = () => {
    const diff = Math.max(0, Math.floor((new Date() - START_DATE) / 1000));
    $('days').textContent = Math.floor(diff / 86400);
    $('hours').textContent = String(Math.floor(diff % 86400 / 3600)).padStart(2, '0');
    $('minutes').textContent = String(Math.floor(diff % 3600 / 60)).padStart(2, '0');
    $('seconds').textContent = String(diff % 60).padStart(2, '0');
  };
  update();
  setInterval(update, 1000);
}

/* ---------- الخريطة ---------- */
let mapCloseTimer = null;
let mapRequest = 0;

function showMapPlace(index) {
  const p = CONFIG.places[index];
  if (!p) return;
  document.querySelectorAll('.map-pin').forEach(el => el.classList.remove('active'));
  const pin = document.querySelector('.map-pin[data-index="' + index + '"]');
  pin?.classList.add('active');

  const modal = $('mapModal');
  const card = $('mapModalCard');
  const img = $('mapModalImg');
  const title = $('mapModalTitle');
  const text = $('mapModalText');
  if (!modal || !card) return;

  clearTimeout(mapCloseTimer);
  const request = ++mapRequest;

  if (img) {
    if (p.image) { img.src = p.image; img.hidden = false; }
    else { img.removeAttribute('src'); img.hidden = true; }
  }
  if (title) title.textContent = p.name || '';
  if (text) text.textContent = p.text || '';

  // نحسب مكان النقطة عشان الكارت يطلع منها
  if (pin) {
    const r = pin.getBoundingClientRect();
    card.style.setProperty('--from-x', (r.left + r.width / 2 - window.innerWidth / 2) + 'px');
    card.style.setProperty('--from-y', (r.top + r.height / 2 - window.innerHeight / 2) + 'px');
  }

  modal.hidden = false;
  document.body.style.overflow = 'hidden';

  // نستنى الصورة تحمل عشان الأنيميشن ميقطعش
  const ready = (img && p.image && img.decode) ? img.decode().catch(() => {}) : Promise.resolve();
  // لو الصورة اتأخرت، افتح الكارت برضه بعد نص ثانية
  Promise.race([ready, new Promise(done => setTimeout(done, 500))]).then(() => {
    if (request !== mapRequest) return;
    void card.offsetWidth;
    modal.classList.add('open');
  });
}

function closeMapModal() {
  const modal = $('mapModal');
  if (!modal) return;
  mapRequest++;
  modal.classList.remove('open');
  clearTimeout(mapCloseTimer);
  mapCloseTimer = setTimeout(() => {
    modal.hidden = true;
    document.body.style.overflow = '';
  }, 420);
}

function buildMap() {
  const map = $('map');
  CONFIG.places.forEach((place, i) => {
    const pin = make(map, 'button', 'map-pin');
    pin.type = 'button';
    pin.dataset.index = i;
    pin.style.top = place.top + '%';
    pin.style.left = place.left + '%';
    make(pin, 'span', 'pin-dot');
    make(pin, 'span', 'pin-label', place.name);
    pin.addEventListener('click', () => showMapPlace(i));
  });
      const ns = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('class', 'map-route');
      svg.innerHTML = '<mask id="routeMask" maskUnits="userSpaceOnUse" x="0" y="0" width="2000" height="2000">' +
        '<path class="pen" pathLength="1"/></mask><path class="dots" mask="url(#routeMask)"/>';
      map.appendChild(svg);
      const draw = () => {
        if (!map.clientWidth) return;
        const points = [...map.querySelectorAll('.map-pin')].map(pin =>
          [pin.offsetLeft, pin.offsetTop - pin.offsetHeight / 2 + 9]);
        let d = 'M' + points[0].join(' ');
        for (let i = 1; i < points.length; i++) {
          const [x1, y1] = points[i - 1], [x2, y2] = points[i];
          const bend = i % 2 ? 34 : -34;
          d += ' Q' + ((x1 + x2) / 2 + bend) + ' ' + ((y1 + y2) / 2 - bend / 2) + ' ' + x2 + ' ' + y2;
        }
        svg.querySelectorAll('path').forEach(p => p.setAttribute('d', d));
      };
      if ('ResizeObserver' in window) new ResizeObserver(draw).observe(map);
      else window.addEventListener('resize', draw);
}

/* ---------- القصاصات (confetti) ---------- */
function launchConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#ffc2d1','#e8899f','#c4374f','#fbf6ea','#8a5fb0','#fff'];
  const pieces = [];
  for (let i = 0; i < 100; i++) {
    pieces.push({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height - canvas.height,
      w: 6 + Math.random() * 8, h: 8 + Math.random() * 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: 2 + Math.random() * 4, rot: Math.random() * 360, rotSpeed: -4 + Math.random() * 8
    });
  }
  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.y += p.speed; p.rot += p.rotSpeed;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.color; ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h); ctx.restore();
    });
    if (++frame < 140) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

function openLightbox(src, type) {
  const lb = $('lightbox');
  const img = $('lightboxImg');
  const vid = $('lightboxVideo');
  if (!lb) return;
  if (type === 'video') {
    // وقف أغنية الموقع والرسائل الصوتية وقت الفيديو
    const song = $('bgMusic');
    resumeSong = !!song && !song.paused;
    song?.pause();
    stopAllVoiceNotes();
    if (img) img.hidden = true;
    if (vid) { vid.hidden = false; vid.src = src; vid.play().catch(()=>{}); }
  } else {
    if (vid) { vid.pause(); vid.removeAttribute('src'); vid.hidden = true; }
    if (img) { img.hidden = false; img.src = src; }
  }
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  const lb = $('lightbox');
  const vid = $('lightboxVideo');
  if (vid) { vid.pause(); vid.removeAttribute('src'); }
  if (lb) lb.hidden = true;
  // رجّع الأغنية لو كانت شغالة
  if (resumeSong) { resumeSong = false; tryPlayMusic(); }
  document.body.style.overflow = '';
}


/* ---------- الرسايل الصوتية ---------- */
let voicePlaying = false;
let activeVn = -1;

function stopAllVoiceNotes() {
  for (let i = 0; i < 2; i++) {
    const a = $('voiceAudio' + i);
    const b = $('vnBubble' + i);
    if (a) { a.pause(); a.currentTime = 0; }
    if (b) b.classList.remove('playing');
  }
  activeVn = -1;
  voicePlaying = false;
}

function toggleVoiceNote(index) {
  const audio = $('voiceAudio' + index);
  const bubble = $('vnBubble' + index);
  const durEl = $('vnDur' + index);
  if (!audio || !bubble) return;

  // if same playing → stop
  if (activeVn === index && voicePlaying) {
    stopAllVoiceNotes();
    return;
  }

  stopAllVoiceNotes();

  audio.play().then(() => {
    activeVn = index;
    voicePlaying = true;
    bubble.classList.add('playing');
  }).catch(() => {
    alert('ملف الرسالة الصوتية مش موجود في فولدر images');
  });

  audio.ontimeupdate = () => {
    if (durEl) durEl.textContent = formatTime(audio.currentTime);
  };
  audio.onloadedmetadata = () => {
    if (durEl && audio.duration) durEl.textContent = formatTime(audio.duration);
  };
  if (audio.duration && durEl) durEl.textContent = formatTime(audio.duration);

  audio.onended = () => {
    bubble.classList.remove('playing');
    if (durEl) durEl.textContent = formatTime(audio.duration || 0);
    activeVn = -1;
    voicePlaying = false;
  };
}

function setupVoiceNotes() {
  document.querySelectorAll('.vn-wave i').forEach((bar, i) => bar.style.height = 22 + (i % 25 * 37) % 70 + '%');
  [CONFIG.voiceNotes.mine, CONFIG.voiceNotes.hers].forEach((file, i) => {
    const audio = $('voiceAudio' + i);
    audio.addEventListener('loadedmetadata', () => $('vnDur' + i).textContent = formatTime(audio.duration));
    [['.mp3', 'audio/mpeg'], ['.m4a', 'audio/mp4']].forEach(([ext, type]) => {
      const source = make(audio, 'source');
      source.src = file + ext;
      source.type = type;
    });
    audio.load();
  });
}

/* ---------- الأغاني ---------- */
function tryPlayMusic() {
  const audio = $('bgMusic');
  audio.volume = 0.45;
  audio.play().catch(() => {});
}
function toggleSongPlay() {
  const audio = $('bgMusic');
  if (audio.paused) audio.play().catch(() => alert('ملف الأغنية مش موجود في فولدر images'));
  else audio.pause();
}
function setupPlayer() {
  const audio = $('bgMusic');
  const player = $('miniPlayer');
  const range = $('songRange');
  let current = 0;
  let type = 0; // mp3 وبعدها m4a
  let wanted = false; // المفروض تشتغل بعد تغيير الأغنية؟
  let missing = 0;
  const types = ['.mp3', '.m4a'];

  const progress = () => range.style.setProperty('--done', range.value + '%');

  function load(i) {
    current = (i + CONFIG.songs.length) % CONFIG.songs.length;
    type = 0;
    const song = CONFIG.songs[current];
    $('mpTitle').textContent = song.title;
    $('mpCount').textContent = (current + 1) + ' / ' + CONFIG.songs.length;
    $('mpCover').src = song.cover;
    range.value = 0;
    progress();
    $('songCurrent').textContent = '0:00';
    $('songDuration').textContent = '0:00';
    audio.src = song.file + types[type];
  }
  function change(step) {
    wanted = wanted || !audio.paused;
    missing = 0;
    load(current + step);
    if (wanted) audio.play().catch(() => {});
  }

  audio.addEventListener('error', () => {
    if (type < types.length - 1) {
      audio.src = CONFIG.songs[current].file + types[++type];
    } else if (++missing < CONFIG.songs.length) {
      load(current + 1); // الملف مش موجود، روح للي بعدها
    } else {
      return;
    }
    if (wanted) audio.play().catch(() => {});
  });
  audio.addEventListener('playing', () => { wanted = true; missing = 0; player.classList.add('is-playing'); });
  audio.addEventListener('pause', () => {
    player.classList.remove('is-playing');
    if (!audio.ended) wanted = false;
  });
  audio.addEventListener('ended', () => { wanted = true; change(1); });
  $('mpNext').addEventListener('click', () => change(1));
  $('mpPrev').addEventListener('click', () => change(-1));
  load(0);
  $('songPlayBtn').addEventListener('click', toggleSongPlay);
  audio.addEventListener('play', () => $('songPlayBtn').classList.add('playing'));
  audio.addEventListener('pause', () => $('songPlayBtn').classList.remove('playing'));
  audio.addEventListener('loadedmetadata', () => $('songDuration').textContent = formatTime(audio.duration));
  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    range.value = audio.currentTime / audio.duration * 100;
    progress();
    $('songCurrent').textContent = formatTime(audio.currentTime);
  });
  range.addEventListener('input', () => {
    progress();
    if (audio.duration) audio.currentTime = range.value / 100 * audio.duration;
  });
}

/* ---------- قلوب الخلفية وقلب أول الصفحة ---------- */
function buildSky() {
  const sky = make(document.body, 'div');
  sky.id = 'sky';
  for (let i = 0; i < 22; i++) {
    const heart = make(sky, 'i', '', i % 3 ? '♥' : '♡');
    heart.style.cssText = 'left:' + Math.random() * 96 + '%;font-size:' + (10 + Math.random() * 18) +
      'px;animation-duration:' + (10 + Math.random() * 12) + 's;animation-delay:-' + Math.random() * 20 + 's';
  }
  // قلب صغير يطلع من مكان ما تدوس
  document.addEventListener('click', e => {
    if (!e.clientX || e.target.closest('input, video, .editor')) return;
    for (let i = 0; i < 4; i++) {
      const heart = make(document.body, 'span', 'tap-heart', '♥');
      heart.style.left = e.clientX + 'px';
      heart.style.top = e.clientY + 'px';
      heart.style.setProperty('--x', (Math.random() * 70 - 35) + 'px');
      setTimeout(() => heart.remove(), 900);
    }
  });
}

/* ---------- قلوب صفحة الجواب ---------- */
function createHearts() {
  const c = $('hearts2');
  if (!c) return;
  const hearts = ['❤️','💕','💗','💖','🤍'];
  for (let i = 0; i < 12; i++) {
    const s = document.createElement('span');
    s.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    s.style.left = Math.random() * 100 + '%';
    s.style.animationDelay = (Math.random() * 8) + 's';
    s.style.fontSize = (12 + Math.random() * 14) + 'px';
    c.appendChild(s);
  }
}

/* ---------- الرسالة الطويلة ---------- */
/* ---------- دخول الأقسام مع السكرول ---------- */
function setupReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('#screen4 .story-header, #screen4 .free-section, #screen4 .polaroid-section').forEach(section => {
    section.classList.add('reveal');
    observer.observe(section);
  });
}

/* ---------- الخطوط ---------- */
function loadFonts() {
  const names = [CONFIG.titleFont, CONFIG.textFont, 'Great Vibes'];
  names.forEach(name => {
    const link = make(document.head, 'link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=' + name.replace(/ /g, '+') + '&display=swap';
  });
  document.documentElement.style.setProperty('--font-title', "'" + CONFIG.titleFont + "', serif");
  document.documentElement.style.setProperty('--font-text', "'" + CONFIG.textFont + "', sans-serif");
}

/* ---------- التشغيل ---------- */
document.addEventListener('DOMContentLoaded', () => {
  loadFonts();
  renderContent();
  buildEnvelope();
  buildSky();
  buildMap();
  createHearts();
  startCounter();
  setupVoiceNotes();
  setupPlayer();
  buildPhotos();
  setupReveal();
  $('passwordInput').addEventListener('keypress', e => { if (e.key === 'Enter') checkPassword(); });
  $('secretInput').addEventListener('keypress', e => { if (e.key === 'Enter') checkSecret(); });
  $('lightboxClose').addEventListener('click', closeLightbox);
  $('lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLightbox(); });
});

/* ---------- الظرف 3D (envelopeStyle: 6) ---------- */
function build3DEnvelope() {
  const heart = 'M50 88C24 70 6 55 6 33C6 18 17 8 30 8c9 0 16 5 20 13C54 13 61 8 70 8c13 0 24 10 24 25c0 22-18 37-44 55z';
  const button = $('envelopeBtn');
  button.innerHTML = '';
  button.classList.add('is-3d');
  const scene = make(button, 'div', 'e3d');
  make(scene, 'div', 'e3d-shadow');
  const body = make(scene, 'div', 'e3d-body');
  ['back', 'edge-bottom', 'edge-left', 'edge-right'].forEach(n => make(body, 'div', 'e3d-' + n));
  const letter = make(body, 'div', 'e3d-letter');
  make(letter, 'div', 'e3d-love', CONFIG.envelopeText);
  make(letter, 'div', 'e3d-name', CONFIG.herName + ' ♥');
  const pocket = make(body, 'div', 'e3d-pocket');
  ['left', 'right', 'low'].forEach(n => make(pocket, 'div', 'e3d-' + n));
  const flap = make(body, 'div', 'e3d-flap');
  make(flap, 'div', 'e3d-flap-out');
  make(flap, 'div', 'e3d-flap-in');
  // الختم: طبقات فوق بعض عشان يبقى له سُمك
  const seal = make(body, 'div', 'e3d-seal');
  for (let i = 0; i < 7; i++) {
    const top = i === 6;
    seal.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 100 96" style="transform:translateZ(' + i * 1.6 + 'px)">' +
      (top ? '<defs><radialGradient id="g3d" cx="32%" cy="25%" r="85%"><stop offset="0" stop-color="#fff0c4"/><stop offset=".45" stop-color="#d8a447"/><stop offset="1" stop-color="#8a5c18"/></radialGradient></defs>' : '') +
      '<path d="' + heart + '" fill="' + (top ? 'url(#g3d)' : '#8a5c18') + '"/>' +
      (top ? '<path d="' + heart + '" transform="translate(16 15) scale(.68)" fill="none" stroke="#855614" stroke-width="5"/>' +
        '<path d="' + heart + '" transform="translate(29 28) scale(.42)" fill="#c2902f" stroke="#ffe7ad" stroke-width="4"/>' : '') +
      '</svg>');
  }
  // يميل مع الصباع أو الماوس
  const tilt = (x, y) => {
    body.style.setProperty('--ry', ((x / window.innerWidth - .5) * 40) + 'deg');
    body.style.setProperty('--rx', ((.5 - y / window.innerHeight) * 28 + 6) + 'deg');
    body.classList.add('touched');
  };
  $('screen1').addEventListener('pointermove', e => tilt(e.clientX, e.clientY));
  $('screen1').addEventListener('pointerleave', () => body.classList.remove('touched'));
  $('screen1').addEventListener('pointerup', e => { if (e.pointerType === 'touch') body.classList.remove('touched'); });
}

/* ---------- ظرف الفيونكة (envelopeStyle: 7) ---------- */
function buildBowEnvelope() {
  build3DEnvelope();
  const button = $('envelopeBtn');
  button.classList.add('bowed');
  const heart = 'M0 7C-6 3-10-1-10-5C-10-9-7-11-5-11C-2-11-1-9 0-7C1-9 2-11 5-11C7-11 10-9 10-5C10-1 6 3 0 7Z';
  const curl = 'M0 0C9-10 22-4 17 5C13 11 5 7 9 1';
  const flower = [0, 60, 120, 180, 240, 300].map(a => '<ellipse cx="0" cy="-7" rx="3.6" ry="6" transform="rotate(' + a + ')"/>').join('') + '<circle r="3.2"/>';
  const at = (x, y, s, r, inner) => '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + s + ')">' + inner + '</g>';
  const path = d => '<path d="' + d + '"/>';
  // نص النقش اليمين، والشمال مراية منه
  const side = at(283, 24, .8, 0, flower) + at(268, 45, .8, 25, path(heart)) + at(249, 62, .95, 0, flower) +
    at(229, 79, .85, 35, path(heart)) + at(206, 90, .75, 0, flower) + at(262, 18, .8, 150, path(curl)) +
    at(276, 62, .7, 60, path(curl)) + at(232, 54, .7, 200, path(curl)) + at(211, 70, .65, 180, path(heart)) +
    at(186, 101, .65, 40, path(heart)) + at(232, 16, .6, 0, flower) + at(166, 24, .7, -10, path(curl));
  const middle = at(150, 36, 1.5, 0, path(heart)) + at(150, 36, .7, 0, path(heart)) + at(125, 34, .75, 0, flower) +
    at(175, 34, .75, 0, flower) + at(150, 13, .7, 180, path(heart));
  const art = side + '<g transform="translate(300 0) scale(-1 1)">' + side + '</g>' + middle;
  const shape = 'M0 0H300V34C300 58 262 82 224 104C198 119 180 130 150 130C120 130 102 119 76 104C38 82 0 58 0 34Z';
  const svg = (body) => '<svg viewBox="0 0 300 134" preserveAspectRatio="none">' + body + '</svg>';
  const flap = button.querySelector('.e3d-flap');
  flap.querySelector('.e3d-flap-out').innerHTML = svg(
    '<defs><linearGradient id="fl7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c2750"/><stop offset=".55" stop-color="#7c1438"/><stop offset="1" stop-color="#620b2a"/></linearGradient></defs>' +
    '<path d="' + shape + '" fill="url(#fl7)"/>' +
    '<g fill="none" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">' +
    '<g stroke="#35040f" transform="translate(1 1.6)">' + art + '</g>' +
    '<g stroke="#ffc2d1" transform="translate(-.6 -.9)">' + art + '</g>' +
    '<g stroke="#b94a6e">' + art + '</g></g>');
  flap.querySelector('.e3d-flap-in').innerHTML = svg('<path d="' + shape + '" fill="#4a0820"/>');

  const seal = button.querySelector('.e3d-seal');
  const bow = document.createElement('div');
  bow.className = 'e3d-bow';
  const tailL = 'M96 52C86 70 70 98 56 124L72 117L80 133C90 106 102 80 110 58Z';
  const tailR = 'M106 52C118 76 130 108 136 144L146 127L162 131C148 104 132 74 116 52Z';
  const loopL = 'M96 44C74 20 34 4 18 14C6 24 8 60 22 68C40 76 76 62 96 52Z';
  const loopR = 'M108 44C130 20 170 4 186 14C198 24 196 60 182 68C164 76 128 62 108 52Z';
  const piece = (d, cls) => '<path class="' + (cls || '') + '" d="' + d + '" fill="url(#sat)"/>';
  bow.innerHTML = '<svg viewBox="0 0 204 150">' +
    '<defs><linearGradient id="sat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9627f"/><stop offset=".3" stop-color="#f3a9bb"/><stop offset=".45" stop-color="#ffe0e7"/><stop offset=".65" stop-color="#e8899f"/><stop offset="1" stop-color="#b04c69"/></linearGradient></defs>' +
    '<g class="bow-tails">' + piece(tailL) + piece(tailR) + '</g>' +
    '<g class="bow-loops">' + piece(loopL) + piece(loopR) +
    '<path d="M92 46C70 34 44 28 30 34C44 44 70 50 92 50ZM112 46C134 34 160 28 174 34C160 44 134 50 112 50Z" fill="#8e2f4d" opacity=".75"/>' +
    '<rect x="89" y="36" width="26" height="25" rx="9" fill="url(#sat)" stroke="#8e2f4d"/></g></svg>';
  seal.replaceWith(bow);
}

/* ---------- سؤال آخر الموقع ---------- */
function setupQuestion() {
  const q = CONFIG.finalQuestion;
  const box = document.createElement('div');
  box.className = 'free-section ask';
  $('secretContent').closest('.free-section').before(box);
  make(box, 'div', 'ask-title', q.question);
  const area = make(box, 'div', 'ask-area');
  const yes = make(area, 'button', 'ask-yes', q.yes);
  const no = make(area, 'button', 'ask-no', q.no);
  yes.type = no.type = 'button';
  let tries = 0;
  // زرار "لأ" بيهرب
  const run = e => {
    e.preventDefault();
    const maxX = area.clientWidth - no.offsetWidth, maxY = area.clientHeight - no.offsetHeight;
    let x, y, n = 0;
    do {
      x = Math.random() * maxX;
      y = Math.random() * maxY;
      n++;
    } while (n < 60 && (
      (Math.abs(x + no.offsetWidth / 2 - area.clientWidth / 2) < 110 && y < 90) ||   // بعيد عن زرار أيوه
      Math.hypot(x - no.offsetLeft, y - no.offsetTop) < 100                           // ويبعد عن مكانه
    ));
    no.style.left = x + 'px';
    no.style.top = y + 'px';
    no.style.transform = 'none';
    no.textContent = q.runTexts[tries % q.runTexts.length];
    tries++;
    yes.style.transform = 'translateX(-50%) scale(' + Math.min(1 + tries * .12, 1.7) + ')';
  };
  no.addEventListener('pointerdown', run);
  no.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') run(e); });
  no.addEventListener('click', e => { if (e.detail === 0) run(e); });   // للكيبورد بس
  no.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
  yes.addEventListener('click', () => {
    area.remove();
    make(box, 'div', 'ask-answer', q.answer);
    launchConfetti();
    const rain = make(document.body, 'div', 'heart-rain');
    for (let i = 0; i < 60; i++) {
      const s = make(rain, 'span', '', ['❤️', '💕', '💗', '💖'][i % 4]);
      s.style.left = Math.random() * 100 + '%';
      s.style.fontSize = 14 + Math.random() * 26 + 'px';
      s.style.animationDelay = Math.random() * 2 + 's';
    }
    setTimeout(() => rain.remove(), 6000);
  });
}

document.addEventListener('DOMContentLoaded', () => { setupQuestion(); });

/* ---------- ظرف كريمي بشريطة نبيتي (envelopeStyle: 8) ---------- */
function buildRibbonEnvelope() {
  build3DEnvelope();
  const button = $('envelopeBtn');
  button.classList.add('ribboned');
  const body = button.querySelector('.e3d-body');
  ['h', 'v'].forEach(d => make(body, 'div', 'e3d-ribbon e3d-ribbon-' + d));

  const seal = button.querySelector('.e3d-seal');
  const bow = document.createElement('div');
  bow.className = 'e3d-bow';
  const shapes = {
    tailL: 'M98 62C78 84 56 116 40 142L60 134L70 154C82 124 100 96 116 72Z',
    tailR: 'M118 62C138 84 160 116 180 143L160 135L150 155C136 124 116 96 102 72Z',
    loopL: 'M100 54C82 34 52 8 34 10C22 16 10 42 10 52C16 68 52 76 100 66Z',
    loopR: 'M116 54C134 34 164 8 182 10C194 16 206 42 206 52C200 68 164 76 116 66Z',
    knot: 'M96 48C104 45 112 45 120 48C118 56 118 66 121 74C112 78 104 78 95 74C98 66 98 56 96 48Z'
  };
  // كل حتة: ساتان + خياطة خفيفة جوه الحرف
  const piece = d => '<path d="' + d + '" fill="url(#wine)"/><path d="' + d + '" fill="none" stroke="#c4546c" stroke-width=".8" stroke-dasharray="2.5 2" opacity=".65" ' +
    'style="transform-box:fill-box;transform-origin:center;transform:scale(.9)"/>';
  bow.innerHTML = '<svg viewBox="0 0 216 160">' +
    '<defs><linearGradient id="wine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a0614"/><stop offset=".35" stop-color="#8c1733"/><stop offset=".5" stop-color="#b0304d"/><stop offset=".68" stop-color="#76102a"/><stop offset="1" stop-color="#42040f"/></linearGradient></defs>' +
    piece(shapes.tailL) + piece(shapes.tailR) + piece(shapes.loopL) + piece(shapes.loopR) +
    '<path d="M96 57C76 40 50 31 34 37C40 50 66 59 96 63ZM120 57C140 40 166 31 182 37C176 50 150 59 120 63Z" fill="#35030c"/>' +
    piece(shapes.knot) + '</svg>';
  seal.replaceWith(bow);
}

/* ---------- ظرف معمول بالإيد (envelopeStyle: 9) ---------- */
function buildHandEnvelope() {
  build3DEnvelope();
  const button = $('envelopeBtn');
  button.classList.add('handmade');
  button.querySelector('.e3d-seal').remove();
  const c = CONFIG.handEnvelope;
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const heart = (x, y, s, fill) => '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 7C-6 3-10-1-10-5C-10-9-7-11-5-11C-2-11-1-9 0-7C1-9 2-11 5-11C7-11 10-9 10-5C10-1 6 3 0 7Z" ' +
    (fill ? 'fill="#ffd3dd"' : 'fill="none" stroke="#fbf6ea" stroke-width="2"') + '/>';
  const text = (x, y, size, font, t, extra) => '<text x="' + x + '" y="' + y + '" font-size="' + size + '" text-anchor="middle" fill="#fbf6ea" style="font-family:' + font + '" ' + (extra || '') + '>' + esc(t) + '</text>';
  const ar = "'Aref Ruqaa',serif", latin = "'Great Vibes',cursive";
  const svg = (h, body) => '<svg viewBox="0 0 300 ' + h + '" preserveAspectRatio="none">' + body + '</svg>';
  const pen = 'fill="none" stroke="#fbf6ea" stroke-linecap="round"';

  // ----- وش الظرف: إطار وطابع وتاريخ وكلام -----
  const scallop = 'M10 192' + 'q7 -7 14 0'.repeat(20);
  const sides = 'M8 14' + 'q7 8 0 16'.repeat(11);
  const art = document.createElement('div');
  art.className = 'e3d-art';
  art.innerHTML = svg(200,
    '<path d="' + scallop + '" ' + pen + ' stroke-width="1.4"/>' +
    '<path d="' + sides + '" ' + pen + ' stroke-width="1.4"/>' +
    '<path transform="translate(300 0) scale(-1 1)" d="' + sides + '" ' + pen + ' stroke-width="1.4"/>' +
    // طابع البريد
    '<g transform="translate(22 104) rotate(-3)">' +
    '<rect width="60" height="76" fill="#fbf1e2"/>' +
    '<path d="M0 0H60V76H0Z" fill="none" stroke="#6d1233" stroke-width="4" stroke-dasharray="0 7.6" stroke-linecap="round"/>' +
    '<image href="' + esc(c.photo) + '" x="6" y="6" width="48" height="64" preserveAspectRatio="xMidYMid slice"/></g>' +
    text(150, 176, 19, latin + ';font-weight:700', c.date, 'direction="ltr"') +
    c.sideQuote.map((line, i) => text(245, 112 + i * 19, 14, ar, line, 'direction="rtl"')).join('') +
    heart(103, 150, .5, true) + heart(200, 150, .45) + heart(276, 186, .55));
  button.querySelector('.e3d-pocket').appendChild(art);

  // ----- الغطا -----
  const shape = 'M0 0H300L166 126Q150 140 134 126Z';
  const petals = (x, y, s, color) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + color + '">' +
    [0, 72, 144, 216, 288].map(r => '<ellipse cy="-6" rx="4.6" ry="6" transform="rotate(' + r + ')"/>').join('') + '<circle r="3.4" fill="#e8b04a"/></g>';
  const bouquet = 'M-2 4L-14 -18M0 4V-24M2 4L15 -16';
  const vase = 'M-11 2H11L15 16Q14 27 0 27Q-14 27 -15 16Z';
  const flap = button.querySelector('.e3d-flap');
  flap.querySelector('.e3d-flap-out').innerHTML = svg(134,
    '<path d="' + shape + '" fill="#86163c"/>' +
    '<path d="M10 4H290L163 123Q150 133 137 123Z" ' + pen + ' stroke-width="1.6" stroke-dasharray="6 4 .1 4"/>' +
    // شريط الورق المقطوع
    '<g transform="translate(150 22) rotate(-3)">' +
    '<path d="M-62 -13l8 2 9-3 11 3 12-3 14 3 13-3 15 3 12-2 16 1 13-1 -2 9 3 8 -3 9 -13-2 -15 3 -14-3 -16 3 -13-3 -15 3 -12-3 -16 2 -13-1 2-8 -3-8Z" fill="#2a0410"/>' +
    '<rect x="-46" y="-8" width="100" height="17" fill="#e9cfa9"/>' +
    '<text x="6" y="5" font-size="11" text-anchor="middle" direction="rtl" fill="#3d0a1f" style="font-family:' + ar + '">' + esc(c.topQuote) + '</text>' +
    petals(-50, -2, .75, '#fbf6ea') + petals(-42, 6, .55, '#fbf6ea') + '</g>' +
    // ستيكر الورد
    '<g transform="translate(111 68) rotate(-6) scale(.9)">' +
    '<path d="' + bouquet + '" stroke="#fbf6ea" stroke-width="7" stroke-linecap="round"/><path d="' + vase + '" fill="#fbf6ea" stroke="#fbf6ea" stroke-width="6" stroke-linejoin="round"/>' +
    petals(-15, -19, 1.45, '#fbf6ea') + petals(1, -27, 1.55, '#fbf6ea') + petals(16, -17, 1.4, '#fbf6ea') +
    '<path d="' + bouquet + '" stroke="#5f7d46" stroke-width="2.2"/>' +
    petals(-15, -19, 1.1, '#e8899f') + petals(1, -27, 1.2, '#ffc2d1') + petals(16, -17, 1.05, '#d6486b') +
    '<path d="' + vase + '" fill="#d9a441"/></g>' +
    text(185, 82, 34, ar, c.name, 'direction="rtl"') +
    text(52, 24, 19, latin, c.latin) + heart(88, 18, .45, true) + heart(243, 16, .45, true) + heart(150, 114, .6));
  flap.querySelector('.e3d-flap-in').innerHTML = svg(134, '<path d="' + shape + '" fill="#4a0820"/>');
}

/* ---------- حواف الورقة المقطوعة ---------- */
function tearPaper(paper) {
  const bg = make(paper, 'div', 'paper-bg');
  paper.prepend(bg);
  const rand = i => { const v = Math.sin(i * 91.7 + paper.id.length) * 43758.5453; return v - Math.floor(v); };
  const points = [];
  const n = 28;
  const px = i => (rand(i) * 6).toFixed(1) + 'px';
  for (let i = 0; i < n; i++) points.push((i / n * 100) + '% ' + px(i));
  for (let i = 0; i < n; i++) points.push('calc(100% - ' + px(i + 40) + ') ' + (i / n * 100) + '%');
  for (let i = 0; i < n; i++) points.push((100 - i / n * 100) + '% calc(100% - ' + px(i + 80) + ')');
  for (let i = 0; i < n; i++) points.push(px(i + 120) + ' ' + (100 - i / n * 100) + '%');
  bg.style.clipPath = 'polygon(' + points.join(',') + ')';
  // ختم البوستة
  paper.insertAdjacentHTML('beforeend', '<svg class="postmark" viewBox="0 0 120 70" aria-hidden="true"><g fill="none" stroke="#7c1438" stroke-width="1.6">' +
    '<circle cx="35" cy="35" r="29"/><circle cx="35" cy="35" r="22" stroke-dasharray="3 3"/>' +
    '<path d="M60 20q8-6 16 0t16 0t16 0M64 32q8-6 16 0t16 0t16 0M64 44q8-6 16 0t16 0t16 0M60 56q8-6 16 0t16 0t16 0"/></g>' +
    '<path transform="translate(35 36) scale(1.3)" d="M0 7C-6 3-10-1-10-5C-10-9-7-11-5-11C-2-11-1-9 0-7C1-9 2-11 5-11C7-11 10-9 10-5C10-1 6 3 0 7Z" fill="#7c1438"/></svg>');
}


/* ---------- الهدية والشات ---------- */
function setupChat() {
  const gift = $('giftBtn'), overlay = $('chatOverlay');
  $('giftLabel').textContent = CONFIG.giftLabel;
  $('chatName').textContent = CONFIG.myName;
  $('chatAvatar').textContent = CONFIG.myName[0];
  gift.addEventListener('click', () => {
    if (gift.classList.contains('open')) return;
    gift.classList.add('open');
    setTimeout(() => {
      overlay.hidden = false;
      overlay.querySelector('.chat-body').scrollTop = 0;
      document.body.style.overflow = 'hidden';
    }, 650);
  });
  $('chatClose').addEventListener('click', () => {
    stopAllVoiceNotes();
    overlay.hidden = true;
    gift.classList.remove('open');
    document.body.style.overflow = '';
  });
}
document.addEventListener('DOMContentLoaded', setupChat);

/* ---------- الثيمات ---------- */
// ألوان الرسومات (SVG) بتتحول هنا، وباقي الموقع من --hue و --sat في style.css
function themeSvg(theme) {
  document.querySelectorAll('svg [fill], svg [stroke], svg [stop-color]').forEach(el => {
    ['fill', 'stroke', 'stop-color'].forEach(attr => {
      const key = 'data-o-' + attr;
      const original = el.getAttribute(key) || el.getAttribute(attr);
      if (!original || !/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(original)) return;
      let x = original.slice(1);
      if (x.length === 3) x = x.replace(/./g, '$&$&');
      const [r, g, b] = [0, 2, 4].map(i => parseInt(x.substr(i, 2), 16) / 255);
      const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
      if (!d || l > .985) return;
      const s = d / (1 - Math.abs(2 * l - 1));
      const h = 60 * (max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4);
      if (s < .2 || !(h >= 295 || h <= 18)) return;
      const offset = ((h - 340 + 540) % 360) - 180;
      el.setAttribute(key, original);
      el.setAttribute(attr, 'hsl(' + ((theme.hue + offset + 360) % 360) + ',' + Math.min(100, s * 100 * theme.sat) + '%,' + l * 100 + '%)');
    });
  });
}

function setupThemes() {
  const themes = CONFIG.themes;
  let index = 0;
  try { index = Number(localStorage.getItem('theme')) || 0; } catch (e) { /* مش مشكلة */ }
  if (!themes[index]) index = 0;
  const button = make(document.body, 'button', 'theme-btn', '🎨');
  button.type = 'button';
  button.setAttribute('aria-label', 'غيّري اللون');
  let toast = null;
  const apply = () => {
    const t = themes[index], root = document.documentElement;
    root.style.setProperty('--hue', t.hue);
    root.style.setProperty('--sat', t.sat);
    themeSvg(t);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = 'hsl(' + t.hue + ',' + Math.min(100, 72 * t.sat) + '%,14%)';
  };
  button.addEventListener('click', () => {
    index = (index + 1) % themes.length;
    try { localStorage.setItem('theme', index); } catch (e) { /* مش مشكلة */ }
    apply();
    if (toast) toast.remove();
    toast = make(document.body, 'div', 'theme-toast', themes[index].name);
  });
  apply();
}
document.addEventListener('DOMContentLoaded', setupThemes);

/* ---------- عيد الميلاد ---------- */
// للتجربة: افتح الموقع وحط في آخر اللينك ?bday
function setupBirthday() {
  const b = CONFIG.birthday;
  if (!b) return;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let next = new Date(now.getFullYear(), b.month - 1, b.day);
  if (next < today) next = new Date(now.getFullYear() + 1, b.month - 1, b.day);
  let days = Math.round((next - today) / 86400000);
  if (new URLSearchParams(location.search).has('bday')) days = 0;
  if (days > b.showBefore) return;
  const age = next.getFullYear() - b.birthYear;

  // شريط صغير تحت العنوان
  const strip = document.createElement('button');
  strip.type = 'button';
  strip.className = 'bday-strip';
  const wait = days === 1 ? 'فاضل يوم واحد' : days === 2 ? 'فاضل يومين' : days <= 10 ? 'فاضل ' + days + ' أيام' : 'فاضل ' + days + ' يوم';
  strip.textContent = days ? '🎂 ' + wait + ' ' + b.countdownText : '🎂 ' + b.todayText;
  document.querySelector('.story-header').after(strip);
  if (days) { strip.disabled = true; return; }

  const open = () => {
    const box = make(document.body, 'div', 'bday');
    for (let i = 0; i < 9; i++) {
      const balloon = make(box, 'i', 'balloon');
      balloon.style.left = (i * 11 + 2) + '%';
      balloon.style.animationDelay = (i * 7 % 9) * .6 + 's';
      balloon.style.setProperty('--turn', (i % 4) * 25 - 30 + 'deg');
    }
    const card = make(box, 'div', 'bday-card');
    make(card, 'div', 'bday-title', b.title);
    make(card, 'div', 'bday-age', age + ' 🎉');
    const cake = make(card, 'div', 'cake');
    const candles = make(cake, 'div', 'candles');
    ['top', 'middle', 'bottom', 'plate'].forEach(n => make(cake, 'div', 'cake-' + n));
    const hint = make(card, 'div', 'bday-hint', b.hint);
    let left = 5;
    const done = () => {
      hint.remove();
      box.classList.add('lit');
      make(card, 'div', 'bday-message', b.message);
      const go = make(card, 'button', 'btn bday-go', b.button);
      go.type = 'button';
      go.addEventListener('click', () => box.remove());
      launchConfetti();
      const rain = make(document.body, 'div', 'heart-rain');
      for (let i = 0; i < 50; i++) {
        const heart = make(rain, 'span', '', ['❤️', '💕', '🎈', '💖'][i % 4]);
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = 14 + Math.random() * 24 + 'px';
        heart.style.animationDelay = Math.random() * 2 + 's';
      }
      setTimeout(() => rain.remove(), 6000);
      setTimeout(() => go.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 300);
    };
    for (let i = 0; i < 5; i++) {
      const candle = make(candles, 'button', 'candle');
      candle.type = 'button';
      candle.setAttribute('aria-label', 'طفي الشمعة');
      make(candle, 'i', 'flame');
      candle.addEventListener('click', () => {
        if (candle.classList.contains('out')) return;
        candle.classList.add('out');
        tryPlayMusic();   // الأغنية تبدأ مع أول شمعة
        if (--left === 0) setTimeout(done, 600);
      });
    }
  };
  strip.addEventListener('click', open);
  open();
}
document.addEventListener('DOMContentLoaded', setupBirthday);
