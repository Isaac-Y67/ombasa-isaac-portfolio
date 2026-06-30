/**
 * ================================================================
 *  OMBASA ISAAC — Projects Page JS  ·  projects.js  v2.0
 *
 *  Contains:
 *    1. Counter animation (stats bar)
 *    2. Project filter tabs (category filter)
 *    3. Hero chip sync (chips sync with filter tabs)
 *    4. Search (live search by title/tags)
 *    5. Sort (newest/oldest/A-Z)
 *    6. View toggle (grid ↔ list)
 *    7. No-results state
 *    8. Project detail modal
 *    9. GitHub contribution graph
 *    10. GitHub stat counters
 *    11. Scroll-reveal
 *    12. Smooth anchor scroll
 * ================================================================
 */

'use strict';

/* ──────────────────────────────────────────────────────────────
   PROJECT DATA — Single source of truth for modal content
────────────────────────────────────────────────────────────── */
var PROJECT_DATA = {
  chatbot: {
    icon: 'fa-solid fa-robot',
    bg: 'linear-gradient(140deg,#061610 0%,#0a2018 100%)',
    cat: 'AI / ML',
    title: 'AI Conversational Chatbot',
    desc: 'A production-grade conversational AI assistant powered by Python, NLP pipelines, and the OpenAI API. Supports multi-turn context, intent detection, entity extraction, sentiment analysis, and seamless REST API integration. Built to handle 1,000+ concurrent conversations with sub-200ms response times, rate limiting, and abuse prevention.',
    tags: ['Python', 'FastAPI', 'OpenAI API', 'NLP', 'Redis', 'Docker', 'PostgreSQL'],
    demo: '#',
    code: 'https://github.com/Isaac-Y67'
  },
  taskmanager: {
    icon: 'fa-solid fa-list-check',
    bg: 'linear-gradient(140deg,#060c1a 0%,#0a1428 100%)',
    cat: 'Web Dev',
    title: 'Task Management App',
    desc: 'Full-stack Kanban board application with drag-and-drop functionality, user authentication via JWT, real-time updates using WebSockets, and full team collaboration features. Supports multiple boards, labels, due dates, file attachments, and comment threads.',
    tags: ['React', 'Node.js', 'MongoDB', 'WebSockets', 'JWT', 'Tailwind CSS'],
    demo: '#',
    code: 'https://github.com/Isaac-Y67'
  },
  mlpredictor: {
    icon: 'fa-solid fa-chart-line',
    bg: 'linear-gradient(140deg,#061612 0%,#081a14 100%)',
    cat: 'AI / ML',
    title: 'ML Price Predictor',
    desc: 'Machine learning model for housing price prediction using multiple regression algorithms including Linear Regression, Random Forest, and Gradient Boosting. Includes comprehensive feature engineering, cross-validation, and interactive Plotly visualisations for exploring predictions.',
    tags: ['Python', 'scikit-learn', 'Pandas', 'NumPy', 'Plotly', 'Jupyter'],
    demo: '#',
    code: 'https://github.com/Isaac-Y67'
  },
  portfolio: {
    icon: 'fa-solid fa-code',
    bg: 'linear-gradient(140deg,#060e1e 0%,#0c1630 100%)',
    cat: 'Web Dev',
    title: 'Developer Portfolio',
    desc: 'Fully responsive personal portfolio website built from scratch without any frameworks. Features dark/light theme toggle with localStorage persistence, typewriter animations, scroll-reveal effects, mobile-first design, and WCAG AA accessibility compliance.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Animations', 'Responsive Design'],
    demo: '#',
    code: 'https://github.com/Isaac-Y67'
  },
  password: {
    icon: 'fa-solid fa-lock',
    bg: 'linear-gradient(140deg,#140c04 0%,#1e1008 100%)',
    cat: 'Security',
    title: 'Password Manager',
    desc: 'Secure CLI and web-based password manager with AES-256 encryption for stored credentials, bcrypt master password hashing, clipboard integration, and an optional Flask web interface. Supports import/export, password generation, and breach checking via the HaveIBeenPwned API.',
    tags: ['Python', 'Flask', 'AES-256', 'bcrypt', 'SQLite', 'Click CLI'],
    demo: '#',
    code: 'https://github.com/Isaac-Y67'
  },
  weather: {
    icon: 'fa-solid fa-cloud-sun',
    bg: 'linear-gradient(140deg,#060c1c 0%,#081422 100%)',
    cat: 'Web Dev',
    title: 'Weather Dashboard',
    desc: 'Real-time weather dashboard using the OpenWeather API with geolocation support, animated weather condition icons, hourly and 5-day forecasts, temperature unit switching, and persistent location favourites. Fully offline-capable with service worker caching.',
    tags: ['JavaScript', 'OpenWeather API', 'CSS3', 'Service Worker', 'Geolocation'],
    demo: '#',
    code: 'https://github.com/Isaac-Y67'
  },
  ecommerce: {
    icon: 'fa-solid fa-store',
    bg: 'linear-gradient(140deg,#060e14 0%,#0a161e 100%)',
    cat: 'Web Dev',
    title: 'E-Commerce Platform',
    desc: 'Full-featured e-commerce platform with Stripe Checkout integration, product inventory management, order tracking with email notifications, customer accounts, admin dashboard with analytics, and a headless CMS for content management. Launched with 500+ users.',
    tags: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind CSS', 'Prisma', 'Vercel'],
    demo: '#',
    code: 'https://github.com/Isaac-Y67'
  },
  scanner: {
    icon: 'fa-solid fa-network-wired',
    bg: 'linear-gradient(140deg,#0c0c04 0%,#161408 100%)',
    cat: 'Security',
    title: 'Network Port Scanner',
    desc: 'CLI-based network scanner for port discovery, service banner grabbing, OS fingerprinting, and basic vulnerability fingerprinting using Python raw sockets and python-nmap. Generates JSON and HTML reports and supports CIDR range scanning.',
    tags: ['Python', 'Nmap', 'Sockets', 'CLI', 'Networking', 'JSON Reports'],
    demo: null,
    code: 'https://github.com/Isaac-Y67'
  },
  cicd: {
    icon: 'fa-solid fa-infinity',
    bg: 'linear-gradient(140deg,#060e10 0%,#0a1418 100%)',
    cat: 'DevOps',
    title: 'CI/CD Pipeline Template',
    desc: 'Production-ready GitHub Actions workflow template featuring automated unit and integration testing, Docker image build and push to ECR, zero-downtime rolling deployment to AWS EC2 via SSH, Slack notifications, and environment-specific config management.',
    tags: ['GitHub Actions', 'Docker', 'AWS ECR', 'AWS EC2', 'YAML', 'Shell'],
    demo: null,
    code: 'https://github.com/Isaac-Y67'
  },
  studytracker: {
    icon: 'fa-solid fa-mobile-screen',
    bg: 'linear-gradient(140deg,#08060e 0%,#10091a 100%)',
    cat: 'Mobile',
    title: 'Study Tracker App',
    desc: 'Cross-platform mobile application for tracking study sessions, setting daily and weekly goals, and visualising learning progress with charts and streaks. Includes a Pomodoro timer, subject tagging, and cloud sync via MongoDB Atlas.',
    tags: ['React Native', 'Expo', 'MongoDB', 'Node.js', 'Redux', 'iOS/Android'],
    demo: '#',
    code: 'https://github.com/Isaac-Y67'
  },
  blogapi: {
    icon: 'fa-solid fa-plug',
    bg: 'linear-gradient(140deg,#060e0e 0%,#0a1414 100%)',
    cat: 'Web Dev',
    title: 'RESTful Blog API',
    desc: 'Production-ready REST API with JWT and refresh token authentication, role-based access control, input validation with Joi, rate limiting, pagination, full-text search, image upload to S3, and comprehensive Swagger/OpenAPI documentation.',
    tags: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'AWS S3', 'Swagger'],
    demo: '#',
    code: 'https://github.com/Isaac-Y67'
  },
  quiz: {
    icon: 'fa-solid fa-circle-question',
    bg: 'linear-gradient(140deg,#0a0608 0%,#140a10 100%)',
    cat: 'Web Dev',
    title: 'Quiz & Learning Platform',
    desc: 'Interactive quiz platform with gamification elements including points, badges, leaderboards, and timed challenges. Built with React and Firebase Realtime Database for live score updates. Supports custom quiz creation, multiple question types, and performance analytics.',
    tags: ['React', 'Firebase', 'JavaScript', 'Gamification', 'CSS3'],
    demo: '#',
    code: 'https://github.com/Isaac-Y67'
  }
};


/* ──────────────────────────────────────────────────────────────
   UTILITY — run callback once when element enters viewport
────────────────────────────────────────────────────────────── */
function onceVisible(el, cb, threshold) {
  if (!el) return;
  if (!('IntersectionObserver' in window)) { cb(); return; }
  var obs = new IntersectionObserver(function(entries) {
    if (entries[0].isIntersecting) { cb(); obs.disconnect(); }
  }, { threshold: threshold || 0.15 });
  obs.observe(el);
}


/* ═══════════════════════════════════════════════════════════════
   1. COUNTER ANIMATION (Stats Bar)
═══════════════════════════════════════════════════════════════ */
(function initCounters() {
  var counters = document.querySelectorAll('.pj-stat__n[data-count]');
  if (!counters.length) return;

  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var dur = 1400;
    var start = null;

    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  var bar = document.querySelector('.pj-stats-bar');
  var fired = false;
  onceVisible(bar || counters[0], function() {
    if (fired) return;
    fired = true;
    counters.forEach(function(el, i) {
      setTimeout(function() { countUp(el); }, i * 80);
    });
  }, 0.3);
})();


/* ═══════════════════════════════════════════════════════════════
   2 & 3. FILTER TABS + HERO CHIP SYNC
═══════════════════════════════════════════════════════════════ */
var activeFilter = 'all';
var activeSearch = '';
var activeSort = 'newest';

function getCards() {
  return Array.from(document.querySelectorAll('.pj-card'));
}

function applyVisibility() {
  var cards = getCards();
  var visible = 0;

  cards.forEach(function(card, idx) {
    var cat = card.getAttribute('data-category') || '';
    var title = (card.getAttribute('data-title') || '').toLowerCase();
    var tags = (card.getAttribute('data-tags') || '').toLowerCase();

    var matchFilter = activeFilter === 'all' || cat === activeFilter;
    var matchSearch = activeSearch === '' ||
      title.includes(activeSearch) ||
      tags.includes(activeSearch);

    if (matchFilter && matchSearch) {
      card.style.display = '';
      card.style.order = '';
      card.style.opacity = '0';
      card.style.transform = 'translateY(12px)';
      card.style.transition = 'none';
      setTimeout(function() {
        card.style.transition = 'opacity .38s ease, transform .38s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, visible * 55);
      visible++;
    } else {
      card.style.transition = 'opacity .22s ease';
      card.style.opacity = '0';
      setTimeout(function() { card.style.display = 'none'; }, 220);
    }
  });

  var noResults = document.getElementById('noResults');
  if (noResults) noResults.hidden = visible > 0;

  return visible;
}

function applySortOrder() {
  var grid = document.getElementById('projectsGrid');
  if (!grid) return;
  var cards = getCards().filter(function(c) { return c.style.display !== 'none'; });

  cards.sort(function(a, b) {
    if (activeSort === 'newest') return parseInt(b.getAttribute('data-year')) - parseInt(a.getAttribute('data-year'));
    if (activeSort === 'oldest') return parseInt(a.getAttribute('data-year')) - parseInt(b.getAttribute('data-year'));
    if (activeSort === 'az') return (a.getAttribute('data-title') || '').localeCompare(b.getAttribute('data-title') || '');
    return 0;
  });
  cards.forEach(function(c) { grid.appendChild(c); });
}

/* Filter tab click */
(function initFilters() {
  var btns = document.querySelectorAll('.pj-filter');
  if (!btns.length) return;

  btns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      activeFilter = btn.getAttribute('data-filter') || 'all';

      btns.forEach(function(b) {
        b.classList.remove('pj-filter--active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('pj-filter--active');
      btn.setAttribute('aria-selected', 'true');

      document.querySelectorAll('.pj-chip').forEach(function(chip) {
        chip.classList.toggle('pj-chip--active', chip.getAttribute('data-filter') === activeFilter);
      });

      applyVisibility();
      applySortOrder();
    });
  });

  /* Hero chips → filter */
  document.querySelectorAll('.pj-chip').forEach(function(chip) {
    chip.addEventListener('click', function() {
      var f = chip.getAttribute('data-filter') || 'all';
      var btn = document.querySelector('.pj-filter[data-filter="' + f + '"]');
      if (btn) btn.click();
      var grid = document.getElementById('projects-grid');
      if (grid) {
        var header = document.getElementById('site-header');
        var offset = header ? header.offsetHeight + 16 : 88;
        window.scrollTo({ top: grid.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
      }
    });
  });
})();


/* ═══════════════════════════════════════════════════════════════
   4. LIVE SEARCH
═══════════════════════════════════════════════════════════════ */
(function initSearch() {
  var input = document.getElementById('projectSearch');
  var clearBtn = document.getElementById('searchClear');
  var resetBtn = document.getElementById('resetFilters');
  if (!input) return;

  input.addEventListener('input', function() {
    activeSearch = input.value.trim().toLowerCase();
    if (clearBtn) clearBtn.hidden = activeSearch === '';
    applyVisibility();
    applySortOrder();
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', function() {
      input.value = '';
      activeSearch = '';
      clearBtn.hidden = true;
      input.focus();
      applyVisibility();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', function() {
      var allBtn = document.querySelector('.pj-filter[data-filter="all"]');
      if (allBtn) allBtn.click();
      if (input) { input.value = '';
        activeSearch = ''; }
      if (clearBtn) clearBtn.hidden = true;
      applyVisibility();
    });
  }
})();


/* ═══════════════════════════════════════════════════════════════
   5. SORT
═══════════════════════════════════════════════════════════════ */
(function initSort() {
  var sel = document.getElementById('projectSort');
  if (!sel) return;
  sel.addEventListener('change', function() {
    activeSort = sel.value;
    applySortOrder();
  });
})();


/* ═══════════════════════════════════════════════════════════════
   6. VIEW TOGGLE (grid ↔ list)
═══════════════════════════════════════════════════════════════ */
(function initViewToggle() {
  var gridBtn = document.getElementById('viewGrid');
  var listBtn = document.getElementById('viewList');
  var grid = document.getElementById('projectsGrid');
  if (!gridBtn || !listBtn || !grid) return;

  gridBtn.addEventListener('click', function() {
    grid.classList.remove('pj-grid--list');
    gridBtn.classList.add('pj-view-btn--active');
    gridBtn.setAttribute('aria-pressed', 'true');
    listBtn.classList.remove('pj-view-btn--active');
    listBtn.setAttribute('aria-pressed', 'false');
  });

  listBtn.addEventListener('click', function() {
    grid.classList.add('pj-grid--list');
    listBtn.classList.add('pj-view-btn--active');
    listBtn.setAttribute('aria-pressed', 'true');
    gridBtn.classList.remove('pj-view-btn--active');
    gridBtn.setAttribute('aria-pressed', 'false');
  });
})();


/* ═══════════════════════════════════════════════════════════════
   7. PROJECT DETAIL MODAL
═══════════════════════════════════════════════════════════════ */
(function initModal() {
  var modal = document.getElementById('pj-modal');
  var backdrop = document.getElementById('modalBackdrop');
  var closeBtn = document.getElementById('modalClose');
  var content = document.getElementById('modalContent');
  if (!modal || !content) return;

  function openModal(projectKey) {
    var data = PROJECT_DATA[projectKey];
    if (!data) return;

    var tagsHTML = data.tags.map(function(t) {
      return '<span class="pj-modal__tag">' + t + '</span>';
    }).join('');

    var actionsHTML = '';
    if (data.demo) {
      actionsHTML += '<a href="' + data.demo + '" class="pj-cta-primary" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Live Demo</a>';
    }
    if (data.code) {
      actionsHTML += '<a href="' + data.code + '" class="pj-cta-ghost" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github" aria-hidden="true"></i> Source Code</a>';
    }

    content.innerHTML =
      '<div class="pj-modal__preview" style="background:' + data.bg + '">' +
      '<div class="pj-modal__preview-grid"></div>' +
      '<i class="' + data.icon + '" aria-hidden="true"></i>' +
      '</div>' +
      '<p class="pj-modal__cat">' + data.cat + '</p>' +
      '<h3 class="pj-modal__title">' + data.title + '</h3>' +
      '<p class="pj-modal__desc">' + data.desc + '</p>' +
      '<div class="pj-modal__tags">' + tagsHTML + '</div>' +
      '<div class="pj-modal__actions">' + actionsHTML + '</div>';

    modal.removeAttribute('aria-hidden');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';

    setTimeout(function() {
      if (closeBtn) closeBtn.focus();
    }, 50);
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* Open via "Details" links */
  document.addEventListener('click', function(e) {
    var link = e.target.closest('.pj-card__more');
    if (!link) return;
    e.preventDefault();
    var key = link.getAttribute('data-project');
    if (key) openModal(key);
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  modal.addEventListener('keydown', function(e) {
    if (e.key !== 'Tab' || !modal.classList.contains('open')) return;
    var focusable = Array.from(modal.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(function(el) { return el.offsetParent !== null; });
    if (!focusable.length) return;
    var first = focusable[0],
      last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault();
      last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault();
      first.focus(); }
  });
})();


/* ═══════════════════════════════════════════════════════════════
   8. GITHUB CONTRIBUTION GRAPH
═══════════════════════════════════════════════════════════════ */
(function buildContribGraph() {
  var graph = document.getElementById('contribGraph');
  if (!graph) return;

  var WEEKS = 52;
  var DAYS = 7;

  function randLevel() {
    var r = Math.random();
    if (r < .45) return 0;
    if (r < .68) return 1;
    if (r < .82) return 2;
    if (r < .93) return 3;
    if (r < .98) return 4;
    return 5;
  }

  var fragment = document.createDocumentFragment();

  for (var w = 0; w < WEEKS; w++) {
    var week = document.createElement('div');
    week.className = 'pj-contrib-week';

    for (var d = 0; d < DAYS; d++) {
      var cell = document.createElement('div');
      var level = randLevel();
      cell.className = 'pj-contrib-cell' + (level > 0 ? ' pj-contrib-cell--' + level : '');
      cell.setAttribute('aria-label', level > 0 ? level + ' contributions' : 'No contributions');

      cell.style.opacity = '0';
      cell.style.transform = 'scale(0)';
      (function(el, delay) {
        setTimeout(function() {
          el.style.transition = 'opacity .3s ease, transform .3s cubic-bezier(.22, .68, 0, 1.2)';
          el.style.opacity = '1';
          el.style.transform = 'scale(1)';
        }, delay);
      })(cell, (w * 7 + d) * 4);

      week.appendChild(cell);
    }
    fragment.appendChild(week);
  }

  graph.appendChild(fragment);

  var cells = graph.querySelectorAll('.pj-contrib-cell');
  var fired = false;
  onceVisible(graph, function() {
    if (fired) return;
    fired = true;
    cells.forEach(function(cell, i) {
      setTimeout(function() {
        cell.style.transition = 'opacity .3s ease, transform .3s cubic-bezier(.22, .68, 0, 1.2)';
        cell.style.opacity = '1';
        cell.style.transform = 'scale(1)';
      }, i * 3);
    });
  }, 0.1);
})();


/* ═══════════════════════════════════════════════════════════════
   9. GITHUB SECTION STAT COUNTERS
═══════════════════════════════════════════════════════════════ */
(function initGithubCounters() {
  var counters = document.querySelectorAll('.pj-github__card-n[data-count]');
  if (!counters.length) return;

  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var dur = 1600;
    var start = null;

    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  var section = document.getElementById('github');
  var fired = false;
  onceVisible(section || counters[0], function() {
    if (fired) return;
    fired = true;
    counters.forEach(function(el, i) {
      setTimeout(function() { countUp(el); }, i * 100);
    });
  }, 0.2);
})();


/* ═══════════════════════════════════════════════════════════════
   10. SCROLL-REVEAL
═══════════════════════════════════════════════════════════════ */
function runReveal() {
  var items = document.querySelectorAll('.reveal:not(.visible)');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach(function(el) { el.classList.add('visible'); });
    return;
  }

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;
      var parent = entry.target.parentElement;
      var siblings = parent ? Array.from(parent.children).filter(function(c) {
        return c.classList.contains('reveal');
      }) : [];
      var idx = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = (idx * 90) + 'ms';
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });

  items.forEach(function(el) {
    var r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) {
      el.style.transitionDelay = '0ms';
      el.classList.add('visible');
    } else {
      observer.observe(el);
    }
  });
}

document.addEventListener('DOMContentLoaded', runReveal);
window.addEventListener('load', function() { setTimeout(runReveal, 160); });


/* ═══════════════════════════════════════════════════════════════
   11. SMOOTH ANCHOR SCROLL
═══════════════════════════════════════════════════════════════ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      var href = link.getAttribute('href');
      if (!href || href === '#') return;
      var target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      var header = document.getElementById('site-header');
      var offset = header ? header.offsetHeight + 16 : 88;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
})();