document.documentElement.classList.add('js');

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- content ---------- */
const photos = [
  ['55b6ed', 'Grass Ring', 2000, 1074],
  ['62c7e5', 'Indoor Arena', 1169, 1169],
  ['792cc6', 'Barn Aisle', 640, 640],
  ['6b0a41', 'Sand Arena', 2000, 1500],
  ['ca90cf', 'Grass Paddocks', 800, 533],
  ['d1b109', 'Fall at Creekside', 2000, 1500],
  ['52c6bc', 'Field Turnout', 2000, 1500],
  ['4b496e', 'Hay Shed', 1440, 1082],
];

const trainers = [
  {
    name: 'Samara Heinrichs Prak', biz: 'Praktical Equestrian Ltd.', disc: 'Show Jumping',
    img: '71dbee', pos: '66% 40%', phone: '403-465-1255',
    bio: [
      "Samara has been at Creekside for nine years, since moving her business, Praktical Equestrian, here in 2016. She grew up in Manitoba and rode in many disciplines before show jumping took over. She's never looked back.",
      'She trains and competes show jumpers up to Grand Prix level and develops young horses from the ground up. She represented Canada at NAYRC in 2010 and hopes to represent Canada internationally again. As an Equine Canada licensed coach, she helps her students reach their goals at every level of the sport.',
    ],
  },
  {
    name: 'Jennifer Kirschman', biz: 'Kirschman Farm', disc: 'Dressage',
    img: '6a99f9', pos: '50% 40%', phone: '403-922-8799',
    quote: 'Dressage gives us the gift of connection, and a good connection with your horse on so many levels is something worth teaching.',
    bio: [
      "Jennifer has been Creekside's resident dressage trainer since 2017. She grew up on a large warmblood breeding operation, then lived and trained across Europe as a young dressage rider with many top coaches, including Lady Sylvia Loch.",
      "She trains and shows dressage horses to Intermediaire level, putting happy, healthy, confident horses first. She believes that staying aware during training supports the horse's mental state and leads to long careers.",
    ],
  },
  {
    name: 'Paige Dinnie', biz: 'DPC Sport Horses', disc: 'Eventing',
    img: 'e390e2', pos: '45% 50%', phone: '403-615-2740',
    bio: [
      'Paige was born and raised in Alberta and started riding very young on the family farm, moving cattle and exploring the trails of Kananaskis. A long-time team-sport athlete, she found three-day eventing as a Young Rider and loved that it combines several disciplines.',
      'With more than 20 years in the industry, she has brought multiple horses and riders to FEI level. Dog Pound Creek (DPC) Sport Horses develops internationally competitive horses and riders, and the team trains and competes across Canada and the US year-round, with winter options in Florida and California. Paige offers coaching, training, competitive riding and sales.',
    ],
  },
];
const tel = p => `tel:+1${p.replace(/-/g, '')}`;

/* ---------- render ---------- */
$('#aisleTrack').innerHTML = photos.map(([id, cap, w, h], i) => `
  <button class="pic" data-i="${i}" aria-label="Open photo: ${cap}">
    <div class="pic-img"><img src="${import.meta.env.BASE_URL}img/${id}.jpg" alt="${cap} at Creekside Farm" width="${w}" height="${h}" decoding="async" /></div>
    <div class="pic-plate"><i>No. ${String(i + 1).padStart(2, '0')}</i><span>${cap}</span></div>
  </button>`).join('');

$('#stallRow').innerHTML = trainers.map((t, i) => `
  <article class="stall" id="stall-${i}">
    <button class="stall-box" aria-expanded="false" aria-controls="stallPanel" aria-label="Open stall: ${t.name}, ${t.disc}">
      <img src="${import.meta.env.BASE_URL}img/${t.img}.jpg" width="1200" height="1200" alt="${t.name} riding" style="object-position:${t.pos}" decoding="async" />
      <span class="stall-door" aria-hidden="true">
        <span class="grille"></span>
        <span class="lower"><span class="plate"><b>${t.name.split(' ')[0]}</b><small>${t.disc}</small></span></span>
        <span class="latch"></span>
      </span>
      <span class="stall-hint">Open the stall</span>
    </button>
  </article>`).join('');

$('#stallRow').insertAdjacentHTML('beforeend', '<div class="stall-panel" id="stallPanel" role="region" aria-live="polite"><div><div class="inner"></div></div></div>');
const bioHTML = t => `
  <button class="stall-close" type="button">Close &times;</button>
  <div>
    <p class="biz">${t.biz} &middot; ${t.disc}</p>
    <h3>${t.name}</h3>
    ${t.quote ? `<blockquote>&ldquo;${t.quote}&rdquo;</blockquote>` : ''}
    <a class="btn phone" href="${tel(t.phone)}">Call ${t.phone}</a>
  </div>
  <div class="bio-text">${t.bio.map(p => `<p>${p}</p>`).join('')}</div>`;

$('#post').insertAdjacentHTML('beforeend', trainers.map((t, i) => `
  <a class="sign-board ${i % 2 ? 'left' : ''}" style="--r:${[-2.5, 2, -1.5][i]}deg" href="${tel(t.phone)}">
    <small>${t.disc}</small><b>${t.name}</b><span>${t.phone}</span>
  </a>`).join(''));

$('#year').textContent = new Date().getFullYear();

/* ---------- header + menu ---------- */
const top = $('#top'), menuBtn = $('#menuBtn');
menuBtn.addEventListener('click', () => {
  const open = top.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? 'Close' : 'Menu';
});
$('#menu').addEventListener('click', e => {
  if (e.target.closest('a')) { top.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); menuBtn.textContent = 'Menu'; }
});

/* ---------- barn doors geometry ---------- */
const doorsSec = $('#doors'), doorsStick = $('.doors-stick');
function sizeDoors() {
  $$('.door').forEach(d => {
    const r = d.getBoundingClientRect();
    const f = parseFloat(getComputedStyle(d, '::before').borderTopWidth) || 24;
    const w = r.width - 2 * f, h = r.height - 2 * f;
    d.style.setProperty('--ang', `${Math.atan2(h, w) * 180 / Math.PI}deg`);
    d.style.setProperty('--len', `${Math.hypot(w, h) + 40}px`);
    d.style.setProperty('--dw', `${r.width}px`);
    d.style.setProperty('--plank', `${Math.max(70, r.width / Math.round(r.width / 120))}px`);
  });
}
/* ---------- eased scrolling for in-page links ---------- */
let glide = null;
const ease = t => t < .5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2; // easeInOutQuart
function glideTo(target) {
  const from = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  const to = clamp(target, 0, max), dist = to - from;
  if (reduce || Math.abs(dist) < 2) { scrollTo(0, to); return; }
  const dur = clamp(500 + Math.sqrt(Math.abs(dist)) * 14, 700, 1900);
  const t0 = performance.now();
  cancelAnimationFrame(glide);
  const stop = () => { cancelAnimationFrame(glide); removeEventListener('wheel', stop); removeEventListener('touchstart', stop); };
  addEventListener('wheel', stop, { passive: true }); addEventListener('touchstart', stop, { passive: true });
  const step = t => {
    const k = clamp((t - t0) / dur, 0, 1);
    scrollTo(0, from + dist * ease(k));
    if (k < 1) glide = requestAnimationFrame(step); else stop();
  };
  glide = requestAnimationFrame(step);
}
const sectionTop = el => el.id === 'doors' ? 0 : el.getBoundingClientRect().top + scrollY - (top.offsetHeight - 4);
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  const el = document.querySelector(a.getAttribute('href')); if (!el) return;
  e.preventDefault();
  glideTo(sectionTop(el));
  history.replaceState(null, '', a.getAttribute('href'));
});
$('#openHint').addEventListener('click', () => glideTo(doorsSec.offsetTop + doorsSec.offsetHeight - innerHeight));

/* ---------- active menu item ---------- */
const navLinks = $$('#menu a');
const navIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
navLinks.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) navIO.observe(s); });
new IntersectionObserver(([e]) => { if (e.isIntersecting) navLinks.forEach(a => a.classList.remove('active')); }, { rootMargin: '-45% 0px -50% 0px' }).observe(doorsSec);

/* ---------- aisle (pinned horizontal) ---------- */
const aisle = $('#aisle'), track = $('#aisleTrack'), ropeFill = $('#ropeFill'), aisleNum = $('#aisleNum');
const pinAisle = () => innerWidth > 820;
const aisleImgs = [];
function sizeAisle() {
  if (!pinAisle()) { aisle.style.height = ''; return; }
  const dist = track.scrollWidth - innerWidth;
  aisle.style.height = `${innerHeight + Math.max(0, dist)}px`;
}

aisleImgs.push(...$$('.pic img'));

/* ---------- scroll loop ---------- */
let ticking = false;
function onScroll() {
  ticking = false;
  const y = scrollY;
  // doors
  const dRange = doorsSec.offsetHeight - innerHeight;
  const raw = clamp((y - doorsSec.offsetTop) / (dRange * .85), 0, 1);
  const l = clamp(raw / .16, 0, 1);                 // latch lifts first
  const p = clamp((raw - .12) / .88, 0, 1);         // then the doors slide
  doorsStick.style.setProperty('--l', (1 - (1 - l) ** 3).toFixed(4));
  doorsStick.style.setProperty('--p', (1 - (1 - p) ** 2).toFixed(4));
  doorsStick.classList.toggle('shut', raw === 0);
  top.classList.toggle('solid', y > doorsSec.offsetTop + dRange - 10);
  // aisle
  if (pinAisle()) {
    const start = aisle.offsetTop, range = aisle.offsetHeight - innerHeight;
    const a = clamp((y - start) / range, 0, 1);
    const dist = track.scrollWidth - innerWidth;
    track.style.transform = `translate3d(${-a * dist}px,0,0)`;
    for (const img of aisleImgs) {
      const r = img.parentElement.getBoundingClientRect();
      const off = (r.left + r.width / 2 - innerWidth / 2) / innerWidth;
      img.style.setProperty('--px', `${(-off * 7).toFixed(2)}%`);
    }
    ropeFill.style.width = `${a * 100}%`;
    aisleNum.textContent = String(Math.min(photos.length, Math.floor(a * photos.length) + 1)).padStart(2, '0');
  }
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
function layout() { sizeDoors(); sizeAisle(); onScroll(); }
addEventListener('resize', layout);
addEventListener('load', layout);
layout();
// images in the aisle change its width as they decode
$$('.pic img').forEach(img => img.complete || img.addEventListener('load', sizeAisle, { once: true }));

/* ---------- burn-in headings + chalk counters ---------- */
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  const el = e.target;
  io.unobserve(el);
  if (el.classList.contains('burn')) { el.classList.add('in'); return; }
  // counters
  $$('[data-count]', el).forEach(n => {
    const to = +n.dataset.count, t0 = performance.now(), dur = reduce ? 0 : 1400;
    const step = t => {
      const k = dur ? clamp((t - t0) / dur, 0, 1) : 1;
      n.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}), { threshold: .25 });
$$('.burn').forEach(el => io.observe(el));
io.observe($('.chalk'));
const fenceIO = new IntersectionObserver(([e]) => { if (e.isIntersecting) { e.target.classList.add('in'); fenceIO.disconnect(); } }, { threshold: .3 });
fenceIO.observe($('#fence'));

/* ---------- stalls ---------- */
const row = $('#stallRow'), panel = $('#stallPanel'), panelInner = $('.inner', panel);
function setStall(idx) {
  $$('.stall', row).forEach((st, i) => {
    const on = i === idx;
    st.classList.toggle('open', on);
    const box = $('.stall-box', st);
    box.setAttribute('aria-expanded', on);
    box.setAttribute('aria-label', `${on ? 'Close' : 'Open'} stall: ${trainers[i].name}, ${trainers[i].disc}`);
  });
  if (idx < 0) { panel.classList.remove('show'); return; }
  const stall = $$('.stall', row)[idx];
  const stacked = innerWidth <= 960;
  if (stacked) stall.after(panel); else row.append(panel);
  panel.style.setProperty('--arrow', stacked ? '50%' : `calc(${(idx + .5) / 3 * 100}% - 12px)`);
  const fill = () => { panelInner.innerHTML = bioHTML(trainers[idx]); panelInner.classList.remove('swap'); };
  if (panel.classList.contains('show') && !stacked) { panelInner.classList.add('swap'); setTimeout(fill, 300); }
  else { fill(); panel.classList.add('show'); }
  setTimeout(() => { const r = panel.getBoundingClientRect(); if (r.bottom > innerHeight) glideTo(scrollY + Math.min(r.bottom - innerHeight + 40, r.top - 90)); }, 850);
}
row.addEventListener('click', e => {
  if (e.target.closest('.stall-close')) { setStall(-1); return; }
  const box = e.target.closest('.stall-box'); if (!box) return;
  const st = box.parentElement;
  setStall(st.classList.contains('open') ? -1 : $$('.stall', row).indexOf(st));
});

/* ---------- tilting frame ---------- */
const frame = $('.frame');
if (!reduce && matchMedia('(hover: hover)').matches) {
  frame.addEventListener('pointermove', e => {
    const r = frame.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    frame.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) rotate(-1deg)`;
  });
  frame.addEventListener('pointerleave', () => { frame.style.transform = ''; });
}

/* ---------- swinging feed tag (spring physics) ---------- */
const tag = $('#feedTag'), feed = $('#e3');
let ang = 0, vel = 0, lastX = null, swingOn = false;
function swing(t) {
  const idle = Math.sin(t / 1400) * .6;
  vel += (-(ang - idle) * .012) - vel * .035;
  ang += vel;
  tag.style.transform = `rotate(${ang.toFixed(3)}deg)`;
  if (swingOn) requestAnimationFrame(swing);
}
if (!reduce) {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !swingOn) { swingOn = true; vel = 1.2; requestAnimationFrame(swing); }
    else if (!e.isIntersecting) swingOn = false;
  }).observe(feed);
  feed.addEventListener('pointermove', e => {
    if (lastX !== null) vel += clamp((e.clientX - lastX) * .02, -1.2, 1.2);
    lastX = e.clientX;
  });
  feed.addEventListener('pointerleave', () => { lastX = null; });
  tag.addEventListener('click', () => { vel += 3; });
}

/* ---------- prefill topic from E3 button ---------- */
$$('[data-topic]').forEach(a => a.addEventListener('click', () => { $('#topic').value = a.dataset.topic; }));

/* ---------- lightbox ---------- */
const lb = $('#lightbox'), lbImg = $('img', lb), lbCap = $('figcaption', lb);
let cur = 0, lastFocus = null;
const show = i => {
  cur = (i + photos.length) % photos.length;
  const [id, cap] = photos[cur];
  lbImg.src = `${import.meta.env.BASE_URL}img/${id}.jpg`; lbImg.alt = cap; lbCap.textContent = `No. ${String(cur + 1).padStart(2, '0')}: ${cap}`;
};
track.addEventListener('click', e => {
  const b = e.target.closest('.pic'); if (!b) return;
  lastFocus = b; show(+b.dataset.i); lb.hidden = false; document.body.style.overflow = 'hidden'; $('.lb-close').focus();
});
const close = () => { lb.hidden = true; document.body.style.overflow = ''; lastFocus?.focus(); };
$('.lb-close').onclick = close;
$('.lb-prev').onclick = () => show(cur - 1);
$('.lb-next').onclick = () => show(cur + 1);
lb.addEventListener('click', e => { if (e.target === lb) close(); });
addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') show(cur - 1);
  if (e.key === 'ArrowRight') show(cur + 1);
});

/* ---------- form (not connected yet) ---------- */
$('#contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const TO = ''; // TODO: the farm's email address
  if (TO) {
    location.href = `mailto:${TO}?subject=${encodeURIComponent('Website enquiry: ' + d.topic)}&body=${encodeURIComponent(`${d.message}\n\n${d.name} (${d.email})`)}`;
    $('#formNote').textContent = 'Opening your email app...';
  } else {
    $('#formNote').textContent = 'This form isn\'t connected yet. For now, call a trainer on the signpost.';
  }
});

/* ---------- dust motes in the doorway light ---------- */
const cv = $('#motes'), cx = cv.getContext('2d');
let motes = [], motesOn = false;
function sizeMotes() {
  const dpr = Math.min(2, devicePixelRatio || 1);
  cv.width = cv.clientWidth * dpr; cv.height = cv.clientHeight * dpr;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const n = Math.round(cv.clientWidth * cv.clientHeight / 14000);
  motes = Array.from({ length: n }, () => ({
    x: Math.random() * cv.clientWidth, y: Math.random() * cv.clientHeight,
    r: Math.random() * 1.8 + .4, vx: (Math.random() - .3) * .18, vy: -(Math.random() * .22 + .04),
    a: Math.random() * .6 + .2, t: Math.random() * 6.28,
  }));
}
function drawMotes() {
  if (!motesOn) return;
  const w = cv.clientWidth, h = cv.clientHeight;
  cx.clearRect(0, 0, w, h);
  for (const m of motes) {
    m.t += .01; m.x += m.vx + Math.sin(m.t) * .12; m.y += m.vy;
    if (m.y < -5) { m.y = h + 5; m.x = Math.random() * w; }
    if (m.x > w + 5) m.x = -5; if (m.x < -5) m.x = w + 5;
    // brighter near the centre beam
    const beam = 1 - Math.min(1, Math.abs(m.x - w / 2) / (w * .45));
    cx.globalAlpha = m.a * (.25 + beam * .75) * (.6 + .4 * Math.sin(m.t * 3));
    cx.beginPath(); cx.arc(m.x, m.y, m.r, 0, 6.283); cx.fillStyle = '#ffe2b0'; cx.fill();
  }
  requestAnimationFrame(drawMotes);
}
if (!reduce) {
  sizeMotes(); addEventListener('resize', sizeMotes);
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !motesOn) { motesOn = true; requestAnimationFrame(drawMotes); }
    else if (!e.isIntersecting) motesOn = false;
  }).observe(doorsSec);
}

/* ---------- loader: burn the brand, then lift ---------- */
(() => {
  const loader = $('#loader');
  const finish = () => {
    loader.classList.add('done');
    document.body.classList.remove('loading');
    setTimeout(() => loader.remove(), 1100);
    layout();
  };
  if (reduce) { finish(); return; }
  const imgs = [import.meta.env.BASE_URL + 'tex/door.jpg', import.meta.env.BASE_URL + 'tex/brace.jpg', import.meta.env.BASE_URL + 'tex/grain.jpg', import.meta.env.BASE_URL + 'img/d2eddf.jpg'].map(src => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = src; }));
  const ready = Promise.all([document.fonts?.ready, ...imgs]);
  const minTime = new Promise(r => setTimeout(r, 2300));   // let the brand finish cooling
  const maxTime = new Promise(r => setTimeout(r, 5000));   // never trap a slow connection
  Promise.race([Promise.all([ready, minTime]), maxTime]).then(finish);
})();
