'use strict';
/* ===================== CONFIG — sửa mọi dữ liệu tại đây ===================== */
const MAP_SEARCH = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const MAP_EMBED  = q => 'https://maps.google.com/maps?q=' + encodeURIComponent(q) + '&t=&z=15&ie=UTF8&iwloc=&output=embed';

const CONFIG = {
  groom: {
    short: 'Hoài Nam', full: 'Nguyễn Hoài Nam', rank: 'Út Nam',
    bank: { bankId: 'VCB', name: 'Vietcombank', no: '0181003610597', holder: 'NGUYEN HOAI NAM', qr: '' }
  },
  bride: {
    short: 'Lệ Hằng', full: 'Trần Đoàn Lệ Hằng', rank: 'Út Nữ',
    bank: { bankId: 'VCB', name: 'Vietcombank', no: '1017042089', holder: 'TRAN DOAN LE HANG', qr: '' }
  },
  ymd: [2027, 1, 1],
  date: '2027-01-01T08:00:00+07:00',
  dateLong: '01 tháng 01, 2027',
  weekday: 'THỨ SÁU',
  lunar: 'TỨC NGÀY 24 THÁNG 11 NĂM BÍNH NGỌ',
  families: {
    gai:  { label: 'Nhà Gái',  title: 'LỄ VU QUY',  father: 'Trần Minh Hùng', mother: 'Đoàn Thị Nhi',
            addr: 'Thôn Ninh Mã, Xã Đại Lãnh, Tỉnh Khánh Hòa' },
    trai: { label: 'Nhà Trai', title: 'LỄ TÂN HÔN', father: 'Nguyễn Hiệp',    mother: 'Phan Thị Hiền',
            addr: 'Thôn Đông Nam, Xã Đại Lãnh, Tỉnh Khánh Hòa' }
  },
  events: {
    gai: {
      ceremonyTime: '08:00', ceremonyVenue: 'Tư gia Nhà Gái',
      partyTime: '17:30', welcomeTime: '17:00',
      venue: 'Nhà Hàng Tiệc Cưới Thiện Nga',
      addr: 'Thôn Ninh Mã, Xã Đại Lãnh, Tỉnh Khánh Hòa',
      mapUrl: 'https://www.google.com/maps/place/Nh%C3%A0+H%C3%A0ng+Ti%E1%BB%87c+C%C6%B0%E1%BB%9Bi+Thi%E1%BB%87n+Nga/@12.7986685,109.3523997,1020m/data=!3m2!1e3!4b1!4m6!3m5!1s0x31701d880df089a7:0x26a733063a6d2339!8m2!3d12.7986633!4d109.35498!16s%2Fg%2F11jz8m8m_f',
      mapEmbed: 'https://maps.google.com/maps?q=12.7986633,109.35498(Nh%C3%A0+H%C3%A0ng+Ti%E1%BB%87c+C%C6%B0%E1%BB%9Bi+Thi%E1%BB%87n+Nga)&t=&z=16&ie=UTF8&iwloc=&output=embed'
    },
    trai: {
      ceremonyTime: '09:00', ceremonyVenue: 'Tư gia Nhà Trai',
      partyTime: '11:30', welcomeTime: '11:00',
      venue: 'Nhà Hàng Tiệc Cưới Công Quang',
      addr: 'Thôn Đông Bắc, Xã Đại Lãnh, Tỉnh Khánh Hòa',
      mapUrl: 'https://www.google.com/maps/place/Nh%C3%A0+h%C3%A0ng+ti%E1%BB%87c+c%C6%B0%E1%BB%9Bi+c%C3%B4ng+quang/@12.8368415,109.3623908,1020m/data=!3m2!1e3!4b1!4m6!3m5!1s0x316fe300135eb169:0x3e4d57e910eb3ee!8m2!3d12.8368363!4d109.3649711!16s%2Fg%2F11wbfbhy6q',
      mapEmbed: 'https://maps.google.com/maps?q=12.8368363,109.3649711(Nh%C3%A0+h%C3%A0ng+ti%E1%BB%87c+c%C6%B0%E1%BB%9Bi+C%C3%B4ng+Quang)&t=&z=16&ie=UTF8&iwloc=&output=embed'
    }
  },
  dressCode: ['#2b2a28', '#a78555', '#edeae1'],
  timeline: [
    { time: '08:00', title: 'Lễ Vu Quy tại tư gia Nhà Gái' },
    { time: '09:00', title: 'Lễ Tân Hôn tại tư gia Nhà Trai' },
    { time: '11:00', title: 'Đón khách tiệc Nhà Trai (Công Quang)' },
    { time: '11:30', title: 'Khai tiệc chung vui Nhà Trai' },
    { time: '17:00', title: 'Đón khách tiệc Nhà Gái (Thiện Nga)' },
    { time: '17:30', title: 'Nghi thức thành hôn & Khai tiệc Nhà Gái' },
    { time: '18:30', title: 'Cô dâu chú rể chúc mừng từng bàn' },
    { time: '20:30', title: 'Chụp ảnh kỷ niệm & Kết thúc tiệc' }
  ],
  photos: [
    'assets/photos/p01.enc', 'assets/photos/p02.enc', 'assets/photos/p03.enc',
    'assets/photos/p04.enc', 'assets/photos/p05.enc', 'assets/photos/p06.enc',
    'assets/photos/p07.enc', 'assets/photos/p08.enc', 'assets/photos/p09.enc',
    'assets/photos/p10.enc'
  ],
  music: [
    { src: 'assets/music/Gặp Gỡ, Yêu Đương Và Được Bên Em.mp3', title: 'Gặp Gỡ, Yêu Đương Và Được Bên Em' }
  ],
  wishes: [
    { name: 'Gia đình bác Minh', time: '09:15 20/12/2026', text: 'Chúc hai cháu thương nhau trọn đời, nhà lúc nào cũng ấm êm.' },
    { name: 'Hội bạn thân ĐH',   time: '14:20 22/12/2026', text: 'Mừng hạnh phúc hai bạn! Cùng nhau đi hết đoạn đường dài phía trước nhé.' },
    { name: 'Chị Ngọc Lan',      time: '18:45 25/12/2026', text: 'Trăm năm tình viên mãn, bạc đầu nghĩa phu thê. Chúc mừng Nam & Hằng!' }
  ],
  rsvpUrl: '' // URL Google Apps Script Web App. Để trống = lưu tạm trên máy khách.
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
const shell = $('#shell'), stage = $('#stage'), intro = $('#intro');
const W = ['trai', 'gai'].includes(Q.get('w')) ? Q.get('w') : null;
const GUEST = (Q.get('to') || '').trim().slice(0, 60);
const g = CONFIG.groom, b = CONFIG.bride, F = CONFIG.families, E = CONFIG.events;
let activeSide = W || 'gai';
/* Nhà Gái (mặc định): Cô Dâu đứng trước · Nhà Trai (?w=trai): Chú Rể đứng trước */
const firstP = W === 'trai' ? g : b;
const secondP = W === 'trai' ? b : g;
document.title = `${firstP.short} & ${secondP.short} — Thiệp Cưới Hoa Rum Trắng`;

/* ---------- Giải mã ảnh .enc trên RAM & vẽ lên <canvas> (chống tải trực tiếp) ---------- */
const ENC_KEY = new TextEncoder().encode('LH-HN-2027-CALLA-LILY');
const photoCache = new Map();
async function decodeEnc(url) {
  if (photoCache.has(url)) return photoCache.get(url);
  const res = await fetch(url);
  const buf = new Uint8Array(await res.arrayBuffer());
  const klen = ENC_KEY.length;
  for (let i = 0; i < buf.length; i++) buf[i] ^= ENC_KEY[i % klen] ^ ((i * 31) & 0xFF);
  const blob = new Blob([buf], { type: 'image/jpeg' });
  const bmp = await createImageBitmap(blob);
  photoCache.set(url, bmp);
  return bmp;
}
async function paintCanvas(url, cv, mode = 'cover') {
  try {
    const bmp = await decodeEnc(url);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (mode === 'cover') {
      const cw = cv.clientWidth || 236, ch = cv.clientHeight || 320;
      cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
      const ctx = cv.getContext('2d');
      const sc = Math.max(cv.width / bmp.width, cv.height / bmp.height);
      const dw = bmp.width * sc, dh = bmp.height * sc;
      const dx = (cv.width - dw) / 2, dy = (cv.height - dh) * 0.22;
      ctx.drawImage(bmp, dx, dy, dw, dh);
    } else {
      const maxW = Math.min(window.innerWidth * 0.92, 920), maxH = window.innerHeight * 0.84;
      const sc = Math.min(maxW / bmp.width, maxH / bmp.height, 1);
      const cw = Math.round(bmp.width * sc), ch = Math.round(bmp.height * sc);
      cv.style.width = cw + 'px'; cv.style.height = ch + 'px';
      cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
      cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
    }
  } catch { /* bỏ qua nếu mất mạng */ }
}
document.addEventListener('contextmenu', e => { if (e.target.closest('.cf-card, .lb')) e.preventDefault(); });
document.addEventListener('dragstart', e => { if (e.target.closest('.cf-card, .lb')) e.preventDefault(); });

/* ---------- Minh họa Hoa Rum Trắng (White Calla Lily) màu nước ---------- */
const CALLA = `<svg viewBox="0 0 220 240" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sp" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="62%" stop-color="#f5f5ec"/><stop offset="100%" stop-color="#d7dcc6"/></linearGradient>
    <linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#8c9d72" stop-opacity=".55"/><stop offset="100%" stop-color="#5c5f3e" stop-opacity=".34"/></linearGradient>
    <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d4ad5a"/><stop offset="100%" stop-color="#a78555"/></linearGradient>
  </defs>
  <path d="M196 226C174 156 138 112 72 78C104 128 134 170 182 230Z" fill="url(#lf)"/>
  <path d="M168 232C128 184 82 152 24 134C68 176 112 206 160 234Z" fill="url(#lf)" opacity=".72"/>
  <path d="M194 234C166 166 142 126 106 82" stroke="#6c7e54" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M174 234C140 184 106 154 66 132" stroke="#6c7e54" stroke-width="2" stroke-linecap="round" opacity=".82"/>
  <path d="M126 102C138 66 116 26 74 18C94 40 86 64 76 80C90 98 110 112 126 102Z" fill="url(#sp)" stroke="#cdd2bc" stroke-width="1"/>
  <path d="M114 92C108 72 96 54 84 44" stroke="url(#st)" stroke-width="4" stroke-linecap="round"/>
  <path d="M84 146C88 118 66 92 30 88C48 104 42 122 36 136C50 148 70 154 84 146Z" fill="url(#sp)" stroke="#cdd2bc" stroke-width="1"/>
  <path d="M74 138C66 122 56 112 44 106" stroke="url(#st)" stroke-width="3.2" stroke-linecap="round"/>
</svg>`;

const PETAL_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em"><g><ellipse cx="12" cy="5" rx="2.2" ry="4.5"/><ellipse cx="12" cy="5" rx="2.2" ry="4.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="5" rx="2.2" ry="4.5" transform="rotate(120 12 12)"/><ellipse cx="12" cy="5" rx="2.2" ry="4.5" transform="rotate(180 12 12)"/><ellipse cx="12" cy="5" rx="2.2" ry="4.5" transform="rotate(240 12 12)"/><ellipse cx="12" cy="5" rx="2.2" ry="4.5" transform="rotate(300 12 12)"/></g><circle cx="12" cy="12" r="1.8" fill-opacity=".45"/></svg>`;
const HEART_SOLID = `<svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
const MUSIC_NOTE = `<svg viewBox="0 0 24 24"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>`;

/* ---------- 0. INTRO OVERLAY (CHUẨN HOA RUM TRẮNG) ---------- */
const petalColors = ['#e3e6d4', '#6c7e54', '#a78555', '#ffffff'];
const petalsHtml = Array.from({ length: 12 }, (_, i) => {
  const left = (8 + (i * 7.8) % 86).toFixed(1), sz = (12 + (i * 3.1) % 10).toFixed(1);
  const sway = ((i % 2 ? 1 : -1) * (8 + (i * 5) % 18)).toFixed(1);
  const dur = (18 + (i * 2.3) % 8).toFixed(1), del = (-((i * 2.7) % 16)).toFixed(1);
  return `<div class="petal" style="left:${left}%;color:${petalColors[i % 4]};font-size:${sz}px;--sway:${sway}px;--dur:${dur}s;--del:${del}s">${PETAL_SVG}</div>`;
}).join('');

intro.innerHTML = `<div class="ambient-layer" aria-hidden="true">${petalsHtml}</div>
<div class="intro-wrap" id="introWrap">
  <div class="seal-ring" aria-hidden="true"></div>
  <button type="button" class="wax-seal" id="waxSeal" aria-label="Mở thiệp">${HEART_SOLID}</button>
  <div class="intro-card">
    <div class="bg-lily tl" aria-hidden="true">${CALLA}</div>
    <div class="bg-lily br" aria-hidden="true">${CALLA}</div>
    <div class="intro-inner">
      <h1 class="intro-names">${firstP.short}<span class="amp">&amp;</span>${secondP.short}</h1>
      <div class="fleur-div"><i></i><span>❦</span><i></i></div>
      <div class="intro-date">${CONFIG.dateLong}</div>
      <div class="intro-invite">Thân Mời${GUEST ? `<b>${GUEST}</b>` : ''}</div>
      <button type="button" class="open-cta" id="openBtn">Mở thiệp</button>
    </div>
  </div>
</div>`;

/* ---------- DỰNG LỊCH THÁNG 01 / 2027 ---------- */
function buildCalendar() {
  const [Y, M, D] = CONFIG.ymd;
  const firstDow = (new Date(Y, M - 1, 1).getDay() + 6) % 7;
  const days = new Date(Y, M, 0).getDate();
  const hdr = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(w => `<i>${w}</i>`).join('');
  let cells = '';
  for (let k = 0; k < firstDow; k++) cells += '<span></span>';
  for (let d = 1; d <= days; d++) {
    cells += d === D ? `<span class="mark">${HEART_SOLID}${d}</span>` : `<span>${d}</span>`;
  }
  return `<div class="cal-box clw-reveal"><div class="cal-title">Tháng ${M} / ${Y}</div><div class="cal-grid">${hdr}${cells}</div></div>`;
}

/* ---------- DỰNG TOÀN BỘ NỘI DUNG TỪ A-Z GIỐNG CALLA-PREVIEW ---------- */
const evOf = s => E[s];
function partyBlockHtml(s) {
  const ev = evOf(s);
  return `
    <p class="time-weekday">TIỆC CƯỚI SẼ DIỄN RA VÀO LÚC:</p>
    <p class="time-weekday" style="color:var(--olive);font-weight:500">${ev.partyTime} &nbsp;·&nbsp; ${CONFIG.weekday}</p>
    <div class="big-date"><span class="d-num">${String(CONFIG.ymd[2]).padStart(2, '0')}</span><i class="d-sep"></i><span class="d-my">Tháng ${String(CONFIG.ymd[1]).padStart(2, '0')}<br>${CONFIG.ymd[0]}</span></div>
    <p class="lunar-txt">(${CONFIG.lunar})</p>
    <p class="cd-inline-lbl">CÙNG ĐẾM NGƯỢC</p>
    <p class="cd-inline" id="cdInline">0 ngày 0 giờ 0 phút 0 giây</p>
    <div class="sub-times">
      <div><span>Đón khách</span><b>${ev.welcomeTime}</b></div>
      <div><span>Khai tiệc</span><b>${ev.partyTime}</b></div>
    </div>`;
}
function mapBlockHtml(s) {
  const ev = evOf(s);
  return `
    <p class="map-venue">${ev.venue}</p>
    <p class="map-addr">${ev.addr}</p>
    <div class="map-frame"><iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${ev.mapEmbed}" title="Bản đồ ${ev.venue}"></iframe></div>
    <a class="dir-link" href="${ev.mapUrl}" target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24"><path d="M3 11l18-8-8 18-2-8-8-2z"/></svg>Chỉ đường
    </a>`;
}

const cfCards = CONFIG.photos.map((_, i) =>
  `<div class="cf-card" data-idx="${i}"><canvas aria-label="Ảnh cưới ${i + 1}"></canvas></div>`
).join('');
const cfDots = CONFIG.photos.map((_, i) =>
  `<button type="button" data-dot="${i}" aria-label="Ảnh ${i + 1}"></button>`
).join('');
const tlHtml = CONFIG.timeline.map(item =>
  `<div class="tl-row clw-reveal"><div class="tl-time">${item.time}</div><div class="tl-dot"></div><div class="tl-label">${item.title}</div></div>`
).join('');

stage.innerHTML = `
<!-- 1. TOP WATERCOLOR HEADER -->
<section class="sec s-top">
  <div class="side-lily tr" aria-hidden="true">${CALLA}</div>
  <p class="save-lbl clw-reveal">SAVE THE DATE</p>
  <div class="top-names clw-reveal">
    <span class="n-groom">${firstP.short}</span>
    <span class="n-amp">&amp;</span>
    <span class="n-bride">${secondP.short}</span>
  </div>
</section>

<!-- 2. THÔNG TIN LỄ CƯỚI -->
<section class="sec">
  <div class="side-lily ml" aria-hidden="true">${CALLA}</div>
  <h2 class="sec-title clw-reveal">THÔNG TIN LỄ CƯỚI</h2>
  <div class="parents clw-reveal">
    <div class="pcol"><span class="lbl">Ông Bà (${F.gai.label})</span><b>${F.gai.father}</b><b>${F.gai.mother}</b><span class="ad">${F.gai.addr}</span></div>
    <hr>
    <div class="pcol"><span class="lbl">Ông Bà (${F.trai.label})</span><b>${F.trai.father}</b><b>${F.trai.mother}</b><span class="ad">${F.trai.addr}</span></div>
  </div>
  <p class="announce clw-reveal">Trân trọng báo tin<br><strong>${W ? F[W].title : `${F.gai.title} &amp; ${F.trai.title}`}</strong> của con chúng tôi</p>
  <div class="couple-serif clw-reveal">
    <span class="fn">${firstP.full}</span>
    <span class="amp">&amp;</span>
    <span class="fn">${secondP.full}</span>
  </div>
  <p class="ceremony-sub clw-reveal">${W ? F[W].title : 'Lễ Vu Quy · Lễ Tân Hôn'}</p>
  <p class="ceremony-venue clw-reveal" id="ceremonyVenue">${W ? evOf(W).ceremonyVenue : `${E.gai.ceremonyVenue} (08:00) · ${E.trai.ceremonyVenue} (09:00)`}</p>
  <p class="time-weekday clw-reveal">VÀO LÚC ${W ? evOf(W).ceremonyTime : '08:00 — 09:00'} &nbsp;·&nbsp; ${CONFIG.weekday}</p>
  <div class="big-date clw-reveal"><span class="d-num">${String(CONFIG.ymd[2]).padStart(2, '0')}</span><i class="d-sep"></i><span class="d-my">Tháng ${String(CONFIG.ymd[1]).padStart(2, '0')}<br>${CONFIG.ymd[0]}</span></div>
  <p class="lunar-txt clw-reveal">(${CONFIG.lunar})</p>
</section>

<!-- 3. ALBUM ẢNH (3D COVERFLOW CAROUSEL) -->
<section class="sec s-album" id="sec-album">
  <h2 class="sec-title clw-reveal">ALBUM ẢNH</h2>
  <div class="cf-stage clw-reveal" id="cfStage">${cfCards}</div>
  <div class="cf-dots" id="cfDots">${cfDots}</div>
</section>

<!-- 4. THÔNG TIN TIỆC CƯỚI + ĐẾM NGƯỢC + LỊCH THÁNG -->
<section class="sec" id="sec-party">
  <div class="side-lily mr" aria-hidden="true">${CALLA}</div>
  <h2 class="sec-title clw-reveal">THÔNG TIN TIỆC CƯỚI</h2>
  ${W ? '' : `<div class="tabs clw-reveal" role="tablist"><button role="tab" aria-selected="true" data-side="gai">Nhà Gái</button><button role="tab" aria-selected="false" data-side="trai">Nhà Trai</button></div>`}
  <div id="partyBlock" class="clw-reveal">${partyBlockHtml(activeSide)}</div>
  ${buildCalendar()}
  <button type="button" class="ics-link clw-reveal" id="icsBtn">Thêm vào lịch</button><br>
  <a href="#sec-guestbook" class="rsvp-cta clw-reveal">Xác nhận tham dự</a>
</section>

<!-- 5. ĐỊA ĐIỂM + BẢN ĐỒ GOOGLE MAPS NHÚNG -->
<section class="sec" id="sec-map">
  <h2 class="sec-title clw-reveal">TIỆC CƯỚI SẼ TỔ CHỨC TẠI</h2>
  <div id="mapBlock" class="clw-reveal">${mapBlockHtml(activeSide)}</div>
</section>

<!-- 6. DRESS CODE -->
<section class="sec">
  <h2 class="sec-title clw-reveal">DRESS CODE</h2>
  <p class="dress-sub clw-reveal">Trang phục dự tiệc</p>
  <div class="swatches clw-reveal">${CONFIG.dressCode.map(c => `<span class="swatch" style="background:${c}"></span>`).join('')}</div>
</section>

<!-- 7. LỊCH TRÌNH NGÀY CƯỚI -->
<section class="sec">
  <div class="side-lily ml" aria-hidden="true">${CALLA}</div>
  <h2 class="sec-title clw-reveal">LỊCH TRÌNH NGÀY CƯỚI</h2>
  <div class="tl">${tlHtml}</div>
</section>

<!-- 8. SỔ LƯU BÚT & XÁC NHẬN THAM DỰ -->
<section class="sec" id="sec-guestbook">
  <h2 class="sec-title clw-reveal">SỔ LƯU BÚT</h2>
  <form class="gb-form clw-reveal" id="gbForm" novalidate>
    <input class="gb-in" name="name" placeholder="Nhập tên*" required maxlength="60" value="${GUEST}">
    <div class="gb-row">
      <select class="gb-sel" name="side">
        <option value="Nhà Gái"${W === 'gai' ? ' selected' : ''}>Tham dự Nhà Gái</option>
        <option value="Nhà Trai"${W === 'trai' ? ' selected' : ''}>Tham dự Nhà Trai</option>
      </select>
      <select class="gb-sel" name="n">${[1, 2, 3, 4, 5, 6].map(n => `<option value="${n}">${n} khách</option>`).join('')}</select>
    </div>
    <textarea class="gb-in" name="wish" rows="3" placeholder="Nhập lời chúc*" maxlength="300"></textarea>
    <div class="gb-foot">
      <span class="gb-msg" id="gbMsg"></span>
      <button type="submit" class="gb-btn" id="gbBtn">Gửi lời chúc</button>
    </div>
  </form>
  <div class="wishes clw-reveal" id="wishesList"></div>
</section>

<!-- 9. HỘP QUÀ MỪNG (2 PHONG BÌ HOA RUM) -->
<section class="sec" id="sec-gift">
  <div class="side-lily mr" aria-hidden="true">${CALLA}</div>
  <h2 class="sec-title clw-reveal">HỘP QUÀ MỪNG</h2>
  <div class="gift-env-wrap clw-reveal" id="openGift" role="button" tabindex="0" aria-label="Nhấn để mở hộp quà mừng">
    <div class="gift-env e1"><div class="flap-v"></div>${CALLA}</div>
    <div class="gift-env e2"><div class="flap-v"></div>${CALLA}</div>
  </div>
  <p class="gift-hint clw-reveal">Nhấn để mở</p>
  <p class="footer-thanks clw-reveal">Sự hiện diện của quý khách là niềm vinh hạnh của gia đình chúng tôi!</p>
  <p class="footer-copy">${firstP.short} &amp; ${secondP.short} · 01.01.2027</p>
</section>`;

/* ---------- TAB NHÀ GÁI / NHÀ TRAI ---------- */
$$('[data-side]').forEach(btn => btn.addEventListener('click', () => {
  activeSide = btn.dataset.side;
  $$('[data-side]').forEach(x => x.setAttribute('aria-selected', x === btn));
  $('#partyBlock').innerHTML = partyBlockHtml(activeSide);
  $('#mapBlock').innerHTML = mapBlockHtml(activeSide);
  tick();
}));

/* ---------- ĐẾM NGƯỢC 1 DÒNG ---------- */
const targetMs = new Date(CONFIG.date).getTime();
function tick() {
  const el = $('#cdInline'); if (!el) return;
  const diff = Math.max(0, targetMs - Date.now());
  const d = Math.floor(diff / 864e5), h = Math.floor(diff % 864e5 / 36e5);
  const m = Math.floor(diff % 36e5 / 6e4), s = Math.floor(diff % 6e4 / 1e3);
  el.textContent = `${d} ngày ${h} giờ ${m} phút ${s} giây`;
}
tick(); setInterval(tick, 1000);

/* ---------- THÊM VÀO LỊCH (.ICS) ---------- */
$('#icsBtn').addEventListener('click', () => {
  const ev = evOf(activeSide), [hh, mm] = ev.partyTime.split(':').map(Number), [Y, M, D] = CONFIG.ymd;
  const s = new Date(Date.UTC(Y, M - 1, D, hh - 7, mm)), e = new Date(+s + 3 * 36e5);
  const f = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Thiep cuoi//VI', 'BEGIN:VEVENT',
    `UID:${f(s)}-${activeSide}@thiep`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(s)}`, `DTEND:${f(e)}`,
    `SUMMARY:Tiệc cưới ${g.short} & ${b.short} (${F[activeSide].label})`, `LOCATION:${ev.venue}, ${ev.addr}`,
    'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar;charset=utf-8' }));
  a.download = `thiep-cuoi-${activeSide}.ics`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
});

/* ---------- 3D COVERFLOW CAROUSEL + LIGHTBOX ---------- */
let cfIdx = 0, cfStartX = 0;
const cfCardsEl = $$('.cf-card'), cfDotsEl = $$('[data-dot]'), totalP = CONFIG.photos.length;
function updateCoverflow() {
  cfCardsEl.forEach((el, i) => {
    let diff = i - cfIdx;
    if (diff > totalP / 2) diff -= totalP;
    if (diff < -totalP / 2) diff += totalP;
    el.dataset.pos = Math.abs(diff) <= 2 ? String(diff) : 'hide';
  });
  cfDotsEl.forEach((d, i) => d.classList.toggle('on', i === cfIdx));
}
const cfGo = i => { cfIdx = (i + totalP) % totalP; updateCoverflow(); };
cfCardsEl.forEach((el, i) => el.addEventListener('click', () => {
  if (i === cfIdx) openLb(i); else cfGo(i);
}));
cfDotsEl.forEach((d, i) => d.addEventListener('click', () => cfGo(i)));
const cfStage = $('#cfStage');
cfStage.addEventListener('pointerdown', e => { cfStartX = e.clientX; });
cfStage.addEventListener('pointerup', e => {
  const dx = e.clientX - cfStartX;
  if (Math.abs(dx) > 40) cfGo(cfIdx + (dx < 0 ? 1 : -1));
});
updateCoverflow();
/* Giải mã & vẽ ảnh lên từng canvas của Coverflow */
cfCardsEl.forEach((el, i) => paintCanvas(CONFIG.photos[i], $('canvas', el), 'cover'));
setInterval(() => { if (!document.hidden && $('#lb').hidden) cfGo(cfIdx + 1); }, 4500);

/* Lightbox (vẽ lên canvas chống lưu trực tiếp) */
const lbEl = $('#lb');
lbEl.innerHTML = `<button class="x" aria-label="Đóng"><svg viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13"/></svg></button>
<button class="nv pv" aria-label="Trước"><svg viewBox="0 0 16 16"><path d="M10 2L4 8l6 6"/></svg></button>
<button class="nv nx" aria-label="Sau"><svg viewBox="0 0 16 16"><path d="M6 2l6 6-6 6"/></svg></button>
<canvas id="lbCanvas"></canvas><p class="n"></p>`;
const lbCv = $('#lbCanvas'); let lbI = 0, lbSx = 0;
function lbShow(i) {
  lbI = (i + totalP) % totalP;
  paintCanvas(CONFIG.photos[lbI], lbCv, 'contain');
  $('.n', lbEl).textContent = `${String(lbI + 1).padStart(2, '0')} / ${String(totalP).padStart(2, '0')}`;
}
function openLb(i) { lbEl.hidden = false; lbShow(i); }
$('.x', lbEl).onclick = () => { lbEl.hidden = true; };
$('.pv', lbEl).onclick = () => lbShow(lbI - 1);
$('.nx', lbEl).onclick = () => lbShow(lbI + 1);
lbEl.addEventListener('pointerdown', e => { if (!e.target.closest('button')) lbSx = e.clientX; });
lbEl.addEventListener('pointerup', e => { const dx = e.clientX - lbSx; if (Math.abs(dx) > 50) lbShow(lbI + (dx < 0 ? 1 : -1)); });
addEventListener('keydown', e => { if (lbEl.hidden) return; if (e.key === 'Escape') lbEl.hidden = true; if (e.key === 'ArrowRight') lbShow(lbI + 1); if (e.key === 'ArrowLeft') lbShow(lbI - 1); });

/* ---------- HỘP QUÀ MỪNG MODAL (VIETQR) ---------- */
const giftModal = $('#giftModal');
const qrUrl = p => p.bank.qr || `https://img.vietqr.io/image/${p.bank.bankId}-${p.bank.no}-compact2.png?accountName=${encodeURIComponent(p.bank.holder)}&addInfo=${encodeURIComponent('Mung cuoi ' + p.short)}`;
function renderGiftModal(side) {
  const p = side === 'groom' ? g : b;
  giftModal.innerHTML = `<div class="modal-card">
    <button class="modal-x" id="closeGift" aria-label="Đóng"><svg viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13"/></svg></button>
    <h3 class="sec-title" style="margin-bottom:12px">HỘP QUÀ MỪNG</h3>
    <div class="tabs" style="margin-bottom:8px">
      <button aria-selected="${side === 'groom'}" data-gm="groom">Chú Rể</button>
      <button aria-selected="${side === 'bride'}" data-gm="bride">Cô Dâu</button>
    </div>
    <div class="qr-wrap"><img src="${qrUrl(p)}" alt="Mã VietQR ${p.short}"></div>
    <div class="qr-no">${p.bank.no}</div>
    <p class="qr-meta">${p.bank.name} · <strong>${p.bank.holder}</strong></p>
    <button type="button" class="rsvp-cta" id="copyStk">Sao chép số tài khoản</button>
  </div>`;
  $('#closeGift').onclick = () => { giftModal.hidden = true; };
  $$('[data-gm]', giftModal).forEach(x => x.onclick = () => renderGiftModal(x.dataset.gm));
  $('#copyStk').onclick = () => {
    navigator.clipboard?.writeText(p.bank.no).catch(() => {});
    $('#copyStk').textContent = 'Đã sao chép!';
    setTimeout(() => { if ($('#copyStk')) $('#copyStk').textContent = 'Sao chép số tài khoản'; }, 1800);
  };
}
$('#openGift').onclick = () => { giftModal.hidden = false; renderGiftModal(activeSide === 'trai' ? 'groom' : 'bride'); };
giftModal.addEventListener('click', e => { if (e.target === giftModal) giftModal.hidden = true; });

/* ---------- SỔ LƯU BÚT & RSVP ---------- */
const wishes = [...CONFIG.wishes];
try { const saved = JSON.parse(store.get('clw-wishes') || '[]'); if (Array.isArray(saved)) wishes.unshift(...saved); } catch {}
function renderWishes() {
  $('#wishesList').innerHTML = wishes.map(w => `<div class="wcard"><div class="wcard-hd"><b></b><time></time></div><p></p></div>`).join('');
  $$('.wcard', $('#wishesList')).forEach((el, i) => {
    $('b', el).textContent = wishes[i].name;
    $('time', el).textContent = wishes[i].time || '';
    $('p', el).textContent = wishes[i].text;
  });
}
renderWishes();

$('#gbForm').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, msg = $('#gbMsg'), btn = $('#gbBtn');
  const d = Object.fromEntries(new FormData(f));
  d.name = (d.name || '').trim(); d.wish = (d.wish || '').trim();
  msg.className = 'gb-msg';
  if (!d.name) { msg.className = 'gb-msg err'; msg.textContent = 'Vui lòng nhập tên của bạn.'; return; }
  if (!d.wish) { msg.className = 'gb-msg err'; msg.textContent = 'Vui lòng nhập lời chúc.'; return; }
  btn.disabled = true; btn.textContent = 'Đang gửi…';
  try {
    if (CONFIG.rsvpUrl) {
      await fetch(CONFIG.rsvpUrl, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ ...d, at: new Date().toISOString() }) });
    } else await new Promise(r => setTimeout(r, 350));
    const now = new Date();
    const stamp = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} ${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;
    const item = { name: d.name, time: stamp, text: d.wish };
    wishes.unshift(item); renderWishes();
    try { const s = JSON.parse(store.get('clw-wishes') || '[]'); s.unshift(item); store.set('clw-wishes', JSON.stringify(s.slice(0, 30))); } catch {}
    f.elements.wish.value = '';
    msg.textContent = 'Đã gửi lời chúc. Cảm ơn bạn!';
  } catch { msg.className = 'gb-msg err'; msg.textContent = 'Chưa gửi được, vui lòng thử lại.'; }
  btn.disabled = false; btn.textContent = 'Gửi lời chúc';
});

/* ---------- NHẠC NỀN MP3 (TỰ PHÁT KHI MỞ THIỆP, FADE-IN ÊM, TẮT KHI ẨN TAB) ---------- */
const player = $('#player');
player.innerHTML = `<div class="eq" aria-hidden="true"><i></i><i></i><i></i></div>
<button type="button" class="music-btn" id="mBtn" aria-label="Phát hoặc tạm dừng nhạc">${MUSIC_NOTE}</button>`;
const audio = new Audio();
audio.preload = 'auto';
audio.loop = CONFIG.music.length === 1;
let mIdx = 0, mPlaying = false, mStarted = false, mFadeRaf = 0;
function fadeVol(to, ms) {
  cancelAnimationFrame(mFadeRaf);
  if (RM || !ms) { audio.volume = to; return; }
  const from = audio.volume, t0 = performance.now();
  (function step(t) {
    const k = Math.min(1, (t - t0) / ms);
    audio.volume = Math.max(0, Math.min(1, from + (to - from) * k));
    if (k < 1) mFadeRaf = requestAnimationFrame(step);
  })(t0);
}
function startMusic(idx = 0) {
  if (!CONFIG.music.length) return;
  mIdx = idx % CONFIG.music.length;
  mStarted = true;
  audio.src = encodeURI(CONFIG.music[mIdx].src);
  audio.volume = 0;
  audio.play().then(() => {
    mPlaying = true;
    player.classList.add('on');
    fadeVol(0.85, 1200);
  }).catch(() => {
    mPlaying = false;
    player.classList.remove('on');
  });
}
audio.addEventListener('ended', () => { if (CONFIG.music.length > 1) startMusic(mIdx + 1); });
$('#mBtn').onclick = () => {
  if (!mStarted) { startMusic(0); return; }
  if (mPlaying) {
    mPlaying = false; player.classList.remove('on');
    fadeVol(0, 350); setTimeout(() => { if (!mPlaying) audio.pause(); }, 360);
  } else {
    audio.play().then(() => { mPlaying = true; player.classList.add('on'); fadeVol(0.85, 500); }).catch(() => {});
  }
};
document.addEventListener('visibilitychange', () => {
  if (!mStarted) return;
  if (document.hidden) audio.pause();
  else if (mPlaying) audio.play().catch(() => {});
});

/* ---------- TỰ ĐỘNG CUỘN MƯỢT (DỪNG KHI NGƯỜI DÙNG CHẠM / BẤM / CUỘN) ---------- */
let autoOn = false, autoRaf = 0, autoLast = 0, autoY = 0;
function stopAutoScroll() {
  if (!autoOn) return;
  autoOn = false;
  cancelAnimationFrame(autoRaf);
  ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach(ev => window.removeEventListener(ev, stopAutoScroll));
}
function startAutoScroll() {
  if (RM || autoOn) return;
  autoOn = true; autoLast = 0; autoY = window.scrollY;
  ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach(ev => window.addEventListener(ev, stopAutoScroll, { passive: true }));
  const step = t => {
    if (!autoOn) return;
    if (!autoLast) autoLast = t;
    const dt = Math.min(50, t - autoLast); autoLast = t;
    const maxY = document.documentElement.scrollHeight - window.innerHeight;
    if (autoY >= maxY - 2) { stopAutoScroll(); return; }
    if (!document.hidden) {
      autoY += dt * 0.048; // ~48px/giây — nhịp đọc thiệp êm dịu
      window.scrollTo({ top: autoY, behavior: 'instant' });
    }
    autoRaf = requestAnimationFrame(step);
  };
  autoRaf = requestAnimationFrame(step);
}

/* ---------- MỞ THIỆP + REVEAL SCROLL ---------- */
document.body.classList.add('locked');
function startReveal() {
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('shown'); io.unobserve(en.target); }
  }), { threshold: .1 });
  $$('.clw-reveal').forEach(el => io.observe(el));
}
let opened = false;
function openInvite() {
  if (opened) return; opened = true;
  $('#introWrap').classList.add('opening');
  startMusic(0);
  setTimeout(() => { document.body.classList.remove('locked'); shell.classList.add('opened'); startReveal(); }, RM ? 0 : 420);
  setTimeout(() => { intro.classList.add('done'); startAutoScroll(); }, RM ? 0 : 1050);
}
$('#openBtn').onclick = openInvite;
$('#waxSeal').onclick = openInvite;
