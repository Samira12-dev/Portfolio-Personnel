/* ═══════════════════════════════════════════
   DATA
═══════════════════════════════════════════ */
const SKILLS = [
  { name: 'Java / Spring Boot', icon: '☕'  },
  { name: 'HTML & CSS',         icon: '🎨' },
  { name: 'JavaScript',         icon: '⚡' },
  { name: 'MySQL / SQL',        icon: '🗄️' },
  { name: 'Docker',             icon: '🐳' },
  { name: 'Git / GitHub',       icon: '🔗' },
  { name: 'Spring Security',    icon: '🔒'},
  { name: 'Hibernate / JPA',    icon: '🗂️' },
  { name: 'Flyway Migrations',  icon: '🛫' },
  { name: 'CI/CD (GitHub Actions)', icon: '🔄' },
];

const PROJECTS = [
  {
    title: 'HealthCare System',
    emoji: '🏥',
    cat: 'backend',
    desc: 'Système de gestion médicale avec Spring Boot, JWT auth, RBAC granulaire, héritage JPA JOINED. Déployé sur Render avec MySQL Aiven.',
    tags: ['Java', 'Spring Boot', 'MySQL', 'JWT', 'Docker'],
    demo: '#', github: '#',
  },
  {
    title: 'FleetFlow API',
    emoji: '🚗',
    cat: 'backend',
    desc: 'API REST de gestion de flotte avec rôles Chauffeur/Manager/Admin, héritage JPA JOINED, Flyway migrations et Spring Security.',
    tags: ['Spring Boot', 'JPA', 'Flyway', 'Spring Security'],
    demo: '#', github: '#',
  },
  {
    title: 'AI Portfolio Builder',
    emoji: '🤖',
    cat: 'ai',
    desc: 'Générateur de CV intelligent multi-modèles (Anthropic, OpenAI, Gemini) avec Spring Boot, MapStruct et Thymeleaf frontend.',
    tags: ['Java', 'AI', 'Thymeleaf', 'MapStruct', 'Anthropic'],
    demo: '#', github: '#',
  },
  {
    title: 'Citizen IA',
    emoji: '🏙️',
    cat: 'ai',
    desc: "Application Smart City permettant aux citoyens de signaler des problèmes urbains via une interface intuitive et intelligente.",
    tags: ['HTML', 'CSS', 'JavaScript', 'AI'],
    demo: '#', github: '#',
  },
  {
    title: 'Dashboard Analytics',
    emoji: '📊',
    cat: 'web',
    desc: 'Tableau de bord interactif pour visualiser les données et les statistiques en temps réel avec des graphiques dynamiques.',
    tags: ['React', 'Node.js', 'MongoDB'],
    demo: '#', github: '#',
  },
  {
    title: 'E-Commerce Store',
    emoji: '🛒',
    cat: 'web',
    desc: 'Site e-commerce moderne avec panier, paiement sécurisé et gestion des produits. Interface responsive et intuitive.',
    tags: ['PHP', 'MySQL', 'JavaScript'],
    demo: '#', github: '#',
  },
];

/* ═══════════════════════════════════════════
   RENDER SKILLS
function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  if (!grid) return;

  grid.innerHTML = SKILLS.map(s => `
    <div class="skill-card reveal">
      <div class="skill-top">
        <div class="skill-name">
          <span class="skill-icon">${s.icon}</span>
          ${s.name}
        </div>
      </div>
    </div>
  `).join('');

  observeReveal();
}

/* ═══════════════════════════════════════════
   RENDER PROJECTS
═══════════════════════════════════════════ */
function renderProjects(filter = 'all') {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const list = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.cat === filter);

  grid.innerHTML = list.map(p => `
    <div class="proj-card reveal" data-cat="${p.cat}">
      <div class="proj-thumb">
        ${p.emoji}
        <span class="proj-cat-badge">${p.cat.toUpperCase()}</span>
      </div>
      <div class="proj-body">
        <div class="proj-title">${p.title}</div>
        <div class="proj-desc">${p.desc}</div>
        <div class="proj-tags">
          ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="proj-links">
          <a href="${p.demo}"   class="proj-link">↗ Live Demo</a>
          <a href="${p.github}" class="proj-link">🐱 GitHub</a>
        </div>
      </div>
    </div>
  `).join('');

  observeReveal();
}

/* ═══════════════════════════════════════════
   FILTER BUTTONS
═══════════════════════════════════════════ */
function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });
  });
}

/* ═══════════════════════════════════════════
   INTERSECTION OBSERVER — reveal + skill bars
═══════════════════════════════════════════ */
let revealObserver;

function observeReveal() {
  if (revealObserver) revealObserver.disconnect();

  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add('visible');

      // Animate skill bar if present
      const fill = entry.target.querySelector('.skill-fill');
      if (fill) {
        // Small delay so CSS transition fires after paint
        requestAnimationFrame(() => {
          fill.style.width = fill.dataset.pct + '%';
        });
      }

      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
    revealObserver.observe(el);
  });
}

/* ═══════════════════════════════════════════
   ACTIVE NAV LINK ON SCROLL
═══════════════════════════════════════════ */
function initNavHighlight() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-a');
  const navHeight = document.getElementById('navbar')?.offsetHeight ?? 64;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: `-${navHeight}px 0px -55% 0px` });

  sections.forEach(s => io.observe(s));
}

/* ═══════════════════════════════════════════
   BACK TO TOP
═══════════════════════════════════════════ */
function initBackTop() {
  const btn = document.getElementById('backTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 450);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ═══════════════════════════════════════════
   DARK / LIGHT THEME TOGGLE
═══════════════════════════════════════════ */
function initTheme() {
  const btn  = document.getElementById('themeToggle');
  const html = document.documentElement;
  if (!btn) return;

  // Persist across page load
  const saved = localStorage.getItem('theme');
  if (saved) {
    html.dataset.theme = saved;
    btn.textContent = saved === 'dark' ? '🌙' : '☀️';
  }

  btn.addEventListener('click', () => {
    const isDark = html.dataset.theme === 'dark';
    html.dataset.theme = isDark ? 'light' : 'dark';
    btn.textContent    = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', html.dataset.theme);
  });
}

/* ═══════════════════════════════════════════
   HAMBURGER / MOBILE MENU
═══════════════════════════════════════════ */
function initHamburger() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileNav');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
    // Animate bars
    const [b1, b2, b3] = btn.querySelectorAll('span');
    if (menu.classList.contains('open')) {
      b1.style.transform = 'translateY(7px) rotate(45deg)';
      b2.style.opacity   = '0';
      b3.style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      [b1, b2, b3].forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
    }
  });
}

function closeMob() {
  const menu = document.getElementById('mobileNav');
  const btn  = document.getElementById('hamburger');
  if (menu) menu.classList.remove('open');
  if (btn) {
    btn.querySelectorAll('span').forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
  }
}
// Expose globally for onclick in HTML
window.closeMob = closeMob;

/* ═══════════════════════════════════════════
   FORM VALIDATION
═══════════════════════════════════════════ */
function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  function validate(wrapId, inputEl, check) {
    const wrap = document.getElementById(wrapId);
    if (!wrap) return true;
    const ok = check(inputEl.value.trim());
    wrap.classList.toggle('err', !ok);
    return ok;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name  = document.getElementById('fname');
    const email = document.getElementById('femail');
    const msg   = document.getElementById('fmsg');

    const ok1 = validate('wrapName',  name,  v => v.length >= 2);
    const ok2 = validate('wrapEmail', email, v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
    const ok3 = validate('wrapMsg',   msg,   v => v.length >= 10);

    if (ok1 && ok2 && ok3) {
      const success = document.getElementById('formSuccess');
      if (success) {
        success.style.display = 'block';
        form.reset();
        setTimeout(() => { success.style.display = 'none'; }, 5000);
      }
    }
  });

  // Clear error on input
  ['fname', 'femail', 'fmsg'].forEach((id, i) => {
    const wraps = ['wrapName', 'wrapEmail', 'wrapMsg'];
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        document.getElementById(wraps[i])?.classList.remove('err');
      });
    }
  });
}

/* ═══════════════════════════════════════════
   NAVBAR SCROLL EFFECT
═══════════════════════════════════════════ */
function initNavbarScroll() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 20
      ? '0 4px 24px rgba(0,0,0,0.3)'
      : 'none';
  }, { passive: true });
}

/* ═══════════════════════════════════════════
   INIT
═══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  renderSkills();
  renderProjects('all');
  initFilters();
  initNavHighlight();
  initBackTop();
  initTheme();
  initHamburger();
  initForm();
  initNavbarScroll();
  observeReveal();
});