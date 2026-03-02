/* ============================================
   HOTEL WILHELM — Main JS (Premium 2026)
   Smooth • Animated • Interactive
   ============================================ */
(function () {
  'use strict';

  /* ---------- DOM Ready ---------- */
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    pageLoader();
    scrollProgressBar();
    headerScroll();
    mobileMenu();
    scrollReveal();
    counterAnimation();
    testimonialSlider();
    galleryDragScroll();
    galleryFilter();
    lightbox();
    pricingTabs();
    contactForm();
    backToTop();
    parallaxImages();
    langSwitcherDropdown();
    cursorFollower();
    magneticButtons();
    tiltCards();
  }

  /* ---------- Page Loader ---------- */
  function pageLoader() {
    const loader = document.querySelector('.page-loader');
    if (!loader) return;
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('loaded'), 400);
      setTimeout(() => { if (loader.parentNode) loader.parentNode.removeChild(loader); }, 1200);
    });
  }

  /* ---------- Scroll Progress Bar ---------- */
  function scrollProgressBar() {
    const bar = document.querySelector('.scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = (scrollTop / scrollHeight) * 100;
      bar.style.width = progress + '%';
    }, { passive: true });
  }

  /* ---------- Header Scroll ---------- */
  function headerScroll() {
    const header = document.querySelector('.header');
    if (!header) return;
    function check() {
      header.classList.toggle('scrolled', window.scrollY > 40);
    }
    window.addEventListener('scroll', check, { passive: true });
    check();
  }

  /* ---------- Mobile Menu ---------- */
  function mobileMenu() {
    const btn = document.querySelector('.hamburger');
    const menu = document.querySelector('.mobile-menu');
    if (!btn || !menu) return;
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      menu.classList.toggle('open');
      document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
    });
    menu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        btn.classList.remove('active');
        menu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- Scroll Reveal (enhanced with stagger) ---------- */
  function scrollReveal() {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-rotate');
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('active');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    els.forEach(el => io.observe(el));
  }

  /* ---------- Counter Animation ---------- */
  function counterAnimation() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCount(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => io.observe(c));

    function animateCount(el) {
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const duration = 2000;
      const start = performance.now();
      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        el.textContent = prefix + Math.floor(target * eased) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
  }

  /* ---------- Testimonial Slider ---------- */
  function testimonialSlider() {
    const wrap = document.querySelector('.testimonials-wrap');
    if (!wrap) return;
    const slides = wrap.querySelectorAll('.testimonial-slide');
    const dots = wrap.querySelectorAll('.testimonial-dot');
    if (!slides.length) return;
    let current = 0;
    let timer;

    function show(idx) {
      slides.forEach(s => s.classList.remove('active'));
      dots.forEach(d => d.classList.remove('active'));
      slides[idx].classList.add('active');
      if (dots[idx]) dots[idx].classList.add('active');
      current = idx;
    }

    function next() {
      show((current + 1) % slides.length);
    }

    function startAuto() {
      clearInterval(timer);
      timer = setInterval(next, 5000);
    }

    dots.forEach((d, i) => {
      d.addEventListener('click', () => { show(i); startAuto(); });
    });

    show(0);
    startAuto();
  }

  /* ---------- Gallery Drag Scroll ---------- */
  function galleryDragScroll() {
    const scroller = document.querySelector('.gallery-scroll');
    if (!scroller) return;
    let isDown = false, startX, scrollLeft;

    scroller.addEventListener('mousedown', e => {
      isDown = true; scroller.style.cursor = 'grabbing';
      startX = e.pageX - scroller.offsetLeft;
      scrollLeft = scroller.scrollLeft;
    });
    scroller.addEventListener('mouseleave', () => { isDown = false; scroller.style.cursor = 'grab'; });
    scroller.addEventListener('mouseup', () => { isDown = false; scroller.style.cursor = 'grab'; });
    scroller.addEventListener('mousemove', e => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - scroller.offsetLeft;
      scroller.scrollLeft = scrollLeft - (x - startX) * 1.5;
    });
  }

  /* ---------- Gallery Filter (animated, masonry-compatible) ---------- */
  function galleryFilter() {
    // Support both class names for compatibility
    const btns = document.querySelectorAll('.gallery-filter');
    const grid = document.querySelector('.gallery-grid');
    if (!btns.length || !grid) return;
    const items = grid.querySelectorAll('.gallery-item');
    if (!items.length) return;

    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        items.forEach((item, i) => {
          const cat = item.dataset.category;
          if (filter === 'all' || cat === filter) {
            item.classList.remove('hiding');
            item.classList.add('showing');
            item.style.display = '';
            item.style.animationDelay = (i * 0.04) + 's';
          } else {
            item.classList.remove('showing');
            item.classList.add('hiding');
            setTimeout(() => {
              if (item.classList.contains('hiding')) {
                item.style.display = 'none';
              }
            }, 350);
          }
        });
      });
    });
  }

  /* ---------- Lightbox ---------- */
  function lightbox() {
    const lb = document.querySelector('.lightbox');
    if (!lb) return;
    const img = lb.querySelector('.lightbox-img');
    const caption = lb.querySelector('.lightbox-caption');
    const counter = lb.querySelector('.lightbox-counter');
    const closeBtns = lb.querySelectorAll('.lightbox-close');
    const prevBtn = lb.querySelector('.lightbox-prev');
    const nextBtn = lb.querySelector('.lightbox-next');
    let items = [];
    let idx = 0;

    function open(list, startIdx) {
      items = list;
      idx = startIdx;
      show();
      lb.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    function close() {
      lb.classList.remove('active');
      document.body.style.overflow = '';
    }
    function show() {
      const item = items[idx];
      if (img) {
        img.style.opacity = '0';
        img.style.transform = 'scale(0.85)';
        setTimeout(() => {
          img.src = item.src;
          img.style.opacity = '1';
          img.style.transform = 'scale(1)';
        }, 150);
      }
      if (caption) caption.textContent = item.caption || '';
      if (counter) counter.textContent = (idx + 1) + ' / ' + items.length;
    }
    function prev() { idx = (idx - 1 + items.length) % items.length; show(); }
    function next() { idx = (idx + 1) % items.length; show(); }

    closeBtns.forEach(b => b.addEventListener('click', close));
    if (prevBtn) prevBtn.addEventListener('click', prev);
    if (nextBtn) nextBtn.addEventListener('click', next);
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('active')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    });

    // Bind to gallery items (gallery page)
    document.querySelectorAll('.gallery-item').forEach(item => {
      item.addEventListener('click', () => {
        const visibleItems = [...document.querySelectorAll('.gallery-item')].filter(it => !it.classList.contains('hiding') && it.style.display !== 'none');
        const list = visibleItems.map(it => {
          const zoomBtn = it.querySelector('.gallery-zoom');
          const imgEl = it.querySelector('img');
          return {
            src: (zoomBtn && zoomBtn.dataset.full) || (imgEl && imgEl.dataset.full) || (imgEl && imgEl.src) || '',
            caption: (imgEl && imgEl.alt) || ''
          };
        });
        const visibleIdx = visibleItems.indexOf(item);
        open(list, visibleIdx >= 0 ? visibleIdx : 0);
      });
    });

    // Bind to gallery scroll items (index page)
    document.querySelectorAll('.gallery-scroll-item').forEach(item => {
      item.addEventListener('click', () => {
        const allItems = [...document.querySelectorAll('.gallery-scroll-item')];
        const list = allItems.map(it => ({
          src: it.querySelector('img').dataset.full || it.querySelector('img').src,
          caption: it.querySelector('img').alt || ''
        }));
        open(list, allItems.indexOf(item));
      });
    });
  }

  /* ---------- Pricing Tabs ---------- */
  function pricingTabs() {
    const tabs = document.querySelectorAll('.pricing-tab');
    const panels = document.querySelectorAll('.pricing-panel');
    if (!tabs.length || !panels.length) return;

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.target || tab.dataset.season;
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        const panel = document.getElementById(target);
        if (panel) panel.classList.add('active');
      });
    });
  }

  /* ---------- Contact Form ---------- */
  function contactForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const formBox = form.closest('.contact-form-box') || form.closest('.contact-form-wrap');
      if (formBox) {
        form.style.display = 'none';
        const success = formBox.querySelector('.form-success');
        if (success) success.style.display = 'block';
      }
    });
  }

  /* ---------- Back to Top ---------- */
  function backToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 600);
    }, { passive: true });
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Parallax Images ---------- */
  function parallaxImages() {
    const breaks = document.querySelectorAll('.image-break img');
    if (!breaks.length) return;
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          breaks.forEach(img => {
            const rect = img.parentElement.getBoundingClientRect();
            const speed = 0.3;
            img.style.transform = 'translateY(' + (rect.top * speed * -1) + 'px)';
          });
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ---------- Language Switcher Dropdown ---------- */
  function langSwitcherDropdown() {
    const toggle = document.querySelector('.lang-switcher-toggle');
    const dropdown = document.querySelector('.lang-dropdown');
    if (!toggle || !dropdown) return;

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.lang-switcher')) {
        dropdown.classList.remove('open');
      }
    });

    dropdown.querySelectorAll('.lang-switch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        dropdown.classList.remove('open');
      });
    });
  }

  /* ---------- Custom Cursor Follower ---------- */
  function cursorFollower() {
    if (window.innerWidth < 1024 || 'ontouchstart' in window) return;
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX - 4 + 'px';
      dot.style.top = mouseY - 4 + 'px';
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = ringX - 18 + 'px';
      ring.style.top = ringY - 18 + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Hoverable elements
    const hoverEls = document.querySelectorAll('a, button, .room-card, .svc-card, .gallery-item, .gallery-scroll-item, .info-card, .transport-card');
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
    });
  }

  /* ---------- Magnetic Buttons ---------- */
  function magneticButtons() {
    if (window.innerWidth < 1024) return;
    const btns = document.querySelectorAll('.btn, .btn-cta-header, .room-card-link');
    btns.forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = 'translate(' + (x * 0.2) + 'px, ' + (y * 0.2) + 'px)';
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ---------- Tilt Cards ---------- */
  function tiltCards() {
    if (window.innerWidth < 1024) return;
    const cards = document.querySelectorAll('.room-card, .svc-card, .info-card');
    cards.forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateX = (0.5 - y) * 8;
        const rotateY = (x - 0.5) * 8;
        card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-4px)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        setTimeout(() => { card.style.transition = ''; }, 500);
      });
    });
  }

})();
