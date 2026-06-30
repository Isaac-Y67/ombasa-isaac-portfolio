/**
 * ================================================================
 *  OMBASA ISAAC — Homepage JS  ·  index.js  v2.0
 *
 *  Contains:
 *    1. Counter animation (hero stats)
 *    2. Project filter tabs
 *    3. Skill bar animation
 *    4. Testimonials carousel
 *    5. Smooth anchor scroll (in-page)
 *    6. Scroll-reveal (section elements)
 * ================================================================
 */

'use strict';

/* ═══════════════════════════════════════════════════════════════
   1. COUNTER ANIMATION
═══════════════════════════════════════════════════════════════ */
(function initCounters() {
  var counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var duration = 1400;
    var start = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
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

  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function(el) {
    obs.observe(el);
  });
})();


/* ═══════════════════════════════════════════════════════════════
   2. PROJECT FILTER TABS
═══════════════════════════════════════════════════════════════ */
(function initProjectFilters() {
  var filterBtns = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('.project-card');
  if (!filterBtns.length || !cards.length) return;

  function applyFilter(filter) {
    var visible = 0;

    cards.forEach(function(card) {
      var cat = card.getAttribute('data-category') || '';
      var matches = filter === 'all' || cat === filter;

      if (matches) {
        card.style.display = '';
        card.style.opacity = '0';
        card.style.transform = 'translateY(16px)';
        setTimeout(function() {
          card.style.transition = 'opacity .4s ease, transform .4s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, visible * 70);
        visible++;
      } else {
        card.style.transition = 'opacity .25s ease';
        card.style.opacity = '0';
        setTimeout(function() {
          card.style.display = 'none';
        }, 250);
      }
    });
  }

  filterBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      filterBtns.forEach(function(b) {
        b.classList.remove('filter-btn--active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('filter-btn--active');
      btn.setAttribute('aria-selected', 'true');

      applyFilter(btn.getAttribute('data-filter') || 'all');
    });
  });
})();


/* ═══════════════════════════════════════════════════════════════
   3. SKILL BAR ANIMATION
═══════════════════════════════════════════════════════════════ */
(function initSkillBars() {
  var container = document.querySelector('.skill-bars');
  var bars = document.querySelectorAll('.skill-bar__fill');
  if (!container || !bars.length) return;

  var animated = false;

  function animateBars() {
    if (animated) return;
    animated = true;
    bars.forEach(function(bar, i) {
      var target = bar.getAttribute('data-width') || '0';
      setTimeout(function() {
        bar.style.transition = 'width .9s cubic-bezier(.22, .68, 0, 1.2)';
        bar.style.width = target + '%';
      }, i * 120);
    });
  }

  if (!('IntersectionObserver' in window)) {
    animateBars();
    return;
  }

  var obs = new IntersectionObserver(function(entries) {
    if (entries[0].isIntersecting) {
      animateBars();
      obs.disconnect();
    }
  }, { threshold: 0.2 });

  obs.observe(container);
})();


/* ═══════════════════════════════════════════════════════════════
   4. TESTIMONIALS CAROUSEL
═══════════════════════════════════════════════════════════════ */
(function initTestimonials() {
  var track = document.getElementById('testiTrack');
  var prevBtn = document.getElementById('testiPrev');
  var nextBtn = document.getElementById('testiNext');
  var dotsWrap = document.getElementById('testiDots');
  if (!track || !prevBtn || !nextBtn || !dotsWrap) return;

  var cards = Array.from(track.querySelectorAll('.testi-card'));
  var total = cards.length;
  var current = 0;
  var timer = null;
  var touchStartX = 0;

  cards.forEach(function(_, i) {
    var dot = document.createElement('button');
    dot.className = 'testi__dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', 'Go to testimonial ' + (i + 1));
    dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    dot.setAttribute('type', 'button');
    dot.addEventListener('click', function() {
      goTo(i);
    });
    dotsWrap.appendChild(dot);
  });

  var dots = Array.from(dotsWrap.querySelectorAll('.testi__dot'));

  function goTo(index) {
    current = (index + total) % total;
    track.style.transition = 'transform .45s cubic-bezier(.4, 0, .2, 1)';
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    dots.forEach(function(d, i) {
      d.classList.toggle('active', i === current);
      d.setAttribute('aria-selected', i === current ? 'true' : 'false');
    });
    prevBtn.disabled = false;
    nextBtn.disabled = false;
  }

  goTo(0);

  prevBtn.addEventListener('click', function() {
    goTo(current - 1);
    resetTimer();
  });
  nextBtn.addEventListener('click', function() {
    goTo(current + 1);
    resetTimer();
  });

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function startTimer() {
    if (reducedMotion) return;
    timer = setInterval(function() {
      goTo(current + 1);
    }, 5000);
  }

  function resetTimer() {
    clearInterval(timer);
    startTimer();
  }

  startTimer();

  var wrapper = track.closest('.testi__track-wrap');
  if (wrapper) {
    wrapper.addEventListener('mouseenter', function() {
      clearInterval(timer);
    });
    wrapper.addEventListener('focusin', function() {
      clearInterval(timer);
    });
    wrapper.addEventListener('mouseleave', startTimer);
    wrapper.addEventListener('focusout', function(e) {
      if (!wrapper.contains(e.relatedTarget)) startTimer();
    });
  }

  track.addEventListener('touchstart', function(e) {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', function(e) {
    var diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? goTo(current + 1) : goTo(current - 1);
      resetTimer();
    }
  }, { passive: true });

  if (wrapper) {
    wrapper.addEventListener('keydown', function(e) {
      if (e.key === 'ArrowLeft') {
        goTo(current - 1);
        resetTimer();
      }
      if (e.key === 'ArrowRight') {
        goTo(current + 1);
        resetTimer();
      }
    });
  }
})();


/* ═══════════════════════════════════════════════════════════════
   5. SMOOTH SCROLL (in-page anchor links)
═══════════════════════════════════════════════════════════════ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      var target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      var header = document.getElementById('site-header');
      var offset = header ? header.offsetHeight + 16 : 80;
      var top = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top: top, behavior: 'smooth' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
})();


/* ═══════════════════════════════════════════════════════════════
   6. SCROLL-REVEAL (section elements)
═══════════════════════════════════════════════════════════════ */
function revealMainSection() {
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

      entry.target.style.transitionDelay = (idx * 100) + 'ms';
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });

  items.forEach(function(el) {
    var rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.style.transitionDelay = '0ms';
      el.classList.add('visible');
    } else {
      observer.observe(el);
    }
  });
}

document.addEventListener('DOMContentLoaded', revealMainSection);
window.addEventListener('load', function() {
  setTimeout(revealMainSection, 150);
});