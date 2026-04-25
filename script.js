// ===== CURSOR =====
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cursor.style.left = mx + 'px'; cursor.style.top = my + 'px'; });
function animateRing() { rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12; ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; requestAnimationFrame(animateRing); }
animateRing();
document.querySelectorAll('a, button, .project-card, .skill-card, .service-card').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.style.width = '20px'; cursor.style.height = '20px'; ring.style.width = '60px'; ring.style.height = '60px'; });
  el.addEventListener('mouseleave', () => { cursor.style.width = '12px'; cursor.style.height = '12px'; ring.style.width = '40px'; ring.style.height = '40px'; });
});

// ===== SCROLL PROGRESS =====
window.addEventListener('scroll', () => {
  const s = document.documentElement.scrollTop;
  const h = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  document.getElementById('scroll-progress').style.width = (s / h * 100) + '%';
});

// ===== MOBILE MENU =====
const toggle = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
let menuOpen = false;
toggle.addEventListener('click', () => {
  menuOpen = !menuOpen;
  if (menuOpen) {
    mobileNav.classList.add('open');
    mobileNav.style.display = 'flex';
    toggle.querySelector('.material-symbols-outlined').textContent = 'close';
  } else {
    mobileNav.classList.remove('open');
    setTimeout(() => { if (!menuOpen) mobileNav.style.display = 'none'; }, 300);
    toggle.querySelector('.material-symbols-outlined').textContent = 'menu';
  }
});
document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => {
  menuOpen = false;
  mobileNav.classList.remove('open');
  setTimeout(() => { mobileNav.style.display = 'none'; }, 300);
  toggle.querySelector('.material-symbols-outlined').textContent = 'menu';
}));

// ===== FADE UP OBSERVER =====
const obs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('visible'), i * 100); } });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));

// ===== TOAST =====
function showToast(msg, duration = 3000) {
  const t = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

// ===== CONTACT ME (scroll to contact) =====
document.getElementById('hire-btn').addEventListener('click', () => {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

// ===== DOWNLOAD CV — link ke file PDF di folder assets =====
document.getElementById('cv-btn').addEventListener('click', () => {
  const link = document.createElement('a');
  link.href = 'assets/cv.pdf';
  link.download = 'CV_PanduPutraPradana.pdf';
  link.click();
  showToast('CV downloaded successfully!');
});

// ===== PROJECTS SLIDER (per-card, smooth) =====
const projTrack     = document.getElementById('proj-track');
const projPrev      = document.getElementById('proj-prev');
const projNext      = document.getElementById('proj-next');
const projCurrent   = document.getElementById('proj-current');
const projTotal     = document.getElementById('proj-total');
const dotsContainer = document.getElementById('proj-dots');

let projIndex    = 0;
let allCards     = [...projTrack.querySelectorAll('.project-card')];
let visibleCards = [...allCards];

// Lebar satu step = lebar card + gap antar card
function getCardStep() {
  const card = visibleCards[0];
  if (!card) return 0;
  const gap = parseFloat(window.getComputedStyle(projTrack).gap) || 24;
  return card.offsetWidth + gap;
}

function buildDots() {
  dotsContainer.innerHTML = '';
  visibleCards.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot' + (i === projIndex ? ' active' : '');
    d.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(d);
  });
}

function goTo(idx) {
  const total = visibleCards.length;
  projIndex = Math.max(0, Math.min(idx, total - 1));

  // Geser satu card per step
  projTrack.style.transform = `translateX(-${projIndex * getCardStep()}px)`;

  projCurrent.textContent = projIndex + 1;
  projTotal.textContent   = total;
  projPrev.disabled = projIndex === 0;
  projNext.disabled = projIndex >= total - 1;

  dotsContainer.querySelectorAll('.dot').forEach((d, i) =>
    d.classList.toggle('active', i === projIndex)
  );
}

projPrev.addEventListener('click', () => goTo(projIndex - 1));
projNext.addEventListener('click', () => goTo(projIndex + 1));

// ===== FILTER =====
document.querySelectorAll('.filter-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    allCards.forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.cat === filter) ? '' : 'none';
    });

    visibleCards = allCards.filter(c => c.style.display !== 'none');
    projIndex = 0;
    projTrack.style.transform = 'translateX(0)';
    requestAnimationFrame(() => { buildDots(); goTo(0); });
  });
});

// ===== RESIZE =====
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    projTrack.style.transform = 'translateX(0)';
    projIndex = 0;
    buildDots();
    goTo(0);
  }, 150);
});

// ===== TOUCH SWIPE =====
let touchStartX = 0;
projTrack.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
projTrack.addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 40) diff > 0 ? goTo(projIndex + 1) : goTo(projIndex - 1);
});

// ===== INIT =====
buildDots();
goTo(0);

// ===== CONTACT FORM =====
document.getElementById('submit-btn').addEventListener('click', () => {
  const name    = document.getElementById('f-name').value.trim();
  const email   = document.getElementById('f-email').value.trim();
  const message = document.getElementById('f-message').value.trim();

  if (!name || !email || !message) { showToast('Please fill in all required fields.'); return; }
  if (!/\S+@\S+\.\S+/.test(email)) { showToast('Please enter a valid email address.'); return; }

  const btn = document.getElementById('submit-btn');
  btn.disabled = true;
  btn.innerHTML = '<span class="material-symbols-outlined" style="font-size:18px;animation:spin 1s linear infinite">progress_activity</span> Sending...';

  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = '<span class="material-symbols-outlined" style="font-size:18px">send</span> Send Message';
    ['f-name','f-email','f-subject','f-message'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    showToast("Message sent successfully! I'll get back to you soon.", 4000);
  }, 1800);
});

// Spin keyframe
const spinStyle = document.createElement('style');
spinStyle.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
document.head.appendChild(spinStyle);