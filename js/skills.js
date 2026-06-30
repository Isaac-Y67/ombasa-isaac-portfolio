/**
 * ================================================================
 *  OMBASA ISAAC — Skills Page JS  ·  skills.js  v2.0
 *
 *  Contains:
 *    1. Counter animation (stats bar)
 *    2. Skills tab switcher (click + keyboard navigation)
 *    3. Skill bar animation (fills on tab open)
 *    4. Learning bar animation (currently learning section)
 *    5. Scroll-reveal
 *    6. Smooth anchor scroll
 * ================================================================
 */

'use strict';

/* ──────────────────────────────────────────────────────────────
   UTILITY — fire callback once when el enters view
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
  var counters = document.querySelectorAll('.sk-stat-item__n[data-count]');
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

  var bar = document.querySelector('.sk-stats-bar');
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
   2 & 3. SKILLS TAB SWITCHER + BAR ANIMATION
═══════════════════════════════════════════════════════════════ */
var animatedPanelIds = {};

function animatePanelBars(panel) {
  if (!panel || animatedPanelIds[panel.id]) return;
  animatedPanelIds[panel.id] = true;

  var fills = panel.querySelectorAll('.sk-bar-fill');
  fills.forEach(function(bar, i) {
    var w = parseFloat(bar.getAttribute('data-width')) || 0;
    setTimeout(function() {
      bar.style.transition = 'width .95s cubic-bezier(.22, .68, 0, 1.2)';
      bar.style.width = w + '%';
    }, i * 80);
  });
}

(function initTabs() {
  var tabs = document.querySelectorAll('.sk-tab');
  var panels = document.querySelectorAll('.sk-panel');
  var tabList = document.querySelector('.sk-tabs');
  if (!tabs.length || !panels.length) return;

  function activateTab(tab) {
    tabs.forEach(function(t) {
      t.classList.remove('sk-tab--active');
      t.setAttribute('aria-selected', 'false');
    });
    panels.forEach(function(p) {
      p.classList.remove('sk-panel--active');
    });

    tab.classList.add('sk-tab--active');
    tab.setAttribute('aria-selected', 'true');

    var panelId = tab.getAttribute('aria-controls');
    var panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;

    panel.classList.add('sk-panel--active');
    animatePanelBars(panel);
  }

  tabs.forEach(function(tab) {
    tab.addEventListener('click', function() { activateTab(tab); });
  });

  /* Keyboard: Arrow keys, Home, End */
  if (tabList) {
    tabList.addEventListener('keydown', function(e) {
      var all = Array.from(tabs);
      var idx = all.indexOf(document.activeElement);
      if (idx === -1) return;

      var next;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        next = all[(idx + 1) % all.length];
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        next = all[(idx - 1 + all.length) % all.length];
      } else if (e.key === 'Home') {
        next = all[0];
      } else if (e.key === 'End') {
        next = all[all.length - 1];
      }

      if (next) {
        e.preventDefault();
        next.focus();
        activateTab(next);
      }
    });
  }

  /* Animate the initially-active panel when core section scrolls in */
  var coreSection = document.getElementById('core-skills');
  onceVisible(coreSection, function() {
    var active = document.querySelector('.sk-panel--active');
    if (active) animatePanelBars(active);
  }, 0.1);
})();


/* ═══════════════════════════════════════════════════════════════
   4. LEARNING BARS ANIMATION
═══════════════════════════════════════════════════════════════ */
(function initLearningBars() {
  var section = document.getElementById('learning');
  if (!section) return;

  var fired = false;
  onceVisible(section, function() {
    if (fired) return;
    fired = true;

    var fills = section.querySelectorAll('.sk-bar-fill');
    fills.forEach(function(bar, i) {
      var w = parseFloat(bar.getAttribute('data-width')) || 0;
      setTimeout(function() {
        bar.style.transition = 'width .95s cubic-bezier(.22, .68, 0, 1.2)';
        bar.style.width = w + '%';
      }, i * 120);
    });
  }, 0.15);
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

      entry.target.style.transitionDelay = (idx * 95) + 'ms';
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
      var top = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top: top, behavior: 'smooth' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
})();