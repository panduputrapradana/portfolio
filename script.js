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
  document.getElementById('scroll-progress').style.width = (s/h*100) + '%';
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

// ===== HIRE ME =====
document.getElementById('hire-btn').addEventListener('click', () => {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
});

// ===== DOWNLOAD CV =====
document.getElementById('cv-btn').addEventListener('click', () => {
  // Create a simple placeholder CV as a text file
  const cvContent = `CURRICULUM VITAE
================

Engineering Lead & Developer
Location: San Francisco, CA
Email: hello@portfolio-exe.com
Phone: +1 (555) 123-4567

SUMMARY
-------
Engineering Lead with 8+ years of experience building scalable enterprise software
architectures and high-performance user interfaces. Passionate about technical
excellence and exceptional user experiences.

EXPERIENCE
----------
Engineering Lead | TechSolutions Inc. | 2021 — Present
- Directing a team of 15+ engineers to deliver cloud-native applications
- Oversaw migration to microservices, reducing operational costs by 40%

Senior Frontend Developer | CreativeDigital | 2018 — 2021
- Spearheaded development of a design system used across 5 flagship products
- Improved page load times by 65%

Full Stack Developer | StartupLaunch | 2016 — 2018
- Built MVP for a series-A fintech startup
- Managed end-to-end development of core mobile application

TECHNICAL SKILLS
----------------
Frontend: React/Next.js, TypeScript, Tailwind CSS, Vue.js, Framer Motion
Backend: Node.js, PostgreSQL, GraphQL, Redis, Docker
Tools: Git/GitHub, AWS, Jira/Agile, CI/CD, Figma

SELECTED PROJECTS
-----------------
Analytics Pro — Real-time data viz platform processing 10M+ events daily
Vault Engine — Ultra-secure payment gateway with PCI-DSS compliance
Core CLI — Internal developer toolkit for rapid microservice scaffolding
`;
  const blob = new Blob([cvContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'CV_EngineeringLead.txt'; a.click();
  URL.revokeObjectURL(url);
  showToast('CV downloaded successfully!');
});

// ===== PROJECTS SLIDER =====
const projTrack = document.getElementById('proj-track');
const projCards = projTrack.querySelectorAll('.project-card');
const projPrev = document.getElementById('proj-prev');
const projNext = document.getElementById('proj-next');
const projCurrent = document.getElementById('proj-current');
const projTotal = document.getElementById('proj-total');
const dotsContainer = document.getElementById('proj-dots');

let projIndex = 0;
let cardsPerView = 3;
let allCards = [...projCards];
let visibleCards = [...allCards];

function getCardsPerView() {
  return window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
}

function buildDots() {
  dotsContainer.innerHTML = '';
  const total = Math.ceil(visibleCards.length / cardsPerView);
  for (let i = 0; i < total; i++) {
    const d = document.createElement('div');
    d.className = 'dot' + (i === projIndex ? ' active' : '');
    d.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(d);
  }
}

function goTo(idx) {
  const total = Math.ceil(visibleCards.length / cardsPerView);
  projIndex = Math.max(0, Math.min(idx, total - 1));
  const cardWidth = visibleCards[0]?.offsetWidth || 0;
  const gap = 24;
  projTrack.style.transform = `translateX(-${projIndex * cardsPerView * (cardWidth + gap)}px)`;
  projCurrent.textContent = projIndex + 1;
  projTotal.textContent = total;
  projPrev.disabled = projIndex === 0;
  projNext.disabled = projIndex >= total - 1;
  dotsContainer.querySelectorAll('.dot').forEach((d,i) => d.classList.toggle('active', i === projIndex));
}

projPrev.addEventListener('click', () => goTo(projIndex - 1));
projNext.addEventListener('click', () => goTo(projIndex + 1));

// Filter
document.querySelectorAll('.filter-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    allCards.forEach(card => {
      const cat = card.dataset.cat;
      card.style.display = (filter === 'all' || cat === filter) ? '' : 'none';
    });
    visibleCards = allCards.filter(c => c.style.display !== 'none');
    projIndex = 0;
    buildDots();
    goTo(0);
  });
});

window.addEventListener('resize', () => {
  cardsPerView = getCardsPerView();
  projIndex = 0;
  buildDots();
  goTo(0);
});

// Init
cardsPerView = getCardsPerView();
projTotal.textContent = Math.ceil(allCards.length / cardsPerView);
buildDots();
goTo(0);

// Touch swipe for projects
let touchStartX = 0;
projTrack.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
projTrack.addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) diff > 0 ? goTo(projIndex + 1) : goTo(projIndex - 1);
});

// ===== CONTACT FORM =====
document.getElementById('submit-btn').addEventListener('click', () => {
  const name = document.getElementById('f-name').value.trim();
  const email = document.getElementById('f-email').value.trim();
  const subject = document.getElementById('f-subject').value.trim();
  const message = document.getElementById('f-message').value.trim();
  if (!name || !email || !message) { showToast('Please fill in all required fields.'); return; }
  if (!/\S+@\S+\.\S+/.test(email)) { showToast('Please enter a valid email address.'); return; }
  const btn = document.getElementById('submit-btn');
  btn.disabled = true;
  btn.innerHTML = '<span class="material-symbols-outlined" style="font-size:18px;animation:spin 1s linear infinite">progress_activity</span> Sending...';
  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = '<span class="material-symbols-outlined" style="font-size:18px">send</span> Send Message';
    document.getElementById('f-name').value = '';
    document.getElementById('f-email').value = '';
    document.getElementById('f-subject').value = '';
    document.getElementById('f-message').value = '';
    showToast('Message sent successfully! I\'ll get back to you soon.', 4000);
  }, 1800);
});

// Spin animation
const style = document.createElement('style');
style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
document.head.appendChild(style);