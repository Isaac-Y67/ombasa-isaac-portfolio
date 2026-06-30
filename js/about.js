/**
 * ================================================================
 *  OMBASA ISAAC — About Page JS  ·  about.js  v2.0
 *
 *  Contains:
 *    1. Counter animation (stats bar)
 *    2. Skills tab switcher (click + keyboard)
 *    3. Skill bar animation (fills on tab open)
 *    4. Testimonials carousel (auto-play, prev/next, dots, touch, keyboard)
 *    5. Profile image fallback
 *    6. Fact strip micro-interaction
 *    7. Scroll-reveal
 *    8. Smooth anchor scroll
 * ================================================================
 */

'use strict';

/* ──────────────────────────────────────────────────────────────
   UTILITY — run once when element enters viewport
────────────────────────────────────────────────────────────── */
function onceVisible(el, callback, threshold) {
  if (!el) return;
  threshold = threshold || 0.15;

  if (!('IntersectionObserver' in window)) {
    callback(el);
    return;
  }

  var obs = new IntersectionObserver(function(entries) {
    if (entries[0].isIntersecting) {
      callback(el);
      obs.disconnect();
    }
  }, { threshold: threshold });

  obs.observe(el);
  return obs;
}


/* ═══════════════════════════════════════════════════════════════
   1. COUNTER ANIMATION (Stats Bar)
═══════════════════════════════════════════════════════════════ */
(function initCounters() {
  var counters = document.querySelectorAll('.ab-stat-item__n[data-count]');
  if (!counters.length) return;

  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var duration = 1500;
    var startTs = null;

    function step(ts) {
      if (!startTs) startTs = ts;
      var elapsed = ts - startTs;
      var progress = Math.min(elapsed / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  if (!('IntersectionObserver' in window)) {
    counters.forEach(function(el) {
      el.textContent = el.getAttribute('data-count');
    });
    return;
  }

  var triggered = false;
  var statsBar = document.querySelector('.ab-stats-bar');

  onceVisible(statsBar || counters[0], function() {
    if (triggered) return;
    triggered = true;
    counters.forEach(function(el, i) {
      setTimeout(function() { countUp(el); }, i * 80);
    });
  }, 0.3);
})();


/* ═══════════════════════════════════════════════════════════════
   2 & 3. SKILLS TAB SWITCHER + BAR ANIMATION
═══════════════════════════════════════════════════════════════ */
var animatedPanelIds = {};

function animateBarsInPanel(panel) {
  if (!panel || animatedPanelIds[panel.id]) return;
  animatedPanelIds[panel.id] = true;

  var fills = panel.querySelectorAll('.ab-skill-row__fill');
  fills.forEach(function(bar, i) {
    var w = parseFloat(bar.getAttribute('data-width')) || 0;
    setTimeout(function() {
      bar.style.transition = 'width .95s cubic-bezier(.22, .68, 0, 1.2)';
      bar.style.width = w + '%';
    }, i * 90);
  });
}

(function initSkillTabs() {
  var tabs = document.querySelectorAll('.ab-tab');
  var panels = document.querySelectorAll('.ab-panel');
  var tabList = document.querySelector('.ab-tabs');
  if (!tabs.length || !panels.length) return;

  function activateTab(tab) {
    tabs.forEach(function(t) {
      t.classList.remove('ab-tab--active');
      t.setAttribute('aria-selected', 'false');
    });
    panels.forEach(function(p) {
      p.classList.remove('ab-panel--active');
    });

    tab.classList.add('ab-tab--active');
    tab.setAttribute('aria-selected', 'true');

    var panelId = tab.getAttribute('aria-controls');
    var panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;

    panel.classList.add('ab-panel--active');
    animateBarsInPanel(panel);
  }

  tabs.forEach(function(tab) {
    tab.addEventListener('click', function() { activateTab(tab); });
  });

  /* Keyboard arrow navigation */
  if (tabList) {
    tabList.addEventListener('keydown', function(e) {
      var all = Array.from(tabs);
      var idx = all.indexOf(document.activeElement);
      if (idx === -1) return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        var next = all[(idx + 1) % all.length];
        next.focus();
        activateTab(next);
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        var prev = all[(idx - 1 + all.length) % all.length];
        prev.focus();
        activateTab(prev);
      }
      if (e.key === 'Home') { e.preventDefault(); all[0].focus(); activateTab(all[0]); }
      if (e.key === 'End') { e.preventDefault(); var last = all[all.length - 1]; last.focus(); activateTab(last); }
    });
  }

  /* Animate initially active panel when skills section scrolls in */
  var skillsSection = document.getElementById('skills');
  onceVisible(skillsSection, function() {
    var activePanel = document.querySelector('.ab-panel--active');
    if (activePanel) animateBarsInPanel(activePanel);
  }, 0.12);
})();


/* ═══════════════════════════════════════════════════════════════
   4. TESTIMONIALS CAROUSEL
═══════════════════════════════════════════════════════════════ */
(function initTestiCarousel() {
  var track = document.getElementById('testiTrack');
  var prevBtn = document.getElementById('testiPrev');
  var nextBtn = document.getElementById('testiNext');
  var dotsWrap = document.getElementById('testiDots');
  if (!track || !prevBtn || !nextBtn || !dotsWrap) return;

  var cards = Array.from(track.querySelectorAll('.ab-testi-card'));
  var total = cards.length;
  if (!total) return;

  var current = 0;
  var timer = null;
  var swipeX = 0;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Build dots */
  cards.forEach(function(_, i) {
    var dot = document.createElement('button');
    dot.className = 'ab-testi-dot' + (i === 0 ? ' ab-testi-dot--active' : '');
    dot.type = 'button';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', 'Testimonial ' + (i + 1) + ' of ' + total);
    dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    dot.addEventListener('click', function() { goTo(i); resetTimer(); });
    dotsWrap.appendChild(dot);
  });

  var dots = Array.from(dotsWrap.querySelectorAll('.ab-testi-dot'));

  function goTo(index) {
    current = (index + total) % total;
    track.style.transition = 'transform .48s cubic-bezier(.4, 0, .2, 1)';
    track.style.transform = 'translateX(-' + (current * 100) + '%)';

    dots.forEach(function(d, i) {
      var active = i === current;
      d.classList.toggle('ab-testi-dot--active', active);
      d.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  /* Auto-play */
  function startTimer() {
    if (reducedMotion) return;
    timer = setInterval(function() { goTo(current + 1); }, 5000);
  }

  function stopTimer() { clearInterval(timer); timer = null; }

  function resetTimer() { stopTimer(); startTimer(); }

  startTimer();

  prevBtn.addEventListener('click', function() { goTo(current - 1); resetTimer(); });
  nextBtn.addEventListener('click', function() { goTo(current + 1); resetTimer(); });

  /* Pause on hover / focus-within */
  var wrapper = track.closest('.ab-testi__wrap');
  if (wrapper) {
    wrapper.addEventListener('mouseenter', stopTimer);
    wrapper.addEventListener('focusin', stopTimer);
    wrapper.addEventListener('mouseleave', startTimer);
    wrapper.addEventListener('focusout', function(e) {
      if (!wrapper.contains(e.relatedTarget)) startTimer();
    });
  }

  /* Touch swipe */
  track.addEventListener('touchstart', function(e) {
    swipeX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', function(e) {
    var diff = swipeX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) {
      diff > 0 ? goTo(current + 1) : goTo(current - 1);
      resetTimer();
    }
  }, { passive: true });

  /* Keyboard when wrapper focused */
  if (wrapper) {
    wrapper.addEventListener('keydown', function(e) {
      if (e.key === 'ArrowLeft') { goTo(current - 1); resetTimer(); }
      if (e.key === 'ArrowRight') { goTo(current + 1); resetTimer(); }
    });
  }
})();


/* ═══════════════════════════════════════════════════════════════
   5. PROFILE IMAGE FALLBACK
═══════════════════════════════════════════════════════════════ */
(function initImgFallback() {
  var img = document.getElementById('profileImg');
  var fallback = document.getElementById('profileFallback');
  if (!img || !fallback) return;

  img.addEventListener('error', function() {
    img.classList.add('img-error');
    fallback.style.display = 'flex';
  });

  if (img.complete && !img.naturalWidth) {
    img.classList.add('img-error');
    fallback.style.display = 'flex';
  }
})();


/* ═══════════════════════════════════════════════════════════════
   6. FACT STRIP MICRO-INTERACTION
═══════════════════════════════════════════════════════════════ */
(function initFactHover() {
  var facts = document.querySelectorAll('.ab-fact');
  if (!facts.length) return;

  facts.forEach(function(fact) {
    fact.addEventListener('mouseenter', function() {
      fact.style.animation = 'none';
      void fact.offsetWidth;
      fact.style.animation = 'factBounce .45s cubic-bezier(.22, .68, 0, 1.2) both';
    });
    fact.addEventListener('mouseleave', function() {
      fact.style.animation = '';
    });
  });
})();


/* ═══════════════════════════════════════════════════════════════
   7. SCROLL-REVEAL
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

      entry.target.style.transitionDelay = (idx * 100) + 'ms';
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
   8. SMOOTH ANCHOR SCROLL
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