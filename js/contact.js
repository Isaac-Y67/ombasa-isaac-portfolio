/**
 * ================================================================
 *  OMBASA ISAAC — Contact Page JS  ·  contact.js  v2.3 (FULLY FIXED)
 * ================================================================
 */

'use strict';

/* ═══════════════════════════════════════════════════════════════
   1. CONTACT FORM — FULLY FIXED
   - "Sending..." only shows when button is clicked AND form is valid
   - Privacy checkbox is REQUIRED
   - Proper button state management
═══════════════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function() {
  var form = document.getElementById('contact-form');
  var submitBtn = document.getElementById('ct-submit-btn');
  var statusEl = document.getElementById('form-status');
  
  // If elements don't exist, exit
  if (!form || !submitBtn || !statusEl) {
    console.warn('Contact form elements not found');
    return;
  }

  // Set initial button state to IDLE
  setButtonState('idle');

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function field(id) { return document.getElementById(id); }

  function showError(inputId, errorId, msg) {
    var input = field(inputId);
    var err = field(errorId);
    if (input) input.classList.add('is-error');
    if (err) err.textContent = msg;
    return false;
  }

  function clearError(inputId, errorId) {
    var input = field(inputId);
    var err = field(errorId);
    if (input) input.classList.remove('is-error');
    if (err) err.textContent = '';
  }

  function validateForm() {
    var valid = true;

    var nameVal = (field('ct-name') ? field('ct-name').value : '').trim();
    if (!nameVal) {
      showError('ct-name', 'name-error', 'Please enter your name.');
      valid = false;
    } else {
      clearError('ct-name', 'name-error');
    }

    var emailVal = (field('ct-email') ? field('ct-email').value : '').trim();
    if (!emailVal || !EMAIL_RE.test(emailVal)) {
      showError('ct-email', 'email-error', 'Please enter a valid email address.');
      valid = false;
    } else {
      clearError('ct-email', 'email-error');
    }

    var subjectVal = (field('ct-subject') ? field('ct-subject').value : '').trim();
    if (!subjectVal) {
      showError('ct-subject', 'subject-error', 'Please enter a subject.');
      valid = false;
    } else {
      clearError('ct-subject', 'subject-error');
    }

    var messageVal = (field('ct-message') ? field('ct-message').value : '').trim();
    if (!messageVal || messageVal.length < 10) {
      showError('ct-message', 'message-error', 'Please write at least 10 characters.');
      valid = false;
    } else {
      clearError('ct-message', 'message-error');
    }

    // ═══════════════════════════════════════
    // PRIVACY CHECKBOX — REQUIRED
    // ═══════════════════════════════════════
    var privacyChecked = field('ct-privacy') ? field('ct-privacy').checked : false;
    var privacyError = field('privacy-error');
    
    if (!privacyChecked) {
      if (privacyError) {
        privacyError.textContent = '⚠️ Please accept the privacy policy to continue.';
        privacyError.style.color = '#e74c3c';
      }
      var checkbox = field('ct-privacy');
      if (checkbox) {
        checkbox.style.outline = '2px solid #e74c3c';
        checkbox.style.outlineOffset = '2px';
        setTimeout(function() {
          checkbox.style.outline = '';
          checkbox.style.outlineOffset = '';
        }, 3000);
      }
      valid = false;
    } else {
      if (privacyError) {
        privacyError.textContent = '';
        privacyError.style.color = '';
      }
    }

    return valid;
  }

  // ── Set button state ──
  function setButtonState(state) {
    // state: 'idle', 'sending', 'success', 'error'
    submitBtn.disabled = state === 'sending';
    
    if (state === 'idle') {
      submitBtn.innerHTML = '<span class="ct-submit__text"><i class="fa-solid fa-paper-plane" aria-hidden="true"></i> Send Message</span>';
      submitBtn.style.background = '#00d4aa';
      submitBtn.style.cursor = 'pointer';
      submitBtn.style.opacity = '1';
    } else if (state === 'sending') {
      submitBtn.innerHTML = '<span class="ct-submit__loading"><i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i> Sending…</span>';
      submitBtn.style.background = '#00d4aa';
      submitBtn.style.cursor = 'wait';
      submitBtn.style.opacity = '0.8';
    } else if (state === 'success') {
      submitBtn.innerHTML = '<span class="ct-submit__text"><i class="fa-solid fa-check" aria-hidden="true"></i> Sent!</span>';
      submitBtn.style.background = '#1a7a60';
      submitBtn.style.cursor = 'default';
      submitBtn.style.opacity = '1';
      setTimeout(function() {
        setButtonState('idle');
      }, 3000);
    } else if (state === 'error') {
      submitBtn.innerHTML = '<span class="ct-submit__text"><i class="fa-solid fa-xmark" aria-hidden="true"></i> Try Again</span>';
      submitBtn.style.background = '#e74c3c';
      submitBtn.style.cursor = 'pointer';
      submitBtn.style.opacity = '1';
      setTimeout(function() {
        setButtonState('idle');
      }, 3000);
    }
  }

  function showStatus(type, html) {
    statusEl.className = 'ct-form__status ct-form__status--' + type;
    statusEl.innerHTML = html;
    statusEl.hidden = false;
    statusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function hideStatus() {
    statusEl.hidden = true;
    statusEl.innerHTML = '';
    statusEl.className = 'ct-form__status';
  }

  // ── Submit handler ──
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    hideStatus();

    // Validate form first
    if (!validateForm()) {
      // If validation fails, ensure button is in idle state
      setButtonState('idle');
      return;
    }

    // Only show sending state AFTER validation passes
    setButtonState('sending');

    var data = new FormData(form);

    fetch(form.getAttribute('action'), {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    })
    .then(function(res) {
      if (res.ok) {
        form.reset();
        var charCount = document.getElementById('char-count');
        if (charCount) charCount.textContent = '0 / 1000';
        
        setButtonState('success');
        showStatus('success',
          '<i class="fa-solid fa-circle-check" aria-hidden="true"></i> ' +
          '✅ Message sent! Thank you — I\'ll get back to you within 24 hours.'
        );
        
        var privErr = field('privacy-error');
        if (privErr) privErr.textContent = '';
        
        setTimeout(function() {
          hideStatus();
        }, 5000);
      } else {
        setButtonState('error');
        res.json().then(function(data) {
          var msg = (data && data.errors) ?
            data.errors.map(function(e) { return e.message; }).join(', ') :
            'Something went wrong. Please try again.';
          showStatus('error', '<i class="fa-solid fa-circle-xmark" aria-hidden="true"></i> ' + msg);
        }).catch(function() {
          showStatus('error',
            '<i class="fa-solid fa-circle-xmark" aria-hidden="true"></i> ' +
            'Something went wrong. Please try again.'
          );
        });
      }
    })
    .catch(function() {
      setButtonState('error');
      showStatus('error',
        '<i class="fa-solid fa-wifi" aria-hidden="true"></i> ' +
        'Network error. Please check your connection and try again.'
      );
    });
  });

  // ── Live error clearing ──
  var fields = [
    { input: 'ct-name', error: 'name-error' },
    { input: 'ct-email', error: 'email-error' },
    { input: 'ct-subject', error: 'subject-error' },
    { input: 'ct-message', error: 'message-error' }
  ];
  fields.forEach(function(f) {
    var el = field(f.input);
    if (el) {
      el.addEventListener('input', function() { 
        clearError(f.input, f.error); 
      });
    }
  });
  
  var privEl = field('ct-privacy');
  if (privEl) {
    privEl.addEventListener('change', function() {
      var e = field('privacy-error');
      if (e) {
        e.textContent = '';
        e.style.color = '';
      }
      privEl.style.outline = '';
      privEl.style.outlineOffset = '';
    });
  }
});


/* ═══════════════════════════════════════════════════════════════
   2. CHARACTER COUNTER
═══════════════════════════════════════════════════════════════ */
(function initCharCounter() {
  var textarea = document.getElementById('ct-message');
  var counter = document.getElementById('char-count');
  var MAX = 1000;
  if (!textarea || !counter) return;

  textarea.addEventListener('input', function() {
    var len = textarea.value.length;
    counter.textContent = len + ' / ' + MAX;

    if (len > MAX) {
      counter.style.color = '#e74c3c';
    } else if (len > MAX * 0.8) {
      counter.style.color = '#c9a84c';
    } else {
      counter.style.color = '';
    }

    if (len > MAX) {
      textarea.value = textarea.value.slice(0, MAX);
      counter.textContent = MAX + ' / ' + MAX;
    }
  });
})();


/* ═══════════════════════════════════════════════════════════════
   3. COPY BUTTONS
═══════════════════════════════════════════════════════════════ */
(function initCopyBtns() {
  var toast = document.getElementById('ct-toast');
  
  if (!toast) {
    var newToast = document.createElement('div');
    newToast.id = 'ct-toast';
    newToast.className = 'ct-toast';
    newToast.setAttribute('role', 'status');
    newToast.setAttribute('aria-live', 'polite');
    newToast.hidden = true;
    newToast.style.display = 'none';
    newToast.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Copied!';
    document.body.appendChild(newToast);
    toast = newToast;
  }

  toast.hidden = true;
  toast.style.display = 'none';

  function showToast() {
    toast.hidden = false;
    toast.style.display = 'flex';
    toast.style.animation = 'none';
    void toast.offsetWidth;
    toast.style.animation = 'ctToast 2.4s cubic-bezier(.22, .68, 0, 1.2) both';
    
    setTimeout(function() {
      toast.hidden = true;
      toast.style.display = 'none';
      toast.style.animation = '';
    }, 2500);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(showToast).catch(function() { fallback(text); });
    } else {
      fallback(text);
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

  document.querySelectorAll('.ct-copy-btn').forEach(function(btn) {
    var newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
    
    newBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      var text = newBtn.getAttribute('data-copy');
      if (text) copyText(text);
    });
  });
})();


/* ═══════════════════════════════════════════════════════════════
   4. FAQ ACCORDION
═══════════════════════════════════════════════════════════════ */
(function initFAQ() {
  var items = Array.from(document.querySelectorAll('.ct-faq-item'));
  if (!items.length) return;

  function closeAll() {
    items.forEach(function(item) {
      item.classList.remove('is-open');
      var btn = item.querySelector('.ct-faq-item__q');
      var ans = item.querySelector('.ct-faq-item__a');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      if (ans) ans.hidden = true;
    });
  }

  function openItem(item) {
    item.classList.add('is-open');
    var btn = item.querySelector('.ct-faq-item__q');
    var ans = item.querySelector('.ct-faq-item__a');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    if (ans) ans.hidden = false;
  }

  items.forEach(function(item, idx) {
    var btn = item.querySelector('.ct-faq-item__q');
    if (!btn) return;

    btn.addEventListener('click', function() {
      var isOpen = item.classList.contains('is-open');
      closeAll();
      if (!isOpen) openItem(item);
    });

    btn.addEventListener('keydown', function(e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        var next = items[(idx + 1) % items.length];
        if (next) next.querySelector('.ct-faq-item__q').focus();
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        var prev = items[(idx - 1 + items.length) % items.length];
        if (prev) prev.querySelector('.ct-faq-item__q').focus();
      }
    });
  });
})();


/* ═══════════════════════════════════════════════════════════════
   5. SCROLL-REVEAL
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
   6. SMOOTH ANCHOR SCROLL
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