/**
 * ================================================================
 *  OMBASA ISAAC — Blog Page JS  ·  blog.js  v2.2 (FULLY FIXED)
 * ================================================================
 */

'use strict';

var activeFilter = 'all';
var activeSearch = '';

function getCards() {
  return Array.from(document.querySelectorAll('.bl-card'));
}

function applyFilters() {
  var cards = getCards();
  var visible = 0;

  cards.forEach(function(card) {
    var cat = card.getAttribute('data-category') || '';
    var title = (card.getAttribute('data-title') || '').toLowerCase();
    var tags = (card.getAttribute('data-tags') || '').toLowerCase();

    var matchFilter = activeFilter === 'all' || cat === activeFilter;
    var matchSearch = activeSearch === '' ||
      title.includes(activeSearch) ||
      tags.includes(activeSearch);

    if (matchFilter && matchSearch) {
      card.style.display = '';
      card.style.opacity = '0';
      card.style.transform = 'translateY(14px)';
      card.style.transition = 'none';

      (function(el, delay) {
        setTimeout(function() {
          el.style.transition = 'opacity .38s ease, transform .38s ease';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, delay);
      })(card, visible * 55);

      visible++;
    } else {
      card.style.transition = 'opacity .22s ease';
      card.style.opacity = '0';
      setTimeout(function(el) {
        el.style.display = 'none';
      }.bind(null, card), 220);
    }
  });

  var noResults = document.getElementById('blogNoResults');
  if (noResults) noResults.hidden = visible > 0;
}


/* ═══════════════════════════════════════════════════════════════
   1. CATEGORY FILTER TABS
═══════════════════════════════════════════════════════════════ */
(function initFilters() {
  var btns = document.querySelectorAll('.bl-filter');
  if (!btns.length) return;

  btns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      activeFilter = btn.getAttribute('data-filter') || 'all';

      btns.forEach(function(b) {
        b.classList.remove('bl-filter--active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('bl-filter--active');
      btn.setAttribute('aria-selected', 'true');

      applyFilters();
    });
  });

  var resetBtn = document.getElementById('blogResetFilters');
  if (resetBtn) {
    resetBtn.addEventListener('click', function() {
      activeFilter = 'all';
      activeSearch = '';

      btns.forEach(function(b) {
        var isAll = b.getAttribute('data-filter') === 'all';
        b.classList.toggle('bl-filter--active', isAll);
        b.setAttribute('aria-selected', isAll ? 'true' : 'false');
      });

      var input = document.getElementById('blogSearch');
      var clearBtn = document.getElementById('blogSearchClear');
      if (input) input.value = '';
      if (clearBtn) clearBtn.hidden = true;

      applyFilters();
    });
  }
})();


/* ═══════════════════════════════════════════════════════════════
   2. TAG CLOUD SYNC
═══════════════════════════════════════════════════════════════ */
(function initTagCloud() {
  var chips = document.querySelectorAll('.bl-tag-chip');
  if (!chips.length) return;

  chips.forEach(function(chip) {
    chip.addEventListener('click', function() {
      var filter = chip.getAttribute('data-filter') || 'all';

      var matchBtn = document.querySelector('.bl-filter[data-filter="' + filter + '"]');
      if (matchBtn) matchBtn.click();

      var posts = document.getElementById('posts');
      if (posts) {
        var header = document.getElementById('site-header');
        var offset = header ? header.offsetHeight + 16 : 88;
        window.scrollTo({
          top: posts.getBoundingClientRect().top + window.scrollY - offset,
          behavior: 'smooth'
        });
      }
    });
  });
})();


/* ═══════════════════════════════════════════════════════════════
   3. LIVE SEARCH
═══════════════════════════════════════════════════════════════ */
(function initSearch() {
  var input = document.getElementById('blogSearch');
  var clearBtn = document.getElementById('blogSearchClear');
  if (!input) return;

  input.addEventListener('input', function() {
    activeSearch = input.value.trim().toLowerCase();
    if (clearBtn) clearBtn.hidden = activeSearch === '';
    applyFilters();
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', function() {
      input.value = '';
      activeSearch = '';
      clearBtn.hidden = true;
      input.focus();
      applyFilters();
    });
  }
})();


/* ═══════════════════════════════════════════════════════════════
   4. NEWSLETTER FORM
═══════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function() {
  var form = document.getElementById('blogNewsletterForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    e.stopPropagation();

    var emailInput = document.getElementById('subscriberEmail');
    var btn = form.querySelector('.bl-newsletter__btn');
    var info = form.querySelector('.bl-newsletter__info');
    if (!emailInput || !btn) return;

    var val = (emailInput.value || '').trim();
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

    if (!emailOk) {
      emailInput.focus();
      emailInput.style.borderColor = '#e74c3c';
      emailInput.style.boxShadow = '0 0 0 3px rgba(231,76,60,.18)';
      setTimeout(function() {
        emailInput.style.borderColor = '';
        emailInput.style.boxShadow = '';
      }, 1800);

      if (info) {
        var savedInfo = info.innerHTML;
        info.innerHTML = '<i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> Please enter a valid email address.';
        info.style.color = '#e74c3c';
        setTimeout(function() {
          info.innerHTML = savedInfo;
          info.style.color = '';
        }, 2600);
      }
      return;
    }

    var savedBtn = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Subscribed!';
    btn.style.background = '#1a7a60';
    btn.style.pointerEvents = 'none';
    btn.style.transform = 'none';

    emailInput.value = '';
    emailInput.blur();

    if (info) {
      info.innerHTML = '<i class="fa-solid fa-circle-check" aria-hidden="true"></i> You\'re on the list! Welcome aboard.';
      info.style.color = '#00d4aa';
    }

    setTimeout(function() {
      btn.innerHTML = savedBtn;
      btn.style.background = '';
      btn.style.pointerEvents = '';
      btn.style.transform = '';
      if (info) {
        info.innerHTML = '<i class="fa-solid fa-lock" aria-hidden="true"></i> Your email stays private. No selling, no sharing.';
        info.style.color = '';
      }
    }, 3500);
  });
});


/* ═══════════════════════════════════════════════════════════════
   5. COPY POST LINK — FULLY FIXED
   ═══════════════════════════════════════════════════════════════
   The toast only shows when the copy button is CLICKED.
   It does NOT show on page load.
═══════════════════════════════════════════════════════════════ */
(function initCopyLink() {
  var copyBtn = document.getElementById('copyPostLink');
  var toast = document.getElementById('copyToast');
  
  // If toast doesn't exist, create it
  if (!toast) {
    var newToast = document.createElement('div');
    newToast.id = 'copyToast';
    newToast.className = 'bl-toast';
    newToast.setAttribute('role', 'status');
    newToast.setAttribute('aria-live', 'polite');
    newToast.hidden = true;
    newToast.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Link copied!';
    document.body.appendChild(newToast);
    toast = newToast;
  }

  // Ensure toast is hidden on page load
  toast.hidden = true;
  toast.style.display = 'none';

  if (!copyBtn) {
    console.warn('Copy button not found');
    return;
  }

  function showToast() {
    toast.hidden = false;
    toast.style.display = 'flex';
    toast.style.animation = 'none';
    // Force reflow
    void toast.offsetWidth;
    toast.style.animation = 'blToast 2.8s cubic-bezier(.22, .68, 0, 1.2) both';

    setTimeout(function() {
      toast.hidden = true;
      toast.style.display = 'none';
      toast.style.animation = '';
    }, 2800);
  }

  function doCopy(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    var url = window.location.href;

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url)
        .then(showToast)
        .catch(function() { fallback(url); });
    } else {
      fallback(url);
    }
  }

  function fallback(text) {
    var el = document.createElement('textarea');
    el.value = text;
    el.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none;';
    document.body.appendChild(el);
    el.select();
    try { 
      document.execCommand('copy');
      showToast(); 
    } catch (_) {}
    document.body.removeChild(el);
  }

  // Remove any existing listeners by cloning
  var newCopyBtn = copyBtn.cloneNode(true);
  copyBtn.parentNode.replaceChild(newCopyBtn, copyBtn);
  
  newCopyBtn.addEventListener('click', doCopy);
})();


/* ═══════════════════════════════════════════════════════════════
   6. SCROLL-REVEAL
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
   7. SMOOTH ANCHOR SCROLL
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
      var top = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top: top, behavior: 'smooth' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
})();