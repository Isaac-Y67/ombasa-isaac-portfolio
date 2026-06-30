/**
 * ================================================================
 *  OMBASA ISAAC — Component Loader  ·  v2.3 (FIXED)
 * ================================================================
 */

'use strict';

(function loadComponents() {

  console.log('🔄 Loading components...');

  var isContactPage = window.location.pathname.includes('contact.html');
  var headerPath = isContactPage ?
    'components/contact-header.html' :
    'components/header.html';
  var footerPath = isContactPage ?
    'components/contact-footer.html' :
    'components/footer.html';

  function insertComponent(containerId, path, callback) {
    var container = document.getElementById(containerId);
    if (!container) {
      console.warn('⚠️ Container #' + containerId + ' not found');
      return;
    }

    fetch(path + '?v=' + Date.now())
      .then(function(response) {
        if (!response.ok) {
          throw new Error('HTTP ' + response.status);
        }
        return response.text();
      })
      .then(function(html) {
        container.innerHTML = html;
        if (callback) callback();
      })
      .catch(function(error) {
        console.error('❌ Error loading:', path, error);
        container.innerHTML = '<div style="padding:1rem;text-align:center;color:#e74c3c;font-size:.8rem;">⚠️ Failed to load component</div>';
      });
  }

  // Load header
  insertComponent('header-container', headerPath, function() {
    console.log('✅ Header loaded');
    if (typeof initHeader === 'function') {
      initHeader();
    }
    if (typeof window.highlightActivePage === 'function') {
      setTimeout(window.highlightActivePage, 50);
    }
  });

  // Load footer
  insertComponent('footer-container', footerPath, function() {
    console.log('✅ Footer loaded');
    if (typeof initFooter === 'function') {
      initFooter();
    }
    if (typeof window.highlightActivePage === 'function') {
      setTimeout(window.highlightActivePage, 50);
    }
  });

})();


/**
 * Header initialization
 */
function initHeader() {
  console.log('🔧 initHeader() called');

  // --- THEME TOGGLE ---
  var themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    var newToggle = themeToggle.cloneNode(true);
    themeToggle.parentNode.replaceChild(newToggle, themeToggle);
    newToggle.addEventListener('click', function() {
      var root = document.documentElement;
      var isDark = root.getAttribute('data-theme') !== 'light';
      root.setAttribute('data-theme', isDark ? 'light' : 'dark');
      var icon = newToggle.querySelector('i');
      if (icon) {
        icon.className = isDark ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
      }
      localStorage.setItem('oi-theme', isDark ? 'light' : 'dark');
    });
  }

  // --- HAMBURGER MENU ---
  var hamburger = document.getElementById('hamburgerBtn');
  var mobileNav = document.getElementById('mobileNav');
  var overlay = document.getElementById('navOverlay');
  var closeBtn = document.getElementById('mobileNavClose');

  if (hamburger) {
    var newHamburger = hamburger.cloneNode(true);
    hamburger.parentNode.replaceChild(newHamburger, hamburger);
    hamburger = newHamburger;

    hamburger.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      var nav = document.getElementById('mobileNav');
      var ov = document.getElementById('navOverlay');
      var isOpen = nav && nav.classList.contains('open');

      if (isOpen) {
        if (nav) nav.classList.remove('open');
        if (ov) ov.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      } else {
        if (nav) nav.classList.add('open');
        if (ov) ov.classList.add('open');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
      }
    });
  }

  if (closeBtn) {
    var newClose = closeBtn.cloneNode(true);
    closeBtn.parentNode.replaceChild(newClose, closeBtn);
    closeBtn = newClose;

    closeBtn.addEventListener('click', function() {
      var nav = document.getElementById('mobileNav');
      var ov = document.getElementById('navOverlay');
      var ham = document.getElementById('hamburgerBtn');
      if (nav) nav.classList.remove('open');
      if (ov) ov.classList.remove('open');
      if (ham) ham.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  }

  if (overlay) {
    var newOverlay = overlay.cloneNode(true);
    overlay.parentNode.replaceChild(newOverlay, overlay);
    overlay = newOverlay;

    overlay.addEventListener('click', function() {
      var nav = document.getElementById('mobileNav');
      var ham = document.getElementById('hamburgerBtn');
      if (nav) nav.classList.remove('open');
      overlay.classList.remove('open');
      if (ham) ham.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  }

  if (mobileNav) {
    var navLinks = mobileNav.querySelectorAll('.mobile-nav__link, .mobile-nav__cta');
    navLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        var nav = document.getElementById('mobileNav');
        var ov = document.getElementById('navOverlay');
        var ham = document.getElementById('hamburgerBtn');
        if (nav) nav.classList.remove('open');
        if (ov) ov.classList.remove('open');
        if (ham) ham.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      var nav = document.getElementById('mobileNav');
      var ov = document.getElementById('navOverlay');
      var ham = document.getElementById('hamburgerBtn');
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (ov) ov.classList.remove('open');
        if (ham) ham.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    }
  });

  // Typewriter
  if (document.getElementById('typewriterWord') && !window.location.pathname.includes('contact.html')) {
    if (typeof window.startTypewriter === 'function') {
      window.startTypewriter();
    }
  }

  if (typeof window.initReveal === 'function') {
    setTimeout(window.initReveal, 200);
  }
}


/**
 * Typewriter initialization
 */
function startTypewriter() {
  var el = document.getElementById('typewriterWord');
  if (!el) return;

  var words = [
    'Software Developer',
    'Full-Stack Dev',
    'React Engineer',
    'Node.js Specialist',
    'UI Craftsman',
    'Problem Solver',
    'Open to Hire ✦'
  ];
  var wordIndex = 0,
    charIndex = 0,
    isDeleting = false;

  function typeLoop() {
    var currentWord = words[wordIndex];

    if (!isDeleting) {
      el.textContent = currentWord.slice(0, ++charIndex);
      if (charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeLoop, 2500);
        return;
      }
    } else {
      el.textContent = currentWord.slice(0, --charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }
    setTimeout(typeLoop, isDeleting ? 46 : 92);
  }

  setTimeout(typeLoop, 800);
}
window.startTypewriter = startTypewriter;


/**
 * Footer initialization
 */
function initFooter() {
  console.log('🔧 initFooter() called');

  // Copyright year
  var copyrightEl = document.getElementById('copyrightYear');
  if (copyrightEl) {
    copyrightEl.textContent = new Date().getFullYear();
  }

  // Copy email
  var copyBtn = document.getElementById('copyEmailBtn');
  var emailLink = document.getElementById('emailDisplayLink');
  if (copyBtn && emailLink) {
    var newCopyBtn = copyBtn.cloneNode(true);
    copyBtn.parentNode.replaceChild(newCopyBtn, copyBtn);

    newCopyBtn.addEventListener('click', function() {
      var email = emailLink.textContent.trim();
      var tooltip = newCopyBtn.querySelector('.footer__copy-tip');

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(function() {
          if (tooltip) tooltip.classList.add('show');
          setTimeout(function() {
            if (tooltip) tooltip.classList.remove('show');
          }, 2200);
        }).catch(function() {
          fallbackCopy(email);
        });
      } else {
        fallbackCopy(email);
      }
    });
  }

  // Newsletter
  var form = document.getElementById('newsletterForm');
  if (form) {
    var newForm = form.cloneNode(true);
    form.parentNode.replaceChild(newForm, form);

    newForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var input = document.getElementById('newsletterEmail');
      var btn = newForm.querySelector('.newsletter__btn');
      var hint = document.getElementById('newsletter-hint');

      if (!input || !btn) return;

      var val = input.value.trim();
      var isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

      if (!isValid) {
        input.focus();
        newForm.style.borderColor = '#e74c3c';
        newForm.style.boxShadow = '0 0 0 3px rgba(231,76,60,.2)';
        setTimeout(function() {
          newForm.style.borderColor = '';
          newForm.style.boxShadow = '';
        }, 1800);
        if (hint) {
          hint.innerHTML = '<i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> Please enter a valid email address.';
          hint.style.color = '#e74c3c';
          setTimeout(function() {
            hint.innerHTML = '<i class="fa-solid fa-shield-halved" aria-hidden="true"></i> Your email is safe. Unsubscribe anytime.';
            hint.style.color = '';
          }, 2600);
        }
        return;
      }

      var savedBtn = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i><span>Subscribed!</span>';
      btn.style.background = '#1a7a60';
      btn.style.pointerEvents = 'none';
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
        if (hint) {
          hint.innerHTML = '<i class="fa-solid fa-shield-halved" aria-hidden="true"></i> Your email is safe. Unsubscribe anytime.';
          hint.style.color = '';
        }
      }, 3500);
    });
  }

  // Back to top
  var backBtn = document.getElementById('backToTop');
  if (backBtn) {
    var newBackBtn = backBtn.cloneNode(true);
    backBtn.parentNode.replaceChild(newBackBtn, backBtn);

    newBackBtn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', function() {
      if (window.scrollY > 420) {
        newBackBtn.classList.add('visible');
        newBackBtn.removeAttribute('aria-hidden');
      } else {
        newBackBtn.classList.remove('visible');
        newBackBtn.setAttribute('aria-hidden', 'true');
      }
    });
  }

  if (typeof window.initReveal === 'function') {
    setTimeout(window.initReveal, 200);
  }
}


/**
 * Fallback copy method
 */
function fallbackCopy(text) {
  var el = document.createElement('textarea');
  el.value = text;
  el.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;';
  document.body.appendChild(el);
  el.select();
  try {
    document.execCommand('copy');
    var copyBtn = document.getElementById('copyEmailBtn');
    if (copyBtn) {
      var tooltip = copyBtn.querySelector('.footer__copy-tip');
      if (tooltip) {
        tooltip.classList.add('show');
        setTimeout(function() {
          tooltip.classList.remove('show');
        }, 2200);
      }
    }
  } catch (e) {}
  document.body.removeChild(el);
}