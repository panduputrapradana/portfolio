// ===== CURSOR (mouse only) =====
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.documentElement.classList.add('custom-cursor');
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursor-ring');
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursor.style.left = mx + 'px'; cursor.style.top = my + 'px'; });
  const animateRing = () => { rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12; ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; requestAnimationFrame(animateRing); };
  animateRing();
  document.querySelectorAll('a, button, .project-card, .skill-card, .service-card').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.style.width = '20px'; cursor.style.height = '20px'; ring.style.width = '60px'; ring.style.height = '60px'; });
    el.addEventListener('mouseleave', () => { cursor.style.width = '12px'; cursor.style.height = '12px'; ring.style.width = '40px'; ring.style.height = '40px'; });
  });
}

// ===== SCROLL PROGRESS =====
window.addEventListener('scroll', () => {
  const s = document.documentElement.scrollTop;
  const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  document.getElementById('scroll-progress').style.width = (s / h * 100) + '%';
});

// ===== MOBILE MENU =====
const toggle = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
function setMenu(open) {
  mobileNav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
  toggle.querySelector('.material-symbols-outlined').textContent = open ? 'close' : 'menu';
}
toggle.addEventListener('click', () => setMenu(!mobileNav.classList.contains('open')));
document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// ===== FADE UP OBSERVER =====
const obs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('visible'), i * 100); } });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));

// ===== TOAST =====
let toastTimer;
function showToast(msg, duration = 3000) {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), duration);
}

// ===== CONTACT ME (scroll to contact) =====
document.getElementById('hire-btn')?.addEventListener('click', () => {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

// ===== DOWNLOAD CV — link ke file PDF di folder assets =====
document.getElementById('cv-btn')?.addEventListener('click', () => {
  const link = document.createElement('a');
  link.href = 'assets/cv.pdf';
  link.download = 'CV_PanduPutraPradana.pdf';
  link.click();
  showToast('Downloading CV...');
});

// ===== FEATURED SLIDER (halaman utama) =====
function initSlider() {
  const projTrack     = document.getElementById('proj-track');
  const projPrev      = document.getElementById('proj-prev');
  const projNext      = document.getElementById('proj-next');
  const projCurrent   = document.getElementById('proj-current');
  const projTotal     = document.getElementById('proj-total');
  const dotsContainer = document.getElementById('proj-dots');

  let projIndex    = 0;
  const visibleCards = [...projTrack.querySelectorAll('.project-card')];

  // Lebar satu step = lebar card + gap antar card
  function getCardStep() {
    const card = visibleCards[0];
    if (!card) return 0;
    const gap = parseFloat(window.getComputedStyle(projTrack).gap) || 24;
    return card.offsetWidth + gap;
  }

  // Jumlah card yang terlihat sekaligus, dan posisi geser terakhir
  function getMaxIndex() {
    const step = getCardStep();
    if (!step) return 0;
    const gap = step - visibleCards[0].offsetWidth;
    const perView = Math.max(1, Math.round((projTrack.parentElement.clientWidth + gap) / step));
    return Math.max(0, visibleCards.length - perView);
  }

  function buildDots() {
    dotsContainer.innerHTML = '';
    for (let i = 0; i <= getMaxIndex(); i++) {
      const d = document.createElement('button');
      d.type = 'button';
      d.className = 'dot';
      d.setAttribute('aria-label', 'Go to slide ' + (i + 1));
      d.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(d);
    }
  }

  function updateControls() {
    const max = getMaxIndex();
    projCurrent.textContent = projIndex + 1;
    projTotal.textContent   = max + 1;
    projPrev.disabled = projIndex === 0;
    projNext.disabled = projIndex >= max;

    dotsContainer.querySelectorAll('.dot').forEach((d, i) =>
      d.classList.toggle('active', i === projIndex)
    );
  }

  function goTo(idx) {
    projIndex = Math.max(0, Math.min(idx, getMaxIndex()));
    projTrack.scrollTo({ left: projIndex * getCardStep() });
    updateControls();
  }

  // Geser dengan jari/trackpad ditangani browser; di sini cukup menyamakan indikator
  let scrollTimer;
  projTrack.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      const atEnd = projTrack.scrollLeft >= projTrack.scrollWidth - projTrack.clientWidth - 2;
      projIndex = atEnd ? getMaxIndex() : Math.min(getMaxIndex(), Math.round(projTrack.scrollLeft / getCardStep()));
      updateControls();
    }, 80);
  }, { passive: true });

  projPrev.addEventListener('click', () => goTo(projIndex - 1));
  projNext.addEventListener('click', () => goTo(projIndex + 1));

  // ===== RESIZE =====
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      buildDots();
      goTo(projIndex);
    }, 150);
  });

  buildDots();
  goTo(0);
}
if (document.getElementById('proj-track')) initSlider();

// ===== FILTER (halaman semua proyek) =====
document.querySelectorAll('.filter-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(b => b.classList.toggle('active', b === btn));
    const filter = btn.dataset.filter;
    document.querySelectorAll('#proj-grid .project-card').forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.cat.split(' ').includes(filter)) ? '' : 'none';
    });
  });
});

// ===== CONTACT FORM (membuka WhatsApp atau aplikasi email pengunjung) =====
document.getElementById('contact-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const value = id => document.getElementById(id).value.trim();
  const name = value('f-name'), email = value('f-email'), message = value('f-message');
  const subject = value('f-subject') || 'Project Inquiry';
  const viaEmail = e.submitter?.value === 'email';

  if (!name || !message || (viaEmail && !email)) { showToast('Please fill in all required fields.'); return; }
  if (email && !/^\S+@\S+\.\S+$/.test(email)) { showToast('Please enter a valid email address.'); return; }

  const sender = email ? `${name}\n${email}` : name;
  if (viaEmail) {
    window.location.href = 'mailto:panduputrapradana27@gmail.com?subject=' +
      encodeURIComponent(subject) + '&body=' + encodeURIComponent(`${message}\n\n${sender}`);
    showToast('Opening your email app. Press send there to deliver the message.', 5000);
  } else {
    window.open('https://wa.me/6285863238270?text=' +
      encodeURIComponent(`*${subject}*\n\n${message}\n\n${sender}`), '_blank', 'noopener');
    showToast('Opening WhatsApp. Press send there to deliver the message.', 5000);
  }
});

// ===== FOOTER YEAR =====
document.getElementById('year').textContent = new Date().getFullYear();
