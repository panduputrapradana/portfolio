// Halaman detail proyek unggulan: project.html?id=<id>
// Gambar: assets/img/detail/<id>-1.webp s.d. <id>-4.webp (urut sesuai shots)
const DETAILS = {
  nusaerp: {
    need: 'A company that runs purchasing, stock, sales, accounting and payroll in separate files ends up typing the same data several times, and management only sees the real numbers at month end.',
    solution: 'One web application where each transaction flows through to stock, journals and reports, with access rights per role.',
    features: ['Accounting with journals, cash & bank and balance sheet', 'Multi-warehouse inventory with batch and expiry dates', 'Procurement from purchase request to purchase order', 'Sales and CRM with lead pipeline, orders and invoices', 'HR: attendance, leave and payroll', 'Analytics dashboard, REST API and activity log'],
    shots: ['Dashboard', 'Lead pipeline', 'Monthly payroll', 'Balance sheet'],
  },
  simrs: {
    need: 'Hospital units need to share the same patient, bed, billing and stock data, instead of passing paper reports between departments.',
    solution: 'A hospital information system that connects registration, inpatient care, cashier, pharmacy stock, finance and HR, with role based access.',
    features: ['Registration and inpatient visits with a bed map', 'Cashier and patient billing', 'Patient monitoring and census reports', 'Unit reports with a form builder', 'Stock with batch tracking and FEFO, plus procurement', 'Automatic journals, financial statements and payroll'],
    shots: ['Dashboard', 'Inpatient bed map', 'Patient billing', 'Inpatient monitoring'],
  },
  undangin: {
    need: 'Event organizers have to send invitations, collect attendance confirmations and check guests in at the venue, often with paper lists.',
    solution: 'A digital invitation platform that covers the whole event, from designing the invitation to scanning guests at the door.',
    features: ['10 ready made themes with custom colors, fonts and live preview', 'Multiple events and sessions with gallery, music, countdown and maps', 'Guest groups, VIP, CSV import and export, personal links and QR codes', 'Online RSVP and WhatsApp invitation sending', 'Digital envelope with verification and recap', 'QR Code check-in at the venue'],
    shots: ['Theme editor with preview', 'Sending invitations', 'Digital envelope recap', 'Guest check-in'],
  },
  pontianakkeras: {
    need: 'A media company needed to move its news site from an older Laravel application to a faster platform that works well on phones, without losing existing content.',
    solution: 'Rebuilt with Next.js and TypeScript: a reader facing news site and an editorial dashboard, with tools to import the old content.',
    features: ['Mobile first news site with dark mode', 'Editorial workflow from draft to publication', 'Media library', 'CSV and WordPress import', 'Ads, comments, newsletter and polls', 'Visitor statistics, reports and security log'],
    shots: ['News homepage', 'Article page', 'Editorial dashboard', 'Visitor statistics'],
  },
  'smk-bina-bangsa': {
    need: 'The school needed one official website, and an admission process that applicants can complete from home.',
    solution: 'A school profile website combined with online student admission (SPMB) and school administration.',
    features: ['Public website with news, agenda and school profile', 'Online registration with applicant portal and status check', 'Admission waves, paths and quota per major', 'Verification, re-registration and payments', 'Printable documents and recap reports', 'Student, teacher and library data'],
    shots: ['School website', 'Applicant list', 'Applicant portal', 'Admission quota'],
  },
  nusakasir: {
    need: 'A business with several outlets needs cashiers that keep working when the internet drops, and an owner who can see every outlet from one place.',
    solution: 'A multi-outlet point of sale that works online and offline, covering cashier, tables, kitchen, stock and reports.',
    features: ['Cashier screen with several payment methods', 'Table map, reservations and online orders', 'Kitchen display', 'Stock, purchasing, transfers and stock-take', 'Customers, members, promos and vouchers', 'Reports per outlet, product, cashier and profit'],
    shots: ['Cashier screen', 'Table map', 'Kitchen display', 'Sales by product'],
  },
};

const id = new URLSearchParams(location.search).get('id');
const project = PROJECTS.find(p => p[0] === id);
const detail = DETAILS[id];
const root = document.getElementById('detail');

if (root) {
  if (!project || !detail) {
    location.replace('projects.html');
  } else {
    const [, , label, name, desc, stack, url] = project;
    document.title = `${name} — Pandu Putra Pradana`;
    const ask = encodeURIComponent(`Halo Mas Pandu, saya tertarik dengan proyek ${name}.`);
    root.innerHTML = `
      <a class="back-link" href="projects.html">← All projects</a>
      <div class="section-tag">${label}</div>
      <h1 class="section-title">${name}</h1>
      <p class="section-sub">${desc}</p>
      <div class="project-stack">${stack.map(s => `<span class="stack-tag">${s}</span>`).join('')}</div>
      <div class="detail-actions">
        <a class="btn-primary" href="https://wa.me/6285863238270?text=${ask}" target="_blank" rel="noopener">Ask about this project</a>
        ${url ? `<a class="btn-secondary" href="${url}" target="_blank" rel="noopener">Visit website ↗</a>` : ''}
      </div>
      <div class="detail-grid">
        <div class="about-card"><h2>The need</h2><p>${detail.need}</p></div>
        <div class="about-card"><h2>The solution</h2><p>${detail.solution}</p></div>
      </div>
      <h2 class="detail-heading">Key features</h2>
      <ul class="feature-list">${detail.features.map(f => `<li>${f}</li>`).join('')}</ul>
      <h2 class="detail-heading">Screenshots</h2>
      <p class="section-sub">All screens show sample data.</p>
      <div class="shots">${detail.shots.map((caption, i) => `
        <figure>
          <a href="assets/img/detail/${id}-${i + 1}.webp" target="_blank"><img src="assets/img/detail/${id}-${i + 1}.webp" alt="${name}: ${caption}" loading="lazy"/></a>
          <figcaption>${caption}</figcaption>
        </figure>`).join('')}
      </div>`;
  }
}
