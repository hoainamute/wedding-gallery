/**
 * Wedding Invitation Core Logic
 * Vanilla ES6 • Zero Dependencies • Clean Architecture
 */

(function () {
  'use strict';

  const cfg = window.WEDDING_CONFIG;
  if (!cfg) {
    console.error('Không tìm thấy cấu hình WEDDING_CONFIG!');
    return;
  }

  // 1. Module: Data Binder (Đổ dữ liệu động vào giao diện)
  function initDataBinding() {
    // Theme
    if (cfg.meta.theme) {
      document.documentElement.setAttribute('data-theme', cfg.meta.theme);
    }

    // Title & Meta
    document.title = cfg.meta.title;

    // Couple Names
    const groomNameEl = document.querySelectorAll('.groom-name');
    const brideNameEl = document.querySelectorAll('.bride-name');
    groomNameEl.forEach(el => el.textContent = cfg.couple.groom.name);
    brideNameEl.forEach(el => el.textContent = cfg.couple.bride.name);

    // Hero & Avatars
    const heroImg = document.getElementById('heroImage');
    if (heroImg) heroImg.src = cfg.meta.heroImage || cfg.meta.ogImage;

    const groomAvatar = document.getElementById('groomAvatar');
    const brideAvatar = document.getElementById('brideAvatar');
    if (groomAvatar) groomAvatar.src = cfg.couple.groom.avatar;
    if (brideAvatar) brideAvatar.src = cfg.couple.bride.avatar;

    const groomParents = document.getElementById('groomParents');
    const brideParents = document.getElementById('brideParents');
    if (groomParents) groomParents.textContent = cfg.couple.groom.parents;
    if (brideParents) brideParents.textContent = cfg.couple.bride.parents;

    // Message
    const msgSubtitle = document.getElementById('msgSubtitle');
    const msgTitle = document.getElementById('msgTitle');
    const msgContent = document.getElementById('msgContent');
    if (msgSubtitle) msgSubtitle.textContent = cfg.invitationMessage.subtitle;
    if (msgTitle) msgTitle.textContent = cfg.invitationMessage.title;
    if (msgContent) msgContent.textContent = cfg.invitationMessage.content;

    // Render Events
    renderEvents();

    // Render QR Banks
    renderBanks();

    // Render Gallery
    renderGallery();
  }

  // 2. Module: Countdown Timer
  function initCountdown() {
    const targetDate = new Date(cfg.meta.weddingDate).getTime();
    const daysEl = document.getElementById('cdDays');
    const hoursEl = document.getElementById('cdHours');
    const minsEl = document.getElementById('cdMins');
    const secsEl = document.getElementById('cdSecs');

    if (!daysEl) return;

    function update() {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minsEl.textContent = '00';
        secsEl.textContent = '00';
        return;
      }

      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      daysEl.textContent = String(d).padStart(2, '0');
      hoursEl.textContent = String(h).padStart(2, '0');
      minsEl.textContent = String(m).padStart(2, '0');
      secsEl.textContent = String(s).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
  }

  // 3. Module: Events Renderer & Calendar Link
  function renderEvents() {
    const container = document.getElementById('eventsList');
    if (!container || !cfg.events) return;

    container.innerHTML = cfg.events.map((evt, idx) => {
      // Tạo link Google Calendar
      const gcalUrl = createGCalLink(evt);

      return `
        <article class="event-card ${idx === 0 ? 'featured' : ''}">
          <div class="event-header">
            <h3>${evt.title}</h3>
            <span class="event-time">${evt.time}</span>
          </div>
          <p><strong>${evt.dateSolar}</strong></p>
          <p style="font-size: 0.85rem; color: var(--text-muted);">${evt.dateLunar}</p>
          <p class="event-address">
            <strong>${evt.locationName}</strong><br/>
            ${evt.address}
          </p>
          <div class="action-buttons">
            <a href="${evt.mapUrl}" target="_blank" rel="noopener" class="btn btn-primary">
              📍 Chỉ đường
            </a>
            <a href="${gcalUrl}" target="_blank" rel="noopener" class="btn btn-outline">
              📅 Thêm vào Lịch
            </a>
          </div>
        </article>
      `;
    }).join('');
  }

  function createGCalLink(evt) {
    const title = encodeURIComponent(evt.calendarTitle || evt.title);
    const details = encodeURIComponent(`${evt.title} tại ${evt.locationName}. Địa chỉ: ${evt.address}`);
    const location = encodeURIComponent(evt.address);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
  }

  // 4. Module: VietQR Generator & Copy Clipboard
  function renderBanks() {
    const container = document.getElementById('qrList');
    if (!container) return;

    const sides = [
      { key: 'groom', data: cfg.couple.groom, label: 'Mừng Cưới Chú Rể' },
      { key: 'bride', data: cfg.couple.bride, label: 'Mừng Cưới Cô Dâu' }
    ];

    container.innerHTML = sides.map(side => {
      const b = side.data.bank;
      if (!b || !b.accountNo) return '';

      // Tự sinh URL VietQR chuẩn Napas 24/7
      const memo = encodeURIComponent(`Mung cuoi ${side.data.name}`);
      const qrUrl = `https://img.vietqr.io/image/${b.bankId}-${b.accountNo}-compact2.png?accountName=${encodeURIComponent(b.accountName)}&addInfo=${memo}`;

      return `
        <div class="qr-card">
          <h4>${side.label} (${side.data.name})</h4>
          <img class="qr-image" src="${qrUrl}" alt="Mã VietQR ${b.accountName}" loading="lazy"/>
          <div class="bank-info">
            <p><strong>Ngân hàng:</strong> ${b.bankId} (${b.branch || 'Toàn quốc'})</p>
            <p><strong>STK:</strong> <code>${b.accountNo}</code></p>
            <p><strong>Chủ TK:</strong> ${b.accountName}</p>
          </div>
          <button class="btn btn-outline btn-copy" data-copy="${b.accountNo}">
            📋 Sao chép số tài khoản
          </button>
        </div>
      `;
    }).join('');

    // Attach copy events
    container.querySelectorAll('.btn-copy').forEach(btn => {
      btn.addEventListener('click', () => {
        const text = btn.getAttribute('data-copy');
        navigator.clipboard.writeText(text).then(() => {
          showToast(`Đã sao chép số tài khoản: ${text}`);
        });
      });
    });
  }

  // 5. Module: Gallery
  function renderGallery() {
    const container = document.getElementById('galleryList');
    if (!container || !cfg.gallery) return;

    container.innerHTML = cfg.gallery.map(imgUrl => `
      <img src="${imgUrl}" alt="Ảnh cưới" loading="lazy" onclick="window.open('${imgUrl}', '_blank')" />
    `).join('');
  }

  // 6. Module: Background Music Player
  function initMusic() {
    if (!cfg.meta.musicUrl) return;

    const audio = new Audio(cfg.meta.musicUrl);
    audio.loop = true;
    audio.preload = 'none';

    const toggleBtn = document.getElementById('musicToggle');
    if (!toggleBtn) return;

    let isPlaying = false;

    function toggle() {
      if (isPlaying) {
        audio.pause();
        toggleBtn.classList.remove('playing');
        toggleBtn.setAttribute('aria-label', 'Bật nhạc');
        isPlaying = false;
      } else {
        audio.play().then(() => {
          toggleBtn.classList.add('playing');
          toggleBtn.setAttribute('aria-label', 'Tắt nhạc');
          isPlaying = true;
        }).catch(() => {
          console.log('Autoplay bị chặn bởi trình duyệt, người dùng cần tương tác trước.');
        });
      }
    }

    toggleBtn.addEventListener('click', toggle);

    // Tự động phát khi người dùng cuộn hoặc chạm lần đầu tiên
    function autoPlayOnce() {
      if (!isPlaying) {
        audio.play().then(() => {
          toggleBtn.classList.add('playing');
          isPlaying = true;
        }).catch(() => {});
      }
      window.removeEventListener('scroll', autoPlayOnce);
      window.removeEventListener('click', autoPlayOnce);
    }

    window.addEventListener('scroll', autoPlayOnce, { once: true });
    window.addEventListener('click', autoPlayOnce, { once: true });
  }

  // 7. Toast Notification Helper
  function showToast(msg) {
    let toast = document.getElementById('toastMsg');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toastMsg';
      toast.className = 'toast-msg';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }

  // Khởi chạy khi DOM sẵn sàng
  document.addEventListener('DOMContentLoaded', () => {
    initDataBinding();
    initCountdown();
    initMusic();
  });
})();
