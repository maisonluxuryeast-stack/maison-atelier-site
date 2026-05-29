/* ===========================================================
   HOLLOWAY & VALE ARCHITECTURE
   main.js — site-wide interactions
   =========================================================== */

(() => {
  'use strict';

  /* ---------- Sticky Nav ---------- */
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 80) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile Drawer ---------- */
  const hamburger = document.querySelector('.hamburger');
  const drawer = document.querySelector('.mobile-drawer');
  if (hamburger && drawer) {
    hamburger.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      document.body.classList.toggle('no-scroll', open);
    });
    drawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.classList.remove('no-scroll');
      });
    });
  }

  /* ---------- Reveal on Scroll (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-clip, .reveal-clip-l');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -10% 0px' });
    revealEls.forEach(el => io.observe(el));
  }

  /* ---------- Custom Cursor (project tiles) ---------- */
  const isTouch = matchMedia('(hover: none)').matches;
  if (!isTouch) {
    const cursor = document.createElement('div');
    cursor.className = 'hv-cursor';
    cursor.textContent = 'View';
    document.body.appendChild(cursor);

    let mx = 0, my = 0, cx = 0, cy = 0;
    let targetScale = 0, currentScale = 0;
    document.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; });
    const tick = () => {
      cx += (mx - cx) * 0.18;
      cy += (my - cy) * 0.18;
      currentScale += (targetScale - currentScale) * 0.18;
      cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%) scale(${currentScale.toFixed(3)})`;
      requestAnimationFrame(tick);
    };
    tick();

    const activate = () => { targetScale = 1; };
    const deactivate = () => { targetScale = 0; };
    document.querySelectorAll('[data-cursor="view"], .work-item, .pv-card, .mosaic-tile').forEach(el => {
      el.addEventListener('mouseenter', activate);
      el.addEventListener('mouseleave', deactivate);
    });
  }

  /* ---------- Magnetic Buttons ---------- */
  if (!isTouch) {
    document.querySelectorAll('.btn-magnetic').forEach(btn => {
      const radius = 80;
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist < radius + Math.max(rect.width, rect.height) / 2) {
          btn.style.transform = `translate(${dx * 0.25}px, ${dy * 0.25}px)`;
        }
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ---------- Kinetic Typography (Hero 03) ---------- */
  const kinetic = document.querySelector('.hero-03-kinetic');
  if (kinetic) {
    const words = kinetic.querySelectorAll('.kinetic-word');
    let i = 0;
    const cycle = () => {
      words.forEach(w => w.classList.remove('active'));
      words[i].classList.add('active');
      i = (i + 1) % words.length;
    };
    cycle();
    setInterval(cycle, 3000);
  }

  /* ---------- Hero Variant Switcher ---------- */
  const switcher = document.querySelector('.variant-switcher');
  if (switcher) {
    const buttons = switcher.querySelectorAll('button');
    const variants = document.querySelectorAll('.hero-variant');
    const lastVariant = variants[variants.length - 1];

    // Determine active variant by scroll position
    const updateActive = () => {
      const y = window.scrollY + window.innerHeight / 2;
      let activeIdx = 0;
      variants.forEach((v, idx) => {
        if (v.offsetTop <= y) activeIdx = idx;
      });
      buttons.forEach((b, idx) => b.classList.toggle('active', idx === activeIdx));

      // Hide switcher once user has scrolled past the last hero
      if (lastVariant) {
        const lastEnd = lastVariant.offsetTop + lastVariant.offsetHeight;
        const past = window.scrollY > lastEnd - window.innerHeight * 0.3;
        switcher.style.opacity = past ? '0' : '1';
        switcher.style.pointerEvents = past ? 'none' : 'auto';
        switcher.style.transform = `translateX(-50%) translateY(${past ? '40px' : '0'})`;
      }
    };

    buttons.forEach((b, idx) => {
      b.addEventListener('click', () => {
        const target = variants[idx];
        if (target) window.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
      });
    });

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
  }

  /* ---------- Hero 01 — Blueprint Reveal ---------- */
  const hero01 = document.querySelector('.hero-01');
  if (hero01) {
    setTimeout(() => hero01.classList.add('loaded'), 200);
  }

  /* ---------- Hero 01 Parallax ---------- */
  const hero01Photo = document.querySelector('.hero-01-photo');
  if (hero01Photo) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight) {
        hero01Photo.style.transform = `translateY(${y * -0.18}px)`;
      }
    }, { passive: true });
  }

  /* ---------- Before/After Slider ---------- */
  document.querySelectorAll('.ba-slider').forEach(slider => {
    const after = slider.querySelector('.ba-after');
    const divider = slider.querySelector('.ba-divider');
    const handle = slider.querySelector('.ba-handle');
    let dragging = false;

    const setPos = (clientX) => {
      const rect = slider.getBoundingClientRect();
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(2, Math.min(98, pct));
      after.style.clipPath = `inset(0 0 0 ${pct}%)`;
      divider.style.left = `${pct}%`;
      handle.style.left = `${pct}%`;
    };

    const onDown = (e) => {
      dragging = true;
      slider.style.cursor = 'grabbing';
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      setPos(x);
    };
    const onMove = (e) => {
      if (!dragging) return;
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      setPos(x);
    };
    const onUp = () => {
      dragging = false;
      slider.style.cursor = 'ew-resize';
    };

    slider.addEventListener('mousedown', onDown);
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
    slider.addEventListener('touchstart', onDown, { passive: true });
    document.addEventListener('touchmove', onMove, { passive: true });
    document.addEventListener('touchend', onUp);
  });

  /* ---------- Engagement Cards (Process page) ---------- */
  document.querySelectorAll('.engage-card').forEach(card => {
    card.addEventListener('click', () => {
      const wasOpen = card.classList.contains('open');
      document.querySelectorAll('.engage-card.open').forEach(c => c.classList.remove('open'));
      if (!wasOpen) card.classList.add('open');
    });
  });

  /* ---------- Process Timeline Progress (desktop pinning + progress) ---------- */
  const phases = document.querySelectorAll('.phase');
  const progressTrack = document.querySelector('.process-progress');
  if (phases.length && progressTrack) {
    const fill = progressTrack.querySelector('.fill');
    const dots = progressTrack.querySelectorAll('.dot');

    const onScrollPhases = () => {
      const winH = window.innerHeight;
      let activeIdx = 0;
      let progress = 0;

      phases.forEach((p, idx) => {
        const rect = p.getBoundingClientRect();
        if (rect.top < winH * 0.5 && rect.bottom > winH * 0.5) {
          activeIdx = idx;
          // Progress within this phase
          const phaseProgress = (winH * 0.5 - rect.top) / rect.height;
          progress = ((idx + phaseProgress) / phases.length) * 100;
        }
      });

      // Overall fill
      const trackEl = document.querySelector('.process-track');
      if (trackEl) {
        const tRect = trackEl.getBoundingClientRect();
        const tProgress = Math.max(0, Math.min(1, (winH * 0.5 - tRect.top) / tRect.height));
        if (fill) fill.style.height = `${tProgress * 100}%`;
      }

      dots.forEach((d, idx) => d.classList.toggle('active', idx <= activeIdx));
    };

    window.addEventListener('scroll', onScrollPhases, { passive: true });
    onScrollPhases();

    // Hide track when out of process section
    const processSection = document.querySelector('.process-track');
    if (processSection) {
      const visIO = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          progressTrack.style.opacity = e.isIntersecting ? '1' : '0';
          progressTrack.style.pointerEvents = e.isIntersecting ? 'auto' : 'none';
        });
      }, { threshold: 0.05 });
      visIO.observe(processSection);
    }
  }

  /* ---------- Work page filters (FLIP-style) ---------- */
  const filterBar = document.querySelector('.filters');
  const workGrid = document.querySelector('.work-grid');
  if (filterBar && workGrid) {
    const items = Array.from(workGrid.querySelectorAll('.work-item'));

    filterBar.querySelectorAll('.filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        filterBar.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        const f = pill.dataset.filter;

        // FLIP: capture first positions
        const first = items.map(i => i.getBoundingClientRect());

        items.forEach((item, idx) => {
          const tags = (item.dataset.tags || '').split(',');
          const match = f === 'all' || tags.includes(f);
          item.style.display = match ? '' : 'none';
        });

        // FLIP: read last positions
        const visibleItems = items.filter(i => i.style.display !== 'none');
        const last = visibleItems.map(i => i.getBoundingClientRect());

        // Invert + play
        visibleItems.forEach((item, idx) => {
          const firstRect = first[items.indexOf(item)];
          const lastRect = last[idx];
          if (!firstRect || !lastRect) return;
          const dx = firstRect.left - lastRect.left;
          const dy = firstRect.top - lastRect.top;
          item.animate(
            [
              { transform: `translate(${dx}px, ${dy}px)` },
              { transform: 'translate(0, 0)' }
            ],
            { duration: 700, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
          );
        });
      });
    });
  }

  /* ---------- Inquiry page: tool tabs ---------- */
  const toolTabs = document.querySelectorAll('.tool-tab');
  const toolPanels = document.querySelectorAll('.tool-panel');
  if (toolTabs.length) {
    toolTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        toolTabs.forEach(t => t.classList.remove('active'));
        toolPanels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        const target = document.getElementById(tab.dataset.tab);
        if (target) target.classList.add('active');
      });
    });
  }

  /* ---------- Journal page article toggle ---------- */
  const articleTrigger = document.querySelectorAll('[data-article]');
  const articleView = document.querySelector('.article-view');
  const journalIndex = document.querySelector('.journal-index');
  if (articleView && articleTrigger.length) {
    articleTrigger.forEach(t => {
      t.addEventListener('click', (e) => {
        e.preventDefault();
        if (journalIndex) journalIndex.classList.add('hidden');
        articleView.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    document.querySelectorAll('[data-article-back]').forEach(back => {
      back.addEventListener('click', (e) => {
        e.preventDefault();
        articleView.classList.remove('active');
        if (journalIndex) journalIndex.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

})();
