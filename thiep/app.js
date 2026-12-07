'use strict';
/* ===================== CONFIG — sửa mọi dữ liệu tại đây ===================== */
const MAP = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const CONFIG = {
  groom: { short: 'HOÀI NAM', first: 'NGUYỄN', last: 'HOÀI NAM', rank: 'Út Nam',
    bank: { name: 'Vietcombank', no: '0123456789', holder: 'NGUYEN HOAI NAM', qr: 'assets/photos/qr-groom.webp' } },
  bride: { short: 'LỆ HẰNG', first: 'TRẦN ĐOÀN', last: 'LỆ HẰNG', rank: 'Út Nữ',
    bank: { name: 'Vietcombank', no: '9876543210', holder: 'TRAN DOAN LE HANG', qr: 'assets/photos/qr-bride.webp' } },
  ymd: [2027, 1, 1],
  date: '2027-01-01T00:00:00+07:00',
  dateText: '01.01.2027',
  weekday: 'Thứ Sáu',
  lunar: '(Nhằm ngày 24 tháng 11 năm Bính Ngọ)',
  quote: 'Giữa muôn vàn chặng đường, thật hạnh phúc khi tìm thấy nhau và cùng viết tiếp một chương mới.',
  families: {
    gai:  { label: 'Nhà Gái',  title: 'LỄ VU QUY', father: 'TRẦN MINH HÙNG', mother: 'ĐOÀN THỊ NHI',
            addr: 'Thôn Ninh Mã, Xã Đại Lãnh, Tỉnh Khánh Hòa' },
    trai: { label: 'Nhà Trai', title: 'LỄ TÂN HÔN', father: 'NGUYỄN HIỆP', mother: 'PHAN THỊ HIỀN',
            addr: 'Thôn Đông Nam, Xã Đại Lãnh, Tỉnh Khánh Hòa' }
  },
  events: {
    gai: {
      ceremony: { time: '08:00', venue: 'TƯ GIA', addr: 'Thôn Ninh Mã, Xã Đại Lãnh, Tỉnh Khánh Hòa',
                  map: MAP('Thôn Ninh Mã, Xã Đại Lãnh, Khánh Hòa') },
      party: { time: '17:00', venue: 'NHÀ HÀNG TIỆC CƯỚI THIỆN NGA', addr: 'Thôn Ninh Mã, Xã Đại Lãnh, Tỉnh Khánh Hòa',
               map: MAP('Nhà hàng tiệc cưới Thiện Nga, Đại Lãnh, Khánh Hòa') }
    },
    trai: {
      ceremony: { time: '09:00', venue: 'TƯ GIA', addr: 'Thôn Đông Nam, Xã Đại Lãnh, Tỉnh Khánh Hòa',
                  map: MAP('Thôn Đông Nam, Xã Đại Lãnh, Khánh Hòa') },
      party: { time: '11:00', venue: 'NHÀ HÀNG TIỆC CƯỚI CÔNG QUANG', addr: 'Thôn Đông Bắc, Xã Đại Lãnh, Tỉnh Khánh Hòa',
               map: MAP('Nhà hàng tiệc cưới Công Quang, Đại Lãnh, Khánh Hòa') }
    }
  },
  photos: {
    hero: 'assets/photos/hero.webp', bride: 'assets/photos/bride.webp', groom: 'assets/photos/groom.webp',
    album: ['01', '02', '03', '04', '05', '06', '07', '08'].map(n => `assets/photos/album-${n}.webp`)
  },
  music: [
    { src: 'assets/music/01.mp3', title: 'Bài 1' }, { src: 'assets/music/02.mp3', title: 'Bài 2' },
    { src: 'assets/music/03.mp3', title: 'Bài 3' }, { src: 'assets/music/04.mp3', title: 'Bài 4' },
    { src: 'assets/music/05.mp3', title: 'Bài 5' }
  ],
  wishes: [
    { name: 'Gia đình bác Minh', text: 'Chúc hai cháu trăm năm hạnh phúc, sớm đón tin vui!' },
    { name: 'Hội bạn thân ĐH', text: 'Chúc Hoài Nam & Lệ Hằng mãi ngọt ngào như ngày đầu tiên.' },
    { name: 'Chị Ngọc Lan', text: 'Trăm năm tình viên mãn, bạc đầu nghĩa phu thê!' }
  ],
  rsvpUrl: '' // URL Google Apps Script (Web app). Để trống = chỉ lưu tạm trên máy khách.
};
/* ============================================================================ */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const Q = new URLSearchParams(location.search);
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* bỏ qua */ } }
};
const frame = $('#frame'), stage = $('#stage'), intro = $('#intro');
const W = ['trai', 'gai'].includes(Q.get('w')) ? Q.get('w') : null;
const GUEST = (Q.get('to') || '').trim().slice(0, 60);
const E = CONFIG.events, F = CONFIG.families, P = CONFIG.photos;

/* ---------- SVG icon nét mảnh tự vẽ ---------- */
const I = {
  pin: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1"><path d="M8 14.5S3 9.6 3 6.2a5 5 0 0 1 10 0c0 3.4-5 8.3-5 8.3Z"/><circle cx="8" cy="6.2" r="1.7"/></svg>',
  cal: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1"><rect x="2" y="3" width="12" height="11"/><path d="M2 6.5h12M5 1.5v3M11 1.5v3"/></svg>',
  copy: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1"><rect x="5" y="5" width="9" height="9"/><path d="M11 5V2H2v9h3"/></svg>',
  play: '<svg viewBox="0 0 16 16"><path d="M5 3l8 5-8 5z"/></svg>',
  pause: '<svg viewBox="0 0 16 16"><path d="M5 3v10M11 3v10"/></svg>',
  prev: '<svg viewBox="0 0 16 16"><path d="M4 3v10M13 3L6 8l7 5z"/></svg>',
  next: '<svg viewBox="0 0 16 16"><path d="M12 3v10M3 3l7 5-7 5z"/></svg>',
  close: '<svg viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13"/></svg>',
  left: '<svg viewBox="0 0 16 16"><path d="M10 2L4 8l6 6"/></svg>',
  right: '<svg viewBox="0 0 16 16"><path d="M6 2l6 6-6 6"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.7-7.5-10.2a4.3 4.3 0 0 1 7.5-2.8 4.3 4.3 0 0 1 7.5 2.8c0 5.5-7.5 10.2-7.5 10.2Z"/></svg>'
};

/* ---------- ảnh: lazy, WebP, có width/height, thiếu file thì sinh placeholder SVG ---------- */
const enc = s => 'data:image/svg+xml,' + encodeURIComponent(s);
function ph(label, w, h) {
  return enc(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="#E6DAC0"/><path d="M0 ${h}L${w} 0" stroke="#7A5230" stroke-opacity=".14"/><rect x="${w * .07}" y="${h * .07}" width="${w * .86}" height="${h * .86}" fill="none" stroke="#7A5230" stroke-opacity=".3" stroke-dasharray="2 6"/><text x="50%" y="54%" text-anchor="middle" font-family="Georgia,serif" font-size="${Math.min(w, h) * .2}" fill="#7A5230" fill-opacity=".55">${label}</text></svg>`);
}
function qrph(seed) {
  let s = seed, r = '', n = 21;
  const rnd = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const fin = (x, y) => (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let on = rnd() > .52;
    if (fin(x, y)) { const a = x % 14, b = y % 14; on = a === 0 || a === 6 || b === 0 || b === 6 || (a > 1 && a < 5 && b > 1 && b < 5); }
    if (on) r += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
  }
  return enc(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 21" width="210" height="210" shape-rendering="crispEdges" fill="#7A5230">${r}</svg>`);
}
function hydrate(root) {
  $$('img[data-src]', root).forEach(i => {
    const w = +i.getAttribute('width'), h = +i.getAttribute('height'), l = i.dataset.l || '';
    i.loading = 'lazy'; i.decoding = 'async';
    i.onerror = () => { i.onerror = null; i.src = i.dataset.k === 'qr' ? qrph(+l || 7) : ph(l, w, h); };
    i.src = i.dataset.src;
    i.removeAttribute('data-src');
  });
}
const img = (src, label, w, h, alt = '', kind = '') =>
  `<img data-src="${src}" data-l="${label}" data-k="${kind}" width="${w}" height="${h}" alt="${alt}">`;

/* ---------- tách chữ để reveal từng ký tự ---------- */
function split(el, delay = 0) {
  const t = el.textContent;
  el.setAttribute('aria-label', t); el.textContent = '';
  [...t].forEach((c, i) => {
    const m = document.createElement('span'), s = document.createElement('span');
    m.className = 'ch'; m.setAttribute('aria-hidden', 'true');
    s.textContent = c === ' ' ? '\u00a0' : c; s.style.setProperty('--i', i);
    m.append(s); el.append(m);
  });
  el.style.setProperty('--d', delay + 'ms');
}

/* ---------- tờ lịch tháng 01/2027 đánh dấu trái tim ngày cưới (CineLove widget) ---------- */
function buildCalendar() {
  const [Y, M, D] = CONFIG.ymd;
  const firstDow = (new Date(Y, M - 1, 1).getDay() + 6) % 7; // Thứ 2 = 0
  const daysInMonth = new Date(Y, M, 0).getDate();
  const wk = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(w => `<i>${w}</i>`).join('');
  let cells = '';
  for (let k = 0; k < firstDow; k++) cells += '<span></span>';
  for (let d = 1; d <= daysInMonth; d++) {
    const mark = d === D;
    cells += `<span class="${mark ? 'mark' : ''}">${d}${mark ? I.heart : ''}</span>`;
  }
  return `<div class="cal-box a-pop" style="--d:150ms">
    <div class="cal-head"><span class="m">THÁNG ${String(M).padStart(2, '0')}</span><span class="y">${Y}</span></div>
    <div class="cal-grid">${wk}${cells}</div>
  </div>`;
}

/* ---------- dựng DOM từ CONFIG ---------- */
const g = CONFIG.groom, b = CONFIG.bride;
const fam = k => `<div><h3 class="xs">${F[k].label}</h3><p><b>Ông ${F[k].father}</b><b>Bà ${F[k].mother}</b><span class="ad">${F[k].addr}</span></p></div>`;
const row = (k, t, ev) => `<div class="row">
  <span class="xs k">${k}</span><b class="t">${ev.time}</b>
  <p>tại <b>${ev.venue}</b><br>${ev.addr}</p>
  <div class="acts">
    <a class="lnk" href="${ev.map}" target="_blank" rel="noopener">${I.pin}Chỉ đường</a>
    <button class="lnk" type="button" data-ics="${t}" data-k="${k}" data-ev="${ev === E.gai.ceremony ? 'gai.ceremony' : ev === E.gai.party ? 'gai.party' : ev === E.trai.ceremony ? 'trai.ceremony' : 'trai.party'}">${I.cal}Thêm vào lịch</button>
  </div></div>`;
const panel = k => `<article class="ev" data-side="${k}" ${W || k === 'gai' ? '' : 'hidden'}>
  <h3 class="disp">${F[k].label}</h3>
  ${row('Hôn lễ', k, E[k].ceremony)}<div class="dots"></div>${row('Tiệc cưới', k, E[k].party)}</article>`;
const gift = (p, r, seed) => `<div class="gf a-pop" style="--d:${seed * 120}ms">
  <div class="qr">${img(p.bank.qr, seed, 210, 210, 'Mã QR ' + p.short, 'qr')}</div>
  <div><b>${r}</b><div class="no">${p.bank.no}</div><small>${p.bank.name} · ${p.bank.holder}</small>
  <button class="lnk" type="button" data-copy="${p.bank.no}">${I.copy}<span>Sao chép số tài khoản</span></button></div></div>`;
const frames = P.album.map((s, i) => {
  const ar = ['3/4', '1/1', '4/5', '2/3', '4/3', '3/4', '4/5', '1/1'][i % 8];
  const k = [.94, .72, 1, .8, .66, .96, .84, .7][i % 8], rr = [-1.8, 1.2, -.8, 1.9, -1.4, .9, -1.9, 1.3][i % 8];
  const [aw, ah] = ar.split('/').map(Number), H = 480;
  return `<div class="fr" style="--ar:${ar};--k:${k};--rr:${rr}deg" data-i="${i}"><div class="print">${img(s, String(i + 1).padStart(2, '0'), Math.round(H * aw / ah), H, 'Ảnh cưới ' + (i + 1))}</div></div>`;
}).join('');

intro.innerHTML = `<div class="ie">
  <div class="top"><span class="xs">Save the date</span><span class="disp">${g.short}</span><span class="disp">&amp;</span><span class="disp">${b.short}</span><div class="d">01.01.2027</div></div>
  <div class="env" id="env" role="button" tabindex="0" aria-label="Chạm để mở thiệp">
    <div class="body"></div><div class="card"><span>the wedding day</span></div><div class="pk"></div><div class="flap"></div>
    <svg class="lines" viewBox="0 0 300 200" preserveAspectRatio="none"><path d="M0 0L150 116L300 0M0 200L115 100M300 200L185 100"/></svg>
    <div class="seal"></div></div>
  <div class="bot">Trân trọng kính mời: <b id="gname"></b></div></div>`;
$('#gname').textContent = GUEST;

stage.innerHTML = `
<section class="scene s-hero" id="sec-hero" data-s="hero">
  <div class="vdate a-grow" style="--d:200ms"><span>01</span><i></i><span>01</span><i></i><span>27</span></div>
  <div class="print hp a-clip-r" data-px="-26" style="--d:350ms">${img(P.hero, 'HERO', 640, 800, 'Ảnh cưới Hoài Nam và Lệ Hằng')}</div>
  <div class="wd a-fade" style="--d:1500ms">the wedding day</div>
  <h1 class="names"><span class="disp" id="n1">${g.short}</span><span class="amp a-fade" style="--d:1100ms">&amp;</span><span class="disp" id="n2">${b.short}</span></h1>
  <p class="quote it a-fade" style="--d:1600ms">“${CONFIG.quote}”</p>
</section>
<section class="scene s-invite" id="sec-invite" data-s="invite">
  <p class="xs a-wipe">Trân trọng báo tin</p>
  <h2 class="disp a-wipe" style="--d:150ms">${F.gai.title}<br>${F.trai.title}</h2>
  <p class="sl a-wipe" style="--d:300ms">của con chúng tôi</p>
  <div class="dots a-wipe" style="--d:400ms"></div>
  <div class="fam a-wipe" style="--d:500ms">${fam('gai')}<hr>${fam('trai')}</div>
</section>
<section class="scene s-couple" id="sec-couple" data-s="couple">
  <div class="cp cp-b"><div class="print a-clip-l" data-px="18" style="--d:100ms">${img(P.bride, 'CÔ DÂU', 480, 600, 'Cô dâu ' + b.last)}</div>
    <div class="tx a-l" style="--d:350ms"><span class="xs">Cô dâu</span><span class="disp">${b.first}</span><span class="disp">${b.last}</span><span class="it">(${b.rank})</span></div></div>
  <div class="cp cp-g"><div class="print a-clip-r" data-px="-18" style="--d:250ms">${img(P.groom, 'CHÚ RỂ', 480, 600, 'Chú rể ' + g.last)}</div>
    <div class="tx a-r" style="--d:500ms"><span class="xs">Chú rể</span><span class="disp">${g.first}</span><span class="disp">${g.last}</span><span class="it">(${g.rank})</span></div></div>
</section>
<section class="scene s-count" id="sec-count" data-s="count">
  <p class="xs a-track">Save the Date</p>
  ${buildCalendar()}
  <div class="cd a-pop" id="cd" style="--d:300ms"><div><b data-k="d">00</b><span class="xs">Ngày</span></div><div><b data-k="h">00</b><span class="xs">Giờ</span></div><div><b data-k="m">00</b><span class="xs">Phút</span></div><div><b data-k="s">00</b><span class="xs">Giây</span></div></div>
</section>
<section class="scene s-ev" id="sec-ev" data-s="ev">
  <p class="xs a-track">Thời gian &amp; địa điểm</p>
  <p class="dateline a-wipe" style="--d:200ms">${CONFIG.weekday} · ${CONFIG.dateText}<br><span class="it">${CONFIG.lunar}</span></p>
  ${W ? '' : `<div class="tabs a-wipe" role="tablist" style="--d:300ms"><button class="xs" role="tab" aria-selected="true" data-tab="gai">${F.gai.label}</button><button class="xs" role="tab" aria-selected="false" data-tab="trai">${F.trai.label}</button></div>`}
  <div class="a-wipe" style="--d:400ms" id="evs">${W ? panel(W) : panel('gai') + panel('trai')}</div>
  <p class="thanks-line a-fade" style="--d:900ms">Sự hiện diện của Quý Khách là niềm vinh hạnh cho gia đình chúng tôi</p>
</section>
<section class="scene s-album" id="sec-album" data-s="album">
  <div class="hd"><p class="xs a-track">Album hình cưới</p><h2 class="disp a-wipe" style="--d:150ms">Khoảnh khắc</h2></div>
  <div class="collage a-wipe" style="--d:220ms">
    <div class="print c-big" data-i="0">${img(P.album[0], '01', 480, 640, 'Ảnh cưới 1')}</div>
    <div class="c-col">
      <div class="print c-sm" data-i="1">${img(P.album[1], '02', 360, 450, 'Ảnh cưới 2')}</div>
      <div class="print c-sm" data-i="2">${img(P.album[2], '03', 360, 360, 'Ảnh cưới 3')}</div>
    </div>
  </div>
  <div class="sw a-slide" style="--d:350ms"><i class="holes t"></i><div class="strip" id="strip">${frames}</div><i class="holes b"></i></div>
  <div class="hint a-draw" style="--d:500ms"><span class="xs">Kéo ngang · Chạm để phóng to</span><i></i><span class="xs">01 — 08</span></div>
</section>
<section class="scene s-gift" id="sec-gift" data-s="gift">
  <div><p class="xs a-track">Gửi lời chúc phúc</p><h2 class="disp a-wipe" style="--d:150ms">Hộp mừng cưới</h2></div>
  ${gift(g, 'Chú rể', 1)}${gift(b, 'Cô dâu', 2)}
</section>
<section class="scene s-rsvp" id="sec-rsvp" data-s="rsvp">
  <div><p class="xs a-track">Xác nhận tham dự &amp; Sổ lưu bút</p><h2 class="disp a-wipe" style="--d:150ms">Lời hồi đáp</h2></div>
  <form id="rsvp" class="a-wipe" style="--d:300ms;display:flex;flex-direction:column;gap:20px" novalidate>
    <label class="fld"><span>Họ và tên</span><input name="name" required maxlength="60" autocomplete="name"></label>
    <div class="two"><label class="fld"><span>Số người</span><select name="n">${[1, 2, 3, 4, 5, 6].map(n => `<option>${n}</option>`).join('')}</select></label>
      <fieldset class="seg"><legend>Tham dự bên</legend>
        <label><input type="radio" name="side" value="Nhà Trai" ${W === 'trai' ? 'checked' : ''}><span>Nhà Trai</span></label>
        <label><input type="radio" name="side" value="Nhà Gái" ${W === 'gai' ? 'checked' : ''}><span>Nhà Gái</span></label></fieldset></div>
    <label class="fld"><span>Lời chúc gửi cô dâu chú rể</span><textarea name="wish" rows="2" maxlength="300"></textarea></label>
    <button class="btn" type="submit">Gửi xác nhận &amp; Lời chúc</button><p class="msg" role="status"></p>
  </form>
  <div class="wlist a-fade" id="wlist" style="--d:450ms"></div>
</section>
<section class="scene s-end" data-s="end">
  <h2 class="disp a-fade">Xin chân<br>thành cảm ơn</h2>
  <p class="sm it a-fade" style="--d:600ms">Cảm ơn Quý Khách đã dành tình cảm<br>và lời chúc cho ngày vui của chúng tôi.</p>
  <p class="xs ft a-fade" style="--d:1200ms">Hoài Nam &amp; Lệ Hằng, 01.01.2027</p>
</section>`;

/* Thanh nổi dưới đáy & bong bóng lời chúc kiểu CineLove */
const barrage = document.createElement('div');
barrage.className = 'barrage'; barrage.id = 'barrage';
const dock = document.createElement('nav');
dock.className = 'dock'; dock.setAttribute('aria-label', 'Lối tắt');
dock.innerHTML = `<a href="#sec-ev">Sự kiện</a><a href="#sec-album">Album</a><a href="#sec-gift">Mừng cưới</a><a href="#sec-rsvp">Lời chúc</a><button type="button" class="ht" id="heartBtn" aria-label="Thả tim">${I.heart}</button>`;
frame.append(barrage, dock);

split($('#n1'), 400); split($('#n2'), 800);
hydrate(stage);

/* ---------- tab sự kiện ---------- */
$$('[data-tab]').forEach(t => t.addEventListener('click', () => {
  $$('[data-tab]').forEach(x => x.setAttribute('aria-selected', x === t));
  $$('.ev').forEach(p => { p.hidden = p.dataset.side !== t.dataset.tab; });
}));

/* ---------- .ics ---------- */
function ics(side, key, label) {
  const ev = E[side][key], [h, m] = ev.time.split(':').map(Number), [Y, M, D] = CONFIG.ymd;
  const s = new Date(Date.UTC(Y, M - 1, D, h - 7, m)), e = new Date(+s + (key === 'party' ? 3 : 2) * 36e5);
  const f = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const esc = t => t.replace(/[,;]/g, '\\$&');
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Thiep cuoi//VI', 'BEGIN:VEVENT',
    `UID:${f(s)}-${side}-${key}@thiep`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(s)}`, `DTEND:${f(e)}`,
    `SUMMARY:${esc(`${label} — ${g.short} & ${b.short}`)}`, `LOCATION:${esc(ev.venue + ', ' + ev.addr)}`,
    'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar;charset=utf-8' }));
  a.download = `thiep-cuoi-${side}-${key}.ics`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
stage.addEventListener('click', e => {
  const c = e.target.closest('[data-ics]');
  if (c) { const [side, key] = c.dataset.ev.split('.'); ics(side, key, c.dataset.k); return; }
  const cp = e.target.closest('[data-copy]');
  if (cp) {
    const v = cp.dataset.copy, s = $('span', cp), old = s.textContent;
    const done = () => { s.textContent = 'Đã sao chép'; setTimeout(() => (s.textContent = old), 1800); };
    (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(done).catch(() => {
      const t = document.createElement('textarea'); t.value = v; t.style.cssText = 'position:fixed;opacity:0';
      document.body.append(t); t.select(); try { document.execCommand('copy'); done(); } catch { /* bỏ qua */ } t.remove();
    });
  }
});

/* ---------- đếm ngược (số lật) ---------- */
const target = new Date(CONFIG.date).getTime(), cd = {};
$$('#cd b').forEach(n => (cd[n.dataset.k] = n));
function tick() {
  let d = Math.max(0, target - Date.now());
  const v = { d: Math.floor(d / 864e5), h: Math.floor(d % 864e5 / 36e5), m: Math.floor(d % 36e5 / 6e4), s: Math.floor(d % 6e4 / 1e3) };
  for (const k in v) {
    const t = String(v[k]).padStart(2, '0');
    if (cd[k].textContent !== t) { cd[k].textContent = t; if (!RM) { cd[k].classList.remove('flip'); void cd[k].offsetWidth; cd[k].classList.add('flip'); } }
  }
}
tick(); setInterval(tick, 1000);

/* ---------- album: collage + kéo ngang có quán tính + lightbox ---------- */
const strip = $('#strip'), srcs = () => $$('#strip img').map(i => i.currentSrc || i.src);
let drag = null, moved = 0, glide = 0;
strip.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'mouse') return;
  cancelAnimationFrame(glide);
  drag = { x: e.clientX, l: strip.scrollLeft, v: 0, t: performance.now(), lx: e.clientX }; moved = 0;
  strip.setPointerCapture(e.pointerId); strip.classList.add('drag');
});
strip.addEventListener('pointermove', e => {
  if (!drag) return;
  const now = performance.now(), dx = e.clientX - drag.x; moved = Math.max(moved, Math.abs(dx));
  drag.v = (drag.lx - e.clientX) / Math.max(1, now - drag.t); drag.lx = e.clientX; drag.t = now;
  strip.scrollLeft = drag.l - dx;
});
const endDrag = () => {
  if (!drag) return;
  let v = drag.v * 16; drag = null; strip.classList.remove('drag');
  const step = () => { strip.scrollLeft += v; v *= .94; if (Math.abs(v) > .3) glide = requestAnimationFrame(step); };
  step();
};
strip.addEventListener('pointerup', endDrag); strip.addEventListener('pointercancel', endDrag);
strip.addEventListener('click', e => {
  const f = e.target.closest('.fr');
  if (f && moved < 6) openLb(+f.dataset.i);
});
$$('.collage [data-i]').forEach(el => el.addEventListener('click', () => openLb(+el.dataset.i)));

const lbEl = $('#lb');
lbEl.innerHTML = `<button class="x" aria-label="Đóng">${I.close}</button><button class="nv pv" aria-label="Ảnh trước">${I.left}</button><button class="nv nx" aria-label="Ảnh sau">${I.right}</button><img alt=""><p class="n xs"></p>`;
const lbImg = $('img', lbEl), lb = { i: 0, s: 1, x: 0, y: 0, p: new Map(), d0: 0, s0: 1, sx: 0, tap: 0 };
const lbApply = () => { lbImg.style.transform = `translate3d(${lb.x}px,${lb.y}px,0) scale(${lb.s})`; };
function lbShow(i) {
  const a = srcs(); lb.i = (i + a.length) % a.length; lb.s = 1; lb.x = lb.y = 0; lbApply();
  lbImg.src = a[lb.i]; lbImg.alt = 'Ảnh cưới ' + (lb.i + 1);
  $('.n', lbEl).textContent = `${String(lb.i + 1).padStart(2, '0')} / ${String(a.length).padStart(2, '0')}`;
}
function openLb(i) { lbEl.hidden = false; lbShow(i); }
const closeLb = () => { lbEl.hidden = true; };
$('.x', lbEl).onclick = closeLb; $('.pv', lbEl).onclick = () => lbShow(lb.i - 1); $('.nx', lbEl).onclick = () => lbShow(lb.i + 1);
const dist = () => { const [a, c] = [...lb.p.values()]; return Math.hypot(a.x - c.x, a.y - c.y); };
lbEl.addEventListener('pointerdown', e => {
  if (e.target.closest('button')) return;
  lbEl.setPointerCapture(e.pointerId); lb.p.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (lb.p.size === 2) { lb.d0 = dist(); lb.s0 = lb.s; } else lb.sx = e.clientX;
});
lbEl.addEventListener('pointermove', e => {
  const p = lb.p.get(e.pointerId); if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
  if (lb.p.size === 2) lb.s = Math.min(4, Math.max(1, lb.s0 * dist() / lb.d0));
  else if (lb.s > 1) { lb.x += dx; lb.y += dy; }
  lbApply();
});
const lbUp = e => {
  const single = lb.p.size === 1; lb.p.delete(e.pointerId);
  if (!single) return;
  const dx = e.clientX - lb.sx, now = Date.now();
  if (Math.abs(dx) < 8) {
    if (now - lb.tap < 320) { lb.s = lb.s > 1 ? 1 : 2.2; lb.x = lb.y = 0; lbApply(); lb.tap = 0; } else lb.tap = now;
  } else if (lb.s === 1 && Math.abs(dx) > 55) lbShow(lb.i + (dx < 0 ? 1 : -1));
};
lbEl.addEventListener('pointerup', lbUp); lbEl.addEventListener('pointercancel', e => lb.p.delete(e.pointerId));
lbEl.addEventListener('wheel', e => { e.preventDefault(); lb.s = Math.min(4, Math.max(1, lb.s - e.deltaY * .002)); if (lb.s === 1) lb.x = lb.y = 0; lbApply(); }, { passive: false });
addEventListener('keydown', e => {
  if (lbEl.hidden) return;
  if (e.key === 'Escape') closeLb(); else if (e.key === 'ArrowRight') lbShow(lb.i + 1); else if (e.key === 'ArrowLeft') lbShow(lb.i - 1);
});

/* ---------- Sổ lưu bút + Bong bóng lời chúc CineLove + RSVP ---------- */
const wlist = $('#wlist'), wishes = [...(CONFIG.wishes || [])];
try {
  const saved = JSON.parse(store.get('wishes-list') || '[]');
  if (Array.isArray(saved)) wishes.unshift(...saved);
} catch { /* bỏ qua */ }
function renderWishes() {
  wlist.innerHTML = wishes.map(w => `<div class="wi"><b></b><span></span></div>`).join('');
  $$('.wi', wlist).forEach((el, idx) => {
    $('b', el).textContent = wishes[idx].name;
    $('span', el).textContent = wishes[idx].text;
  });
}
renderWishes();

function pushBubble(w) {
  if (RM || !w || !w.text) return;
  const b = document.createElement('div'); b.className = 'bb';
  const n = document.createElement('b'), s = document.createElement('span');
  n.textContent = w.name + ':'; s.textContent = ' ' + w.text;
  b.append(n, s); barrage.append(b);
  while (barrage.children.length > 2) barrage.firstChild.remove();
  setTimeout(() => b.remove(), 5200);
}
let bi = 0;
function startBarrage() {
  if (RM || !wishes.length) return;
  setTimeout(() => pushBubble(wishes[bi++ % wishes.length]), 1200);
  setInterval(() => { if (!document.hidden && wishes.length) pushBubble(wishes[bi++ % wishes.length]); }, 4800);
}

/* Nút thả tim bay */
$('#heartBtn').addEventListener('click', () => {
  if (RM) return;
  const h = document.createElement('div'); h.className = 'fheart';
  h.style.setProperty('--hx', ((Math.random() - .5) * 44).toFixed(0) + 'px');
  h.innerHTML = I.heart; frame.append(h);
  setTimeout(() => h.remove(), 1800);
});

const form = $('#rsvp'), msg = $('.msg', form);
try { const d = JSON.parse(store.get('rsvp-draft') || '{}'); for (const k in d) { const el = form.elements[k]; if (el && !W) { if (el instanceof RadioNodeList) el.value = d[k]; else el.value = d[k]; } } } catch { /* bỏ qua */ }
if (GUEST && !form.elements.name.value) form.elements.name.value = GUEST;
if (store.get('rsvp-sent')) { msg.textContent = 'Bạn đã gửi xác nhận. Cảm ơn bạn!'; }
form.addEventListener('input', () => {
  const d = Object.fromEntries(new FormData(form)); store.set('rsvp-draft', JSON.stringify(d));
});
form.addEventListener('submit', async e => {
  e.preventDefault(); msg.className = 'msg';
  const d = Object.fromEntries(new FormData(form)); d.name = (d.name || '').trim(); d.wish = (d.wish || '').trim();
  if (!d.name) { msg.className = 'msg err'; msg.textContent = 'Vui lòng nhập họ và tên.'; form.elements.name.focus(); return; }
  if (!d.side) { msg.className = 'msg err'; msg.textContent = 'Vui lòng chọn tham dự bên Nhà Trai hay Nhà Gái.'; return; }
  const btn = $('.btn', form); btn.disabled = true; btn.textContent = 'Đang gửi…'; msg.textContent = '';
  try {
    if (CONFIG.rsvpUrl) {
      const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 12000);
      await fetch(CONFIG.rsvpUrl, { method: 'POST', mode: 'no-cors', signal: ctl.signal,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ ...d, guest: GUEST, at: new Date().toISOString() }) });
      clearTimeout(to);
    } else await new Promise(r => setTimeout(r, 500));
    if (d.wish) {
      const item = { name: d.name, text: d.wish };
      wishes.unshift(item); renderWishes(); pushBubble(item);
      try {
        const saved = JSON.parse(store.get('wishes-list') || '[]');
        saved.unshift(item); store.set('wishes-list', JSON.stringify(saved.slice(0, 30)));
      } catch { /* bỏ qua */ }
    }
    store.set('rsvp-sent', '1'); msg.textContent = 'Đã gửi. Xin cảm ơn bạn!';
  } catch { msg.className = 'msg err'; msg.textContent = 'Chưa gửi được. Vui lòng thử lại.'; }
  btn.disabled = false; btn.textContent = 'Gửi xác nhận & Lời chúc';
});

/* ---------- nhạc: playlist, crossfade 1.5s, nhớ bật/tắt; thiếu mp3 → piano tổng hợp WebAudio ---------- */
const player = $('#player'), VOL = .8, FADE = 1500, LOOP = 40;
player.innerHTML = `<svg class="disc" viewBox="0 0 26 26" fill="none" stroke="#7A5230" stroke-width=".8"><circle cx="13" cy="13" r="12"/><circle cx="13" cy="13" r="9" stroke-dasharray="1 2"/><circle cx="13" cy="13" r="5.5"/><circle cx="13" cy="13" r="1.6" fill="#7A5230"/></svg>
<span class="ti" id="ti"></span><button aria-label="Bài trước" id="pv">${I.prev}</button><button aria-label="Phát/Tạm dừng" id="pp">${I.play}</button><button aria-label="Bài sau" id="nx">${I.next}</button>`;
const M = { i: 0, t: null, want: store.get('music') !== 'off', playing: false, fails: 0, started: false, bad: {} };
const ti = $('#ti'), pp = $('#pp'), NM = CONFIG.music.length;
const ui = () => { player.classList.toggle('on', M.playing); pp.innerHTML = M.playing ? I.pause : I.play; ti.textContent = CONFIG.music[M.i].title; };

/* 5 giai điệu piano chậm, mỗi đoạn 16 phách [midi, phách], 4 hợp âm (mỗi ô nhịp 4 phách) */
const SONGS = [
  { bpm: 66, m: [[76, 1.5], [74, .5], [72, 1], [67, 1], [69, 2], [67, 1], [64, 1], [65, 1.5], [64, .5], [62, 2], [64, 1], [62, 1], [60, 2]],
    c: [[48, 55, 64], [45, 52, 60], [41, 48, 57], [43, 50, 59]] },
  { bpm: 60, m: [[69, 2], [72, 1], [71, 1], [69, 2], [64, 2], [67, 1.5], [65, .5], [64, 2], [62, 1], [64, 1], [57, 2]],
    c: [[45, 52, 60], [41, 48, 57], [38, 45, 53], [40, 47, 56]] },
  { bpm: 72, m: [[79, 1], [78, 1], [74, 2], [76, 1], [74, 1], [71, 2], [72, 1], [71, 1], [69, 2], [71, 1], [67, 3]],
    c: [[43, 50, 59], [40, 47, 55], [48, 55, 64], [50, 57, 66]] },
  { bpm: 63, m: [[78, 2], [76, 1], [74, 1], [73, 2], [69, 2], [71, 1], [73, 1], [74, 2], [76, 1.5], [74, .5], [73, 2]],
    c: [[38, 45, 54], [47, 54, 62], [43, 50, 59], [45, 52, 61]] },
  { bpm: 58, m: [[72, 3], [69, 1], [70, 2], [67, 2], [69, 1], [72, 1], [74, 2], [72, 2], [69, 1], [67, 1], [65, 2]],
    c: [[41, 48, 57], [38, 45, 53], [46, 53, 62], [48, 55, 64]] }
];
let AC = null, bus = null;
function ctxEnsure() { /* chỉ gọi trong cử chỉ người dùng (go) */
  if (AC) return AC;
  try {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
    const c = new C(), out = c.createGain(), cv = c.createConvolver(), wet = c.createGain(), dry = c.createGain();
    out.gain.value = VOL; out.connect(c.destination);
    const len = Math.floor(c.sampleRate * 2.4), ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let k = 0; k < len; k++) d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / len, 3); }
    cv.buffer = ir; wet.gain.value = .35; dry.gain.value = .8; cv.connect(wet); wet.connect(out); dry.connect(out);
    bus = c.createGain(); bus.connect(dry); bus.connect(cv); AC = c;
  } catch { AC = null; }
  return AC;
}
function synth(i, onEnd) {
  const c = AC; if (!c) return null;
  try {
    const S = SONGS[i % SONGS.length], bt = 60 / S.bpm, g = c.createGain(), oscs = [], t0 = c.currentTime + .1;
    g.gain.value = 0; g.connect(bus);
    const note = (m, t, d, v) => {
      const f = 440 * Math.pow(2, (m - 69) / 12), L = Math.min(d * 1.5 + 2.5, 5), e = c.createGain();
      e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + .012); e.gain.exponentialRampToValueAtTime(.0001, t + L); e.connect(g);
      [['sine', 1, 1], ['triangle', 2, .22], ['sine', 3, .07]].forEach(([ty, k, a]) => {
        const o = c.createOscillator(), x = c.createGain(); o.type = ty; o.frequency.value = f * k; x.gain.value = a;
        o.connect(x); x.connect(e); o.start(t); o.stop(t + L + .05); oscs.push(o);
      });
    };
    for (let r = 0; r * 16 * bt < LOOP; r++) {
      const b0 = t0 + r * 16 * bt;
      S.c.forEach((ch, bar) => {
        note(ch[0] - 12, b0 + bar * 4 * bt, 4 * bt, .12);
        [0, 1, 2, 1].forEach((x, k) => note(ch[x], b0 + (bar * 4 + k) * bt, bt, .06));
      });
      let p = 0; S.m.forEach(([m, d]) => { if (b0 + p * bt - t0 < LOOP) note(m, b0 + p * bt, d * bt, .2); p += d; });
    }
    let tm = 0;
    const T = {
      dead: false,
      fadeTo(l, ms, end) {
        const n = c.currentTime; g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n);
        if (RM || !ms) g.gain.setValueAtTime(l, n); else g.gain.linearRampToValueAtTime(l, n + ms / 1000);
        if (end) setTimeout(end, RM ? 0 : ms);
      },
      play: () => c.resume(), pause: () => c.suspend(),
      stop() { clearInterval(tm); oscs.forEach(o => { try { o.stop(); } catch { /* bỏ qua */ } }); try { g.disconnect(); } catch { /* bỏ qua */ } }
    };
    tm = setInterval(() => { if (c.currentTime - t0 >= LOOP - FADE / 1000) { clearInterval(tm); onEnd(); } }, 400);
    return T;
  } catch { return null; }
}
function mp3(src, onEnd, onErr) {
  const a = new Audio(); a.preload = 'auto'; a.volume = 0; a.src = src;
  a.addEventListener('timeupdate', () => { if (a.duration && a.duration - a.currentTime < FADE / 1000 + .1) onEnd(); });
  a.addEventListener('ended', onEnd);
  a.addEventListener('error', onErr);
  let raf = 0;
  return {
    dead: false,
    fadeTo(l, ms, end) {
      cancelAnimationFrame(raf); const to = l * VOL, from = a.volume, t0 = performance.now();
      if (RM || !ms) { a.volume = to; end && end(); return; }
      (function f(t) { const k = Math.min(1, (t - t0) / ms); a.volume = Math.max(0, Math.min(1, from + (to - from) * k)); k < 1 ? (raf = requestAnimationFrame(f)) : end && end(); })(t0);
    },
    play: () => a.play(), pause: () => a.pause(),
    stop() { cancelAnimationFrame(raf); a.pause(); a.removeAttribute('src'); }
  };
}
function go(i) {
  ctxEnsure();
  const old = M.t, k = (i + NM) % NM; M.i = k;
  let t, nx = false;
  const next = () => { if (M.t === t && !nx) { nx = true; go(k + 1); } };
  const run = x => {
    t = M.t = x; M.playing = true; ui();
    Promise.resolve().then(() => x.play()).then(() => { M.fails = 0; x.fadeTo(1, FADE); })
      .catch(e => { if (M.t === x && e && e.name === 'NotAllowedError') { M.playing = false; ui(); } });
  };
  const fail = () => { /* mp3 lỗi (404...) → dùng piano tổng hợp cho bài này */
    M.bad[k] = 1; if (M.t !== t) return;
    t.dead = true; const s = synth(k, next);
    if (s) { t.stop(); run(s); }
    else if (++M.fails >= NM) { M.playing = false; ti.textContent = 'Chưa có nhạc'; player.classList.remove('on'); pp.innerHTML = I.play; }
    else go(k + 1);
  };
  if (old) old.fadeTo(0, FADE, () => old.stop());
  const s = M.bad[k] && synth(k, next);
  run(s || mp3(CONFIG.music[k].src, next, fail));
}
function setPlay(on, remember = true) {
  if (remember) store.set('music', on ? 'on' : 'off');
  M.want = on;
  if (on) {
    if (M.t && !M.t.dead) { M.playing = true; const t = M.t; Promise.resolve().then(() => t.play()).then(() => t.fadeTo(1, 500)).catch(() => {}); ui(); }
    else go(M.i);
  } else if (M.t) { M.playing = false; const t = M.t; t.fadeTo(0, 400, () => { if (!M.playing) t.pause(); }); ui(); }
}
pp.onclick = () => { if (!M.started) { M.started = true; go(M.i); store.set('music', 'on'); } else setPlay(!M.playing); };
$('#pv').onclick = () => { M.started = true; go(M.i - 1); store.set('music', 'on'); };
$('#nx').onclick = () => { M.started = true; go(M.i + 1); store.set('music', 'on'); };
document.addEventListener('visibilitychange', () => {
  const t = M.t; if (!t || t.dead) return;
  if (document.hidden) { try { t.pause(); } catch { /* bỏ qua */ } }
  else if (M.playing) Promise.resolve().then(() => t.play()).catch(() => {});
});
ui();

/* ---------- đạo diễn: vào cảnh, tiến trình, parallax ---------- */
const prog = $('#prog'), px = $$('[data-px]');
function par() {
  if (RM) return;
  const vh = stage.clientHeight;
  px.forEach(e => { const c = e.closest('.scene').getBoundingClientRect().top / vh; if (Math.abs(c) < 1.3) e.style.setProperty('--py', (c * parseFloat(e.dataset.px)).toFixed(1) + 'px'); });
}
let raf = 0;
stage.addEventListener('scroll', () => {
  if (raf) return;
  raf = requestAnimationFrame(() => {
    raf = 0; prog.style.transform = `scaleY(${stage.scrollTop / Math.max(1, stage.scrollHeight - stage.clientHeight)})`; par();
  });
}, { passive: true });
function director() {
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { root: stage, threshold: .18 });
  $$('.scene').forEach(s => io.observe(s));
  par();
}

/* ---------- phong bì ---------- */
const env = $('#env'); let opened = false;
function openCard() {
  if (opened) return; opened = true;
  const t = (ms, f) => setTimeout(f, RM ? 0 : ms);
  intro.classList.add('open'); env.classList.add('noanim');
  M.started = true; if (M.want) go(M.i); else ui();
  t(650, () => intro.classList.add('slide'));
  t(1500, () => intro.classList.add('zoom'));
  t(1900, () => { frame.classList.add('opened'); director(); startBarrage(); });
  t(2700, () => intro.classList.add('done'));
}
env.addEventListener('click', openCard);
env.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCard(); } });

/* nền hai bên (desktop): ảnh mờ tông kem */
const bg = new Image(); bg.onload = () => { $('#bg').style.backgroundImage = `url(${P.hero})`; }; bg.src = P.hero;
document.title = `Thiệp mời cưới — ${g.short} & ${b.short}`;
