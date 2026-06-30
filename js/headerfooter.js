/**
 * ================================================================
 *  OMBASA ISAAC — Header & Footer Global JS  ·  v2.2 (FINAL FIXED)
 * ================================================================
 */

'use strict';

/* ──────────────────────────────────────────────────────────────
   DOM REFERENCES
────────────────────────────────────────────────────────────── */
var root = document.documentElement;
var siteHeader = document.getElementById('site-header');
var progressBar = document.getElementById('scrollProgress');
var themeToggleBtn = document.getElementById('themeToggle');
var themeIconEl = document.getElementById('themeIcon');
var hamburgerBtn = document.getElementById('hamburgerBtn');
var mobileNavEl = document.getElementById('mobileNav');
var navOverlayEl = document.getElementById('navOverlay');
var mobileNavClose = document.getElementById('mobileNavClose');
var backToTopBtn = document.getElementById('backToTop');
var copyrightEl = document.getElementById('copyrightYear');
var typewordEl = document.getElementById('typewriterWord');
var copyEmailBtn = document.getElementById('copyEmailBtn');
var copyTooltipEl = document.getElementById('copyTooltip');
var emailDisplayLink = document.getElementById('emailDisplayLink');


/* ═══════════════════════════════════════════════════════════════
   1. COPYRIGHT YEAR
═══════════════════════════════════════════════════════════════ */
function updateCopyright() {
  var el = document.getElementById('copyrightYear');
  if (el) {
    el.textContent = new Date().getFullYear();
  }
}
updateCopyright();


/* ═══════════════════════════════════════════════════════════════
   2. THEME TOGGLE
═══════════════════════════════════════════════════════════════ */
var isDark = localStorage.getItem('oi-theme') !== 'light';

function applyTheme(dark) {
  root.setAttribute('data-theme', dark ? 'dark' : 'light');
  var icon = document.getElementById('themeIcon');
  var btn = document.getElementById('themeToggle');
  if (icon) {
    icon.className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
  if (btn) {
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  localStorage.setItem('oi-theme', dark ? 'dark' : 'light');
}

applyTheme(isDark);

document.addEventListener('click', function(e) {
  var btn = e.target.closest('#themeToggle');
  if (btn) {
    isDark = !isDark;
    applyTheme(isDark);
  }
});


/* ═══════════════════════════════════════════════════════════════
   3. ACTIVE PAGE HIGHLIGHTING
═══════════════════════════════════════════════════════════════ */
function highlightActivePage() {
  var file = window.location.pathname.split('/').pop();
  var slug = file.replace('.html', '') || 'index';

  var links = document.querySelectorAll(
    '[data-page].nav__link, [data-page].mobile-nav__link, [data-page].footer__link'
  );

  links.forEach(function(link) {
    var page = link.getAttribute('data-page');
    if (page === slug) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('is-active');
      link.removeAttribute('aria-current');
    }
  });
}

highlightActivePage();
window.highlightActivePage = highlightActivePage;


/* ═══════════════════════════════════════════════════════════════
   4. SCROLL — progress bar · smart header · back-to-top
═══════════════════════════════════════════════════════════════ */
var lastScrollY = 0;
var rafPending = false;

function handleScroll() {
  var y = window.scrollY;
  var max = document.documentElement.scrollHeight - window.innerHeight;

  var progress = document.getElementById('scrollProgress');
  if (progress) {
    progress.style.width = max > 0 ? ((y / max) * 100).toFixed(2) + '%' : '0%';
  }

  var header = document.getElementById('site-header');
  if (header) {
    header.classList.toggle('scrolled', y > 10);
    if (y > lastScrollY && y > 130) {
      header.classList.add('hide');
    } else {
      header.classList.remove('hide');
    }
  }

  var backBtn = document.getElementById('backToTop');
  if (backBtn) {
    if (y > 420) {
      backBtn.classList.add('visible');
      backBtn.removeAttribute('aria-hidden');
    } else {
      backBtn.classList.remove('visible');
      backBtn.setAttribute('aria-hidden', 'true');
    }
  }

  lastScrollY = y;
  rafPending = false;
}

window.addEventListener('scroll', function() {
  if (!rafPending) {
    requestAnimationFrame(handleScroll);
    rafPending = true;
  }
}, { passive: true });

document.addEventListener('click', function(e) {
  var btn = e.target.closest('#backToTop');
  if (btn) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});


/* ═══════════════════════════════════════════════════════════════
   5. TYPEWRITER
═══════════════════════════════════════════════════════════════ */
var TW_WORDS = [
  'Software Developer',
  'Full-Stack Dev',
  'React Engineer',
  'Node.js Specialist',
  'UI Craftsman',
  'Problem Solver',
  'Open to Hire ✦'
];
var twWord = 0,
  twChar = 0,
  twDel = false;

function startTypewriter() {
  var el = document.getElementById('typewriterWord');
  if (!el) return;

  function typeLoop() {
    var w = TW_WORDS[twWord];
    if (!twDel) {
      el.textContent = w.slice(0, ++twChar);
      if (twChar === w.length) {
        twDel = true;
        setTimeout(typeLoop, 2500);
        return;
      }
    } else {
      el.textContent = w.slice(0, --twChar);
      if (twChar === 0) {
        twDel = false;
        twWord = (twWord + 1) % TW_WORDS.length;
      }
    }
    setTimeout(typeLoop, twDel ? 46 : 92);
  }
  setTimeout(typeLoop, 800);
}

if (document.getElementById('typewriterWord')) {
  startTypewriter();
}
window.startTypewriter = startTypewriter;


/* ═══════════════════════════════════════════════════════════════
   6. COPY EMAIL
═══════════════════════════════════════════════════════════════ */
function showCopyTip() {
  var tooltip = document.getElementById('copyTooltip');
  var btn = document.getElementById('copyEmailBtn');
  if (!tooltip) return;
  tooltip.classList.add('show');
  if (btn) btn.setAttribute('aria-label', 'Copied!');
  setTimeout(function() {
    tooltip.classList.remove('show');
    if (btn) btn.setAttribute('aria-label', 'Copy email address');
  }, 2200);
}

function fallbackCopy(text) {
  var el = document.createElement('textarea');
  el.value = text;
  el.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;';
  document.body.appendChild(el);
  el.select();
  try {
    document.execCommand('copy');
  } catch (_) {}
  document.body.removeChild(el);
}

document.addEventListener('click', function(e) {
  var btn = e.target.closest('#copyEmailBtn');
  if (!btn) return;

  var emailLink = document.getElementById('emailDisplayLink');
  var email = emailLink ? emailLink.textContent.trim() : 'icywriters@gmail.com';

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(email).then(showCopyTip).catch(function() {
      fallbackCopy(email);
      showCopyTip();
    });
  } else {
    fallbackCopy(email);
    showCopyTip();
  }
});


/* ═══════════════════════════════════════════════════════════════
   7. NEWSLETTER FORM
═══════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function() {

  var form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    e.stopPropagation();

    var input = document.getElementById('newsletterEmail');
    var btn = form.querySelector('.newsletter__btn');
    var hint = document.getElementById('newsletter-hint');

    if (!input || !btn) return;

    var val = (input.value || '').trim();
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

    if (!emailOk) {
      input.focus();
      form.style.borderColor = '#e74c3c';
      form.style.boxShadow = '0 0 0 3px rgba(231,76,60,.2)';
      setTimeout(function() {
        form.style.borderColor = '';
        form.style.boxShadow = '';
      }, 1800);

      if (hint) {
        var saved = hint.innerHTML;
        hint.innerHTML = '<i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> Please enter a valid email address.';
        hint.style.color = '#e74c3c';
        setTimeout(function() {
          hint.innerHTML = saved;
          hint.style.color = '';
        }, 2600);
      }
      return;
    }

    var savedBtn = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i><span>Subscribed!</span>';
    btn.style.background = '#1a7a60';
    btn.style.pointerEvents = 'none';
    btn.style.transform = 'none';
    input.value = '';
    input.blur();

    if (hint) {
      hint.innerHTML = '<i class="fa-solid fa-circle-check" aria-hidden="true"></i> You\'re on the list! Watch your inbox.';
      hint.style.color = '#00d4aa';
    }

    setTimeout(function() {
      btn.innerHTML = savedBtn;
      btn.style.background = '';
      btn.style.pointerEvents = '';
      btn.style.transform = '';
      if (hint) {
        hint.innerHTML = '<i class="fa-solid fa-shield-halved" aria-hidden="true"></i> Your email is safe. Unsubscribe anytime.';
        hint.style.color = '';
      }
    }, 3500);
  });

});


/* ═══════════════════════════════════════════════════════════════
   8. SCROLL-REVEAL
═══════════════════════════════════════════════════════════════ */
function initReveal() {
  var items = document.querySelectorAll('.reveal:not(.visible)');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach(function(el) {
      el.classList.add('visible');
    });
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

      entry.target.style.transitionDelay = (idx * 110) + 'ms';
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });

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

document.addEventListener('DOMContentLoaded', initReveal);
window.addEventListener('load', function() {
  setTimeout(initReveal, 150);
});
window.initReveal = initReveal;


/* ═══════════════════════════════════════════════════════════════
   9. SMOOTH ANCHOR SCROLL
═══════════════════════════════════════════════════════════════ */
document.addEventListener('click', function(e) {
  var link = e.target.closest('a[href^="#"]');
  if (!link) return;

  var href = link.getAttribute('href');
  if (!href || href === '#') return;

  var target = document.querySelector(href);
  if (!target) return;

  e.preventDefault();

  var header = document.getElementById('site-header');
  var offset = header ? header.offsetHeight + 16 : 80;
  var top = target.getBoundingClientRect().top + window.scrollY - offset;

  window.scrollTo({ top: top, behavior: 'smooth' });
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
});