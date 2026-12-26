// Daftar semua proyek. Urutan = urutan tampil (nilai jual tertinggi di atas).
// Halaman utama menampilkan FEATURED_COUNT proyek pertama.
// Gambar: assets/img/p/<id>.webp (16:9)
const FEATURED_COUNT = 6;

// [id, kategori, label, nama, deskripsi, teknologi, link (opsional)]
const PROJECTS = [
  ['nusaerp', 'business', 'Enterprise', 'NusaERP', 'ERP covering procurement, sales & CRM, multi-warehouse inventory, accounting, HR & payroll and REST API.', ['Laravel', 'Tailwind', 'MySQL', 'REST API']],
  ['simrs', 'government', 'Healthcare', 'Hospital Management System', 'Admissions, inpatient bed map, cashier, pharmacy stock, finance, HR and reporting.', ['Laravel', 'Tailwind', 'MySQL']],
  ['undangin', 'web live', 'Live · SaaS', 'Undangin', 'Digital invitation platform with custom themes, RSVP, digital envelope and QR guest check-in.', ['Laravel', 'Tailwind', 'MySQL', 'QR Code'], 'https://rewangan.com/login'],
  ['pontianakkeras', 'web live', 'Live · News Media', 'Pontianak Keras', 'News portal and editorial dashboard for a digital media network.', ['Next.js', 'TypeScript', 'Tailwind', 'MySQL'], 'https://pontianakkeras.id/id'],
  ['smk-bina-bangsa', 'education live', 'Live · Client', 'SMK Bina Bangsa Kersana', 'School website with online student admission (SPMB) and school management.', ['Laravel', 'Tailwind', 'MySQL'], 'https://smkbinabangsakersana.sch.id/'],
  ['nusakasir', 'business', 'SaaS', 'NusaKasir POS', 'Multi-outlet point of sale that works online and offline, with kitchen, stock and reports.', ['Laravel', 'Alpine.js', 'MySQL']],
  ['gudora', 'business', 'Logistics', 'Gudora WMS', 'Multi-warehouse management down to bin level: inbound, outbound, 3PL billing and client portal.', ['Laravel', 'Tailwind', 'MySQL', 'REST API']],
  ['smk-musasi', 'education live', 'Live · Client', 'SMK Muhammadiyah 1 Sirampog', 'School website with online admission (PPDB) and academic management.', ['Laravel', 'Tailwind', 'MySQL'], 'https://smkmusasi.sch.id'],
  ['smkn11-bungo', 'education live', 'Live · Client', 'SMKN 11 Bungo', 'School website with online admission (PPDB) and content management.', ['Laravel', 'Tailwind', 'MySQL'], 'https://smkn11bungo.com/websekolah/'],
  ['sekolahpro', 'education live', 'Live Demo · Product', 'SekolahPro', 'School management platform: public website, online admission and administration.', ['Laravel', 'Tailwind', 'MySQL'], 'https://sekolah.sahabatpena.store/'],
  ['salesnova', 'business', 'CRM', 'SalesNova CRM', 'Sales pipeline with kanban deals, digital quotations, invoicing, chatbot and workflow automation.', ['Laravel', 'Tailwind', 'MySQL', 'REST API']],
  ['niagahub', 'business web', 'E-Commerce', 'NiagaHub Marketplace', 'Multi-vendor marketplace with seller stores, escrow, vouchers and chat.', ['Laravel', 'Tailwind', 'MySQL']],
  ['gudang-maritim', 'business apps', 'Custom · Maritime Company', 'Warehouse & Delivery App', 'Windows app for orders, delivery notes, invoices, vendor POs and barcode labels.', ['Flutter', 'Supabase', 'Windows']],
  ['sppd', 'government apps', 'Custom · Regional Parliament', 'Official Travel Orders (SPPD)', 'Desktop app to create, print and recap official travel documents.', ['Flutter', 'Windows']],
  ['dinkes', 'government web', 'Government', 'Health Office Website', 'Public website and admin panel for the North Gorontalo Regency Health Office.', ['Laravel', 'MySQL']],
  ['klinikpro', 'government', 'Healthcare', 'KlinikPro', 'Clinic information system with electronic medical records.', ['Laravel', 'Tailwind', 'MySQL']],
  ['arsipta', 'government', 'e-Office', 'Arsipta', 'Official correspondence: dispositions, e-signatures, archives, meetings and travel orders.', ['Laravel', 'Tailwind', 'MySQL']],
  ['sidesa', 'government web', 'Government', 'SIDesa Pro', 'Village website and administration: residents, e-letters, social aid, budget and complaints.', ['Laravel', 'Tailwind', 'MySQL']],
  ['siakad', 'education', 'Higher Education', 'SiakadPrima', 'University academic information system with PDDikti Feeder integration.', ['Laravel', 'Tailwind', 'MySQL']],
  ['edunusa', 'education', 'e-Learning', 'EduNusa LMS + CBT', 'Learning management and computer-based exams for schools, campuses and training centers.', ['Laravel', 'Tailwind', 'MySQL']],
  ['karyahr', 'business', 'HRIS', 'KaryaHR', 'Attendance, leave, overtime, automated payroll and digital payslips.', ['Laravel', 'Alpine.js', 'MySQL']],
  ['mabrurpro', 'business web', 'Travel', 'MabrurPro', 'Umrah & Hajj travel management: pilgrims, documents, installments, departures and agents.', ['Laravel', 'Tailwind', 'MySQL']],
  ['propertipro', 'business', 'Property', 'PropertiPro', 'Property and real estate management: units, contracts, billing and maintenance.', ['Laravel', 'Tailwind', 'MySQL']],
  ['balancepo', 'business', 'Manufacturing', 'BalancePO', 'FIFO lot allocation and purchase order balance tracking with Excel import and export.', ['Laravel', 'Tailwind', 'MySQL']],
  ['stokpro', 'business', 'Inventory', 'StokPro Inventory', 'Multi-role inventory with barcode, multi-warehouse transfers and PDF reports.', ['Laravel', 'Tailwind', 'MySQL']],
  ['kasir-android', 'business apps', 'Mobile App', 'Android Cashier', 'Store cashier app with owner and staff roles, online orders and commissions.', ['Flutter', 'Supabase', 'Android']],
  ['finance', 'business apps', 'Desktop App', 'Finance & Bookkeeping', 'Windows bookkeeping with income, expenses, debts and profit reports.', ['Flutter', 'Supabase', 'Windows']],
  ['stok-sppg', 'business apps', 'Mobile & Desktop', 'Stock & Inventory (SPPG)', 'One codebase for Android and Windows: stock in, out, transfers and stock-take.', ['Flutter', 'Supabase']],
  ['stok-tim', 'business apps', 'Custom · Desktop App', 'Team Warehouse Stock', 'Shared cloud stock system used across several computers.', ['Flutter', 'Supabase']],
  ['gudang-tablet', 'business apps', 'Tablet App', 'Central Warehouse', 'Android tablet app for warehouse stock, store requests and shipments.', ['Flutter', 'Android']],
  ['seafood', 'business apps', 'Custom · Desktop App', 'Seafood Trading Inventory', 'Offline sales notes, debts, remaining stock, daily profit and payroll.', ['Flutter', 'Windows']],
  ['beresstock', 'business apps', 'Mobile App', 'Beresstock Pro', 'Offline inventory for iPhone and Android with barcode scanning.', ['Flutter', 'SQLite', 'iOS']],
  ['gelaran', 'business web', 'Events', 'Gelaran', 'Event management and e-ticketing with QR check-in.', ['Laravel', 'Tailwind', 'MySQL']],
  ['triploka', 'web', 'Travel', 'TripLoka', 'Tour and open trip website with online booking and back office.', ['Laravel', 'Tailwind', 'MySQL']],
  ['wartapro', 'web', 'Media', 'WartaPro', 'News portal with editorial workflow, ad management, analytics and SEO.', ['Laravel', 'Tailwind', 'MySQL']],
  ['kuizo', 'education web', 'e-Learning', 'Kuizo', 'Interactive live quizzes joined by code, link or QR, with leaderboards and certificates.', ['Laravel', 'Tailwind', 'MySQL']],
  ['cbt', 'education', 'School', 'Online Exam (CBT)', 'Computer-based exams over a school LAN, built for about 200 students at once.', ['PHP', 'SQLite']],
  ['indofakta', 'web earlier', 'Earlier Work', 'Indofakta Online', 'Online news portal for publishing and reading daily news.', ['CodeIgniter', 'Tailwind', 'MySQL']],
  ['almega', 'business earlier', 'Earlier Work', 'PT Almega Sejahtera Inventory', 'Inventory and stock-taking application.', ['CodeIgniter', 'Bootstrap', 'MySQL']],
  ['neptune', 'business earlier', 'Earlier Work', 'EL Neptune Laundry ERP', 'ERP application for a laundry company.', ['PHP', 'Bootstrap', 'MySQL']],
  ['asiadream', 'business earlier', 'Earlier Work', 'Asia Dream Mart Transactions', 'Application for recording purchase transactions.', ['PHP', 'Bootstrap', 'MySQL']],
  ['ksm', 'web earlier', 'Earlier Work', 'PT Kreasi Sarana Mandiri', 'Company profile website.', ['PHP', 'Tailwind', 'MySQL']],
  ['reunion', 'web earlier', 'Earlier Work', 'Alumni Reunion Invitation', 'Digital invitation for an SMKN 7 Baleendah reunion.', ['JavaScript', 'Tailwind', 'MySQL']],
];

function projectCard([id, cat, label, name, desc, stack, url]) {
  const link = url
    ? `<a class="project-link" href="${url}" target="_blank" rel="noopener" aria-label="Visit ${name}">Visit website ↗</a>`
    : '';
  return `<article class="project-card" data-cat="${cat}">
    <div class="project-img"><img src="assets/img/p/${id}.webp" alt="${name}" width="960" height="540" loading="lazy"/></div>
    <div class="project-body">
      <span class="project-cat">${label}</span>
      <h3 class="project-name">${name}</h3>
      <p class="project-desc">${desc}</p>
      <div class="project-stack">${stack.map(s => `<span class="stack-tag">${s}</span>`).join('')}</div>
      ${link}
    </div>
  </article>`;
}

// Halaman utama: slider proyek unggulan. Halaman projects.html: semua proyek.
const track = document.getElementById('proj-track');
if (track) track.innerHTML = PROJECTS.slice(0, FEATURED_COUNT).map(projectCard).join('');
const grid = document.getElementById('proj-grid');
if (grid) grid.innerHTML = PROJECTS.map(projectCard).join('');
document.querySelectorAll('.project-total').forEach(el => { el.textContent = PROJECTS.length; });
