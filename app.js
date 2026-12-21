const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navLinks');

const competitionDetails = {
  tryout: {
    title: 'Try Out Event',
    desc: 'Kegiatan Try Out Event PRASASTI#11 KEMAS UNS bertujuan membantu siswa SMA/SMK/MA dan Gap Year mempersiapkan diri masuk Perguruan Tinggi Negeri secara offline dengan sistem CBT, dilengkapi Expo Kampus, Food Bazaar, Pembahasan Soal, Games, Awarding, dan Guest Star.',
    details: [
      ['Hari, Tanggal', 'Minggu, 18 Januari 2026'],
      ['Biaya', 'Rp30.000'],
      ['Tempat', 'SMA Negeri 1 Sukoharjo'],
      ['CP', 'Amifa (0882003533360)']
    ]
  },
  futsal: {
    title: 'Futsal Competition',
    desc: 'Turnamen futsal antar SMA/SMK/MA dan SMP/MTs sederajat se-Solo Raya yang bertujuan mengembangkan minat bakat serta menumbuhkan semangat kompetitif dan sportivitas generasi muda.',
    details: [
      ['Hari, Tanggal', 'Sabtu, 24 Januari – Minggu, 25 Januari 2026'],
      ['Tempat', 'GOR Bung Karno Sukoharjo'],
      ['Biaya', 'SMA: Rp450.000 / team | SMP: Rp400.000 / team'],
      ['CP', 'Cahyo (088216534905)']
    ]
  },
  pes: {
    title: 'PES Competition',
    desc: 'Turnamen eFootball / PES PRASASTI#11 KEMAS UNS sebagai ajang pembuktian kemampuan dan strategi pemain tingkat regional untuk memperebutkan juara 1, 2, 3, serta Most Valuable Player (MVP).',
    details: [
      ['Hari, Tanggal', 'Sabtu, 31 Januari 2026'],
      ['Tempat', 'Lokananta'],
      ['Biaya', 'Presale 1: 60K | Presale 2: 70K'],
      ['CP', 'Nasywa (081327644181)']
    ]
  },
  adc: {
    title: 'Acoustic & Dance',
    desc: 'Ajang kompetisi Acoustic dan Dance PRASASTI#11 KEMAS UNS bagi masyarakat umum berusia 15–25 tahun se-Eks Karesidenan Surakarta untuk menunjukkan potensi di bidang seni musik dan seni tari.',
    details: [
      ['Hari, Tanggal', 'Sabtu, 31 Januari 2026'],
      ['Waktu', '08.30 WIB – Selesai'],
      ['Tempat', 'Atrium NEO Solo Grand Mall'],
      ['Biaya', 'Acoustic: Rp110.000 | Dance: Rp125.000'],
      ['CP', 'Yunib (085747264162)']
    ]
  }
};

function navigateTo(pageId, pushHash = false) {
  const validPage = ['home', 'competition', 'about', 'contact'].includes(pageId) ? pageId : 'home';
  const targetId = `page-${validPage}`;
  const targetPage = document.getElementById(targetId);
  if (!targetPage) return;

  pages.forEach((p) => p.classList.remove('active'));
  targetPage.classList.add('active');

  navLinks.forEach((link) => {
    const isActive = link.dataset.page === validPage;
    link.classList.toggle('active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  if (pushHash && window.location.hash !== `#${validPage}`) {
    history.pushState(null, '', `#${validPage}`);
  }

  navMenu.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('click', (e) => {
  const pageTrigger = e.target.closest('[data-page]');
  if (pageTrigger) {
    e.preventDefault();
    navigateTo(pageTrigger.dataset.page, true);
    return;
  }

  // Close mobile menu when clicking outside
  if (navMenu.classList.contains('open') && !e.target.closest('#navLinks') && !e.target.closest('#navToggle')) {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

window.addEventListener('hashchange', () => {
  const hash = window.location.hash.replace('#', '');
  navigateTo(hash || 'home', false);
});

// Toast helper
const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
}

// Copy phone numbers on click
document.querySelectorAll('.cp-phone').forEach((el) => {
  el.style.cursor = 'pointer';
  el.title = 'Klik untuk menyalin nomor';
  el.addEventListener('click', () => {
    const num = el.textContent.trim();
    if (navigator.clipboard && !num.includes('xxx')) {
      navigator.clipboard.writeText(num).then(() => showToast(`Nomor ${num} disalin!`));
    }
  });
});

// Scroll progress & Back to Top
const scrollProgress = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (scrollProgress) scrollProgress.style.width = `${progress}%`;
  if (backToTop) backToTop.classList.toggle('visible', scrollTop > 280);
}, { passive: true });

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Close modal or mobile menu on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (modal.classList.contains('open')) closeModal();
    if (navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  }
});

navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Modal logic
const modal = document.getElementById('detailModal');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalDesc = document.getElementById('modalDesc');
const modalClose = document.getElementById('modalClose');

let lastFocusedElement = null;

document.querySelectorAll('[data-detail]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const info = competitionDetails[btn.dataset.detail];
    if (!info) return;
    lastFocusedElement = document.activeElement;
    modalTitle.textContent = info.title;
    modalMeta.innerHTML = '';
    modalDesc.innerHTML = `
      <p style="margin-bottom: 14px;">${info.desc}</p>
      <div style="display:flex;flex-direction:column;gap:6px;font-size:0.9rem;color:#374151;background:#fff8ed;padding:12px 14px;border-radius:10px;">
        ${info.details.map(([k, v]) => `<div><strong style="color:#d24e01;">${k}:</strong> ${v}</div>`).join('')}
      </div>
    `;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    modalClose.focus();
  });
});

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.getElementById('modalRegisterBtn').addEventListener('click', closeModal);

// Handle initial hash
const initialHash = window.location.hash.replace('#', '');
if (['home', 'competition', 'about', 'contact'].includes(initialHash)) {
  navigateTo(initialHash);
}
