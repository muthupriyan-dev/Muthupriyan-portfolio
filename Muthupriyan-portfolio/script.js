/**
 * ============================================================================
 * MUTHUPRIYAN PORTFOLIO — RENDERING & INTERACTION ENGINE
 * ============================================================================
 * Content lives in data.js. This file renders it and runs the interactions:
 * canvas character, cursor, navigation, reveal effects, case studies, contact form.
 */

/* ---------- helpers ---------- */
const esc = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const icon = (name, cls = 'icon') =>
  `<svg class="${cls}" aria-hidden="true"><use href="#i-${esc(name)}"/></svg>`;

const isSafeUrl = (url) => typeof url === 'string' && /^https?:\/\//i.test(url);

const extLink = (url, cls, inner, label) =>
  `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="${cls}"${label ? ` aria-label="${esc(label)}"` : ''}>${inner}</a>`;

const chips = (items, cls = 'project-card__tech-tag') =>
  items.map((t) => `<li class="${cls}">${esc(t)}</li>`).join('');

/* ============================================================================
   1. RENDER SECTIONS FROM data.js
   ============================================================================ */
function featuredCard(p, index) {
  const status = PROJECT_STATUS[p.status] || '';
  const links = [
    isSafeUrl(p.liveUrl)
      ? extLink(p.liveUrl, 'project-card__btn project-card__btn--primary', `<span>${esc(p.liveLabel || 'Live Demo')}</span>${icon('arrow', 'icon icon--sm')}`, `${p.name}: ${p.liveLabel || 'live demo'} (opens in a new tab)`)
      : '',
    isSafeUrl(p.repoUrl)
      ? extLink(p.repoUrl, 'project-card__btn project-card__btn--secondary', `${icon('github', 'icon icon--sm')}<span>GitHub</span>`, `${p.name} source code on GitHub (opens in a new tab)`)
      : '',
  ].join('');

  return `
    <article class="featured-card reveal" data-project="${esc(p.id)}">
      <div class="featured-card__media">
        <img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.name + ' preview')}" width="1200" height="632" loading="${index < 2 ? 'eager' : 'lazy'}" decoding="async" />
        <span class="featured-card__index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
      </div>
      <div class="featured-card__body">
        <div class="featured-card__meta">
          <span class="project-card__category">${esc(p.category)}</span>
          ${status ? `<span class="status-pill status-pill--inline status-pill--${esc(p.status)}">${esc(status)}</span>` : ''}
        </div>
        <h3 class="featured-card__title">${esc(p.name)}</h3>
        <p class="featured-card__summary">${esc(p.summary)}</p>
        <dl class="featured-card__facts">
          <div><dt>Problem it solves</dt><dd>${esc(p.problem)}</dd></div>
          <div><dt>My contribution</dt><dd>${esc(p.contribution)}</dd></div>
        </dl>
        <ul class="featured-card__features">${p.features.slice(0, 4).map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
        <ul class="project-card__tech-list" aria-label="${esc(p.name)} technologies">${chips(p.tech)}</ul>
        ${p.statusNote ? `<p class="featured-card__note">${esc(p.statusNote)}</p>` : ''}
        <div class="project-card__actions">
          <button type="button" class="project-card__btn project-card__btn--case" data-case="${esc(p.id)}" aria-haspopup="dialog">
            <span>Read case study</span>${icon('arrow', 'icon icon--sm')}
          </button>
          ${links}
        </div>
      </div>
    </article>`;
}

function otherCard(p) {
  const links = [
    isSafeUrl(p.liveUrl) ? extLink(p.liveUrl, 'project-card__btn project-card__btn--primary', `<span>View Project</span>${icon('arrow', 'icon icon--sm')}`, `${p.name} live project (opens in a new tab)`) : '',
    isSafeUrl(p.repoUrl) ? extLink(p.repoUrl, 'project-card__btn project-card__btn--secondary', `${icon('github', 'icon icon--sm')}<span>GitHub</span>`, `${p.name} source code (opens in a new tab)`) : '',
  ].join('');
  return `
    <article class="project-card reveal">
      <div class="project-card__top">
        <span class="project-card__category">${esc(p.category)}</span>
        <span class="project-card__icon-wrap" aria-hidden="true">${icon('folder')}</span>
      </div>
      <h3 class="project-card__title">${esc(p.name)}</h3>
      <p class="project-card__description">${esc(p.description)}</p>
      <ul class="project-card__tech-list" aria-label="${esc(p.name)} technologies">${chips(p.tech)}</ul>
      ${links ? `<div class="project-card__actions">${links}</div>` : ''}
    </article>`;
}

function renderPortfolioSections() {
  const set = (id, html) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  };

  set('featured-grid', FEATURED_PROJECTS.map(featuredCard).join(''));
  set('other-grid', OTHER_PROJECTS.map(otherCard).join(''));
  set('about-text', ABOUT_PARAGRAPHS.map((t) => `<p>${esc(t)}</p>`).join(''));

  set(
    'about-areas-grid',
    INTERESTS.map(
      (a) => `
      <article class="area-card reveal">
        <div class="area-card__icon" aria-hidden="true">${icon(a.icon, 'icon icon--lg')}</div>
        <div class="area-card__body">
          <h4 class="area-card__title">${esc(a.title)}</h4>
          <p class="area-card__summary">${esc(a.text)}</p>
        </div>
      </article>`
    ).join('')
  );

  set(
    'skills-groups-grid',
    SKILL_GROUPS.map(
      (g) => `
      <article class="skill-group-card reveal">
        <div class="skill-group-header">
          <span class="skill-group-icon" aria-hidden="true">${icon(g.icon, 'icon icon--lg')}</span>
          <h3 class="skill-group-title">${esc(g.category)}</h3>
        </div>
        <ul class="skill-badges-list" aria-label="${esc(g.category)} skills">
          ${g.skills.map((s) => `<li class="skill-badge"><span class="skill-badge__dot" aria-hidden="true"></span><span class="skill-badge__name">${esc(s)}</span></li>`).join('')}
        </ul>
      </article>`
    ).join('')
  );

  const e = EDUCATION;
  set(
    'education-card',
    `
    <div class="edu-card__icon" aria-hidden="true">${icon('cap', 'icon icon--lg')}</div>
    <div class="edu-card__body">
      <span class="edu-card__status">${esc(e.status)}</span>
      <h3 class="edu-card__degree">${esc(e.degree)}</h3>
      <p class="edu-card__school">${esc(e.institution)}</p>
      ${e.coursework && e.coursework.length ? `<p class="edu-card__label">Relevant coursework</p><ul class="project-card__tech-list">${chips(e.coursework)}</ul>` : ''}
      ${e.achievements && e.achievements.length ? `<p class="edu-card__label">Academic achievements</p><ul class="featured-card__features">${e.achievements.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>` : ''}
    </div>`
  );

  set(
    'experience-list',
    EXPERIENCE.map(
      (x) => `
      <article class="exp-card reveal">
        <div class="exp-card__head">
          <span class="exp-card__type">${icon('briefcase', 'icon icon--sm')} ${esc(x.type)}</span>
          <span class="exp-card__period">${esc(x.period)}</span>
        </div>
        <h3 class="exp-card__title">${esc(x.title)}</h3>
        <p class="exp-card__org">${esc(x.org)}</p>
        <ul class="featured-card__features">${x.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      </article>`
    ).join('')
  );
}

/* ============================================================================
   2. 64-FRAME SPRITE SHEET CURSOR-TRACKING CANVAS RENDERER
   ============================================================================ */
function initCursorCharacter() {
  const canvas = document.getElementById('character-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;
  const TOTAL_FRAMES = 64;
  const SHEET_COLS = 8;
  const SHEET_ROWS = 8;
  // Phones get lighter (but still sharp) assets: half the download, 1024px frames are plenty for a
  // <=560 CSS px canvas. Desktop keeps the original full-quality files untouched.
  // Touch devices are treated as mobile even when "Desktop site" is on, so they never load the
  // heavy 1920px canvas + large bitmaps (a common cause of the "Aw, Snap!" tab crash).
  const IS_MOBILE =
    window.matchMedia('(max-width: 768px)').matches ||
    window.matchMedia('(pointer: coarse)').matches;
  const CANVAS_W = IS_MOBILE ? 1024 : 1920;
  const CANVAS_H = IS_MOBILE ? 578 : 1082;
  const FRAME_DIR = IS_MOBILE ? './frames-m/' : './frames/';
  const CENTER_URL = IS_MOBILE ? './center-m.webp' : './center.webp';
  const SMOOTHING = IS_MOBILE ? 'medium' : 'high';
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = SMOOTHING;

  // Phones: the canvas is redrawn constantly, and a two-layer composited CSS mask on it is very
  // expensive for mobile GPUs. Use a single cheap top fade instead (side fade is invisible anyway
  // because the canvas spans the full screen width on phones).
  if (IS_MOBILE) {
    const lite = document.createElement('style');
    lite.setAttribute('data-perf', 'mobile-canvas');
    lite.textContent =
      '.character-canvas{' +
      '-webkit-mask-image:linear-gradient(to bottom,transparent 0%,#000 10%,#000 100%);' +
      'mask-image:linear-gradient(to bottom,transparent 0%,#000 10%,#000 100%);' +
      '-webkit-mask-composite:source-over;mask-composite:add;}';
    document.head.appendChild(lite);
  }

  const RESPONSE_FACTOR = 0.26;
  const FACE_CENTER_REL_X = 0.50;
  const FACE_CENTER_REL_Y = 0.40;

  let centerImg = null;
  let centerBitmap = null;
  let lastDrawnKey = null;

  // Frames are loaded on demand from ./frames/fNN.webp (1280x722 each, same quality as before).
  // Compressed bytes are cached for all frames; only a small window of decoded bitmaps stays in memory.
  const FRAME_URL = (i) => `${FRAME_DIR}f${String(i).padStart(2, '0')}.webp`;
  const MAX_DECODED = IS_MOBILE ? 6 : 14;
  const PREFETCH_RADIUS = IS_MOBILE ? 2 : 3;
  const frameBlobs = new Array(TOTAL_FRAMES).fill(null);
  const blobLoading = new Array(TOTAL_FRAMES).fill(false);
  const decoded = new Map(); // frameIndex -> ImageBitmap | HTMLImageElement (insertion order = LRU)
  const decoding = new Set();

  function paint(source, key) {
    ctx.globalAlpha = 1.0;
    ctx.globalCompositeOperation = 'source-over';
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = SMOOTHING;
    try {
      ctx.drawImage(source, 0, 0, CANVAS_W, CANVAS_H);
      lastDrawnKey = key;
    } catch (err) {
      /* bitmap was closed/invalid: skip this frame instead of crashing */
    }
  }

  function drawCenter() {
    const source = centerBitmap || centerImg;
    if (!source || lastDrawnKey === 'center') return;
    paint(source, 'center');
  }

  function fetchBlob(i) {
    if (frameBlobs[i] || blobLoading[i]) return Promise.resolve(frameBlobs[i]);
    blobLoading[i] = true;
    return fetch(FRAME_URL(i))
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error('frame ' + i))))
      .then((b) => {
        frameBlobs[i] = b;
        blobLoading[i] = false;
        return b;
      })
      .catch(() => {
        blobLoading[i] = false;
        return null;
      });
  }

  function evictIfNeeded(keep) {
    while (decoded.size > MAX_DECODED) {
      let victim = null;
      for (const k of decoded.keys()) {
        if (!keep.has(k)) {
          victim = k;
          break;
        }
      }
      if (victim === null) return;
      const old = decoded.get(victim);
      decoded.delete(victim);
      if (old && typeof old.close === 'function') old.close();
    }
  }

  // Free every decoded bitmap (the canvas keeps its current pixels). Called when the tab/app goes
  // to the background so Chrome has less reason to kill the renderer ("Aw, Snap!" on return).
  function releaseDecodedMemory() {
    decoded.forEach((bmp) => {
      if (bmp && typeof bmp.close === 'function') {
        try {
          bmp.close();
        } catch (err) {
          /* already closed */
        }
      }
    });
    decoded.clear();
  }

  function decodeFrame(i) {
    if (decoded.has(i) || decoding.has(i)) return;
    decoding.add(i);
    fetchBlob(i)
      .then((blob) => {
        if (!blob) return null;
        if (typeof window.createImageBitmap === 'function') {
          return window.createImageBitmap(blob);
        }
        return new Promise((resolve) => {
          const url = URL.createObjectURL(blob);
          const img = new Image();
          img.onload = () => {
            URL.revokeObjectURL(url);
            resolve(img);
          };
          img.onerror = () => {
            URL.revokeObjectURL(url);
            resolve(null);
          };
          img.src = url;
        });
      })
      .then((bmp) => {
        decoding.delete(i);
        if (bmp) decoded.set(i, bmp);
      })
      .catch(() => decoding.delete(i));
  }

  function prefetchAround(frameIndex) {
    const keep = new Set([frameIndex]);
    for (let d = 1; d <= PREFETCH_RADIUS; d++) {
      const a = (frameIndex + d) % TOTAL_FRAMES;
      const b = (frameIndex - d + TOTAL_FRAMES) % TOTAL_FRAMES;
      keep.add(a);
      keep.add(b);
      decodeFrame(a);
      decodeFrame(b);
    }
    evictIfNeeded(keep);
  }

  function drawSheetFrame(frameIndex) {
    const key = `frame_${frameIndex}`;
    if (lastDrawnKey === key) return;

    const bmp = decoded.get(frameIndex);
    if (bmp) {
      // refresh LRU position
      decoded.delete(frameIndex);
      decoded.set(frameIndex, bmp);
      paint(bmp, key);
      prefetchAround(frameIndex);
      return;
    }

    // Not decoded yet: keep showing the previous image (no flicker), request it, try again next tick.
    decodeFrame(frameIndex);
    prefetchAround(frameIndex);
    if (!lastDrawnKey) drawCenter();
  }

  function loadImageCandidates(candidates, onSuccess) {
    let idx = 0;
    function tryNext() {
      if (idx >= candidates.length) return;
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => onSuccess(img);
      img.onerror = () => {
        idx += 1;
        tryNext();
      };
      img.src = candidates[idx];
    }
    tryNext();
  }

  loadImageCandidates(
    [CENTER_URL],
    (img) => {
      centerImg = img;
      canvas.classList.add('character-canvas--ready');
      drawCenter();
      if (typeof window.createImageBitmap === 'function') {
        window.createImageBitmap(img).then((bmp) => {
          centerBitmap = bmp;
        }).catch(() => {});
      }
    }
  );

  // After the page has fully loaded and the browser is idle, quietly download the remaining
  // frames (compressed, ~4 MB total, 3 at a time). Skipped when the visitor has Data Saver on.
  function backgroundFetchFrames() {
    const conn = navigator.connection;
    if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''))) return;
    let next = 0;
    function worker() {
      if (next >= TOTAL_FRAMES) return;
      const i = next++;
      fetchBlob(i).then(() => setTimeout(worker, 30));
    }
    for (let w = 0; w < (IS_MOBILE ? 2 : 3); w++) worker();
  }
  function scheduleBackgroundFetch() {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(backgroundFetchFrames, { timeout: 4000 });
    } else {
      setTimeout(backgroundFetchFrames, 1500);
    }
  }
  if (document.readyState === 'complete') scheduleBackgroundFetch();
  else window.addEventListener('load', scheduleBackgroundFetch, { once: true });

  function shortestAngleDiff(target, current) {
    let diff = target - current;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    return diff;
  }

  function normalizeAngle(angle) {
    const twoPi = Math.PI * 2;
    return ((angle % twoPi) + twoPi) % twoPi;
  }

  function circularFrameDist(a, b) {
    let d = Math.abs(a - b) % TOTAL_FRAMES;
    return d > TOTAL_FRAMES / 2 ? TOTAL_FRAMES - d : d;
  }

  const state = {
    hasPointerMoved: false,
    pointerX: 0,
    pointerY: 0,
    filteredX: 0,
    filteredY: 0,
    pointerInitialized: false,
    smoothedAngle: 0,
    angleInitialized: false,
    inDeadzone: true,
    stableFrameIndex: -1,
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    lastActive: 0,
  };

  // Cache the canvas rect (re-measured only on scroll/resize, at most once per animation frame)
  // instead of forcing layout on every scroll event.
  let cachedRect = canvas.getBoundingClientRect();
  let remeasurePending = false;
  function wake() {
    state.lastActive = performance.now();
    resumeLoop();
  }
  function remeasure() {
    if (remeasurePending) return;
    remeasurePending = true;
    window.requestAnimationFrame(() => {
      remeasurePending = false;
      cachedRect = canvas.getBoundingClientRect();
      wake();
    });
  }
  window.addEventListener('scroll', remeasure, { passive: true });
  window.addEventListener('resize', remeasure, { passive: true });

  function handlePointerMove(clientX, clientY) {
    if (state.reducedMotion) return;
    state.pointerX = clientX;
    state.pointerY = clientY;
    if (!state.pointerInitialized) {
      state.filteredX = clientX;
      state.filteredY = clientY;
      state.pointerInitialized = true;
    }
    state.hasPointerMoved = true;
    wake();
  }

  window.addEventListener(
    'mousemove',
    (e) => handlePointerMove(e.clientX, e.clientY),
    { passive: true }
  );

  window.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches && e.touches.length > 0) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches && e.touches.length > 0) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    state.hasPointerMoved = false;
    state.inDeadzone = true;
    state.angleInitialized = false;
    wake();
  });

  // Pause the render loop while the hero is off-screen or the tab is hidden (saves CPU/battery).
  let heroVisible = true;
  let looping = false;
  function schedule() {
    if (!heroVisible || document.hidden) {
      looping = false;
      return;
    }
    looping = true;
    window.requestAnimationFrame(tick);
  }
  function resumeLoop() {
    if (!looping) schedule();
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      heroVisible = entries[entries.length - 1].isIntersecting;
      if (heroVisible) resumeLoop();
    }).observe(canvas);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      releaseDecodedMemory();
    } else {
      resumeLoop();
    }
  });
  window.addEventListener('pagehide', releaseDecodedMemory);

  function tick() {
    if (!state.hasPointerMoved || state.reducedMotion) {
      drawCenter();
      looping = false; // nothing to animate: stop the loop until the pointer moves again
      return;
    }

    // Sleep once the pointer has been still for 2s and the right frame is already on screen.
    if (
      performance.now() - state.lastActive > 2000 &&
      (lastDrawnKey === `frame_${state.stableFrameIndex}` ||
        (state.inDeadzone && lastDrawnKey === 'center'))
    ) {
      looping = false;
      return;
    }

    // Smooth micro-tremors in pointer coordinates
    state.filteredX += (state.pointerX - state.filteredX) * 0.45;
    state.filteredY += (state.pointerY - state.filteredY) * 0.45;

    const rect = cachedRect;
    if (rect.width > 0 && rect.height > 0) {
      const faceCenterX = rect.left + rect.width * FACE_CENTER_REL_X;
      const faceCenterY = rect.top + rect.height * FACE_CENTER_REL_Y;

      const dx = state.filteredX - faceCenterX;
      const dy = state.filteredY - faceCenterY;
      const distance = Math.hypot(dx, dy);

      // Deadzone hysteresis: enter at innerRadius, exit at outerRadius to prevent boundary flicker
      const innerRadius = Math.max(46, Math.min(92, rect.width * 0.095));
      const outerRadius = innerRadius * 1.24;
      const threshold = state.inDeadzone ? outerRadius : innerRadius;

      if (distance <= threshold) {
        state.inDeadzone = true;
        state.angleInitialized = false;
        state.stableFrameIndex = -1;
        drawCenter();
      } else {
        state.inDeadzone = false;
        const targetAngle = Math.atan2(dy, dx);

        if (!state.angleInitialized) {
          state.smoothedAngle = normalizeAngle(targetAngle);
          state.angleInitialized = true;
        } else {
          const diff = shortestAngleDiff(targetAngle, state.smoothedAngle);
          state.smoothedAngle = normalizeAngle(
            state.smoothedAngle + diff * RESPONSE_FACTOR
          );
        }

        const normalized = normalizeAngle(state.smoothedAngle);
        const exactFrame = (normalized / (Math.PI * 2)) * TOTAL_FRAMES;
        const nearestFrame = Math.round(exactFrame) % TOTAL_FRAMES;

        // Frame-boundary hysteresis: prevents rapid N <-> N+1 oscillation when mouse is stationary
        if (
          state.stableFrameIndex === -1 ||
          circularFrameDist(exactFrame, state.stableFrameIndex) >= 0.64
        ) {
          state.stableFrameIndex = nearestFrame;
        }

        drawSheetFrame(state.stableFrameIndex);
      }
    }

    schedule();
  }

  schedule();
}

/* ============================================================================
   3. CUSTOM MAGNETIC CURSOR
   ============================================================================ */
function initCustomCursor() {
  const isCoarse = window.matchMedia('(pointer: coarse)').matches;
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cursorLayer = document.getElementById('custom-cursor-layer');
  const dot = document.getElementById('cursor-dot');
  const aura = document.getElementById('cursor-aura');

  if (isCoarse || isReducedMotion || !cursorLayer || !dot || !aura) {
    if (cursorLayer) cursorLayer.style.display = 'none';
    return;
  }

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let auraX = mouseX;
  let auraY = mouseY;
  let isHovering = false;
  let isVisible = false;

  window.addEventListener(
    'mousemove',
    (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        auraX = mouseX;
        auraY = mouseY;
        dot.style.opacity = '1';
        aura.style.opacity = '1';
      }
      const target = e.target;
      const interactive =
        target &&
        target.closest &&
        target.closest('a, button, [role="button"], input, textarea, select, [data-cursor-interactive]');
      isHovering = Boolean(interactive);
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    isVisible = false;
    dot.style.opacity = '0';
    aura.style.opacity = '0';
  });

  function renderCursor() {
    auraX += (mouseX - auraX) * 0.18;
    auraY += (mouseY - auraY) * 0.18;

    const dotScale = isHovering ? 1.45 : 1;
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;

    const auraScale = isHovering ? 1.55 : 1;
    aura.style.transform = `translate3d(${auraX}px, ${auraY}px, 0) translate(-50%, -50%) scale(${auraScale})`;
    aura.classList.toggle('cursor-aura--active', isHovering);

    window.requestAnimationFrame(renderCursor);
  }

  window.requestAnimationFrame(renderCursor);
}

/* ============================================================================
   4. NAVIGATION, SMOOTH SCROLL & ACTIVE SECTION
   ============================================================================ */
function initNavbar() {
  const wrapper = document.getElementById('navbar-wrapper');
  const toggleBtn = document.getElementById('navbar-mobile-toggle');
  const mobileMenu = document.getElementById('mobile-nav-menu');
  const menuIcon = document.getElementById('navbar-menu-icon');
  const closeIcon = document.getElementById('navbar-close-icon');
  const navLinks = document.querySelectorAll('[data-scroll-link]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let menuOpen = false;
  function setMenuOpen(open) {
    menuOpen = open;
    if (!toggleBtn || !mobileMenu) return;
    toggleBtn.setAttribute('aria-expanded', String(open));
    toggleBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileMenu.toggleAttribute('hidden', !open);
    if (menuIcon) menuIcon.style.display = open ? 'none' : 'block';
    if (closeIcon) closeIcon.style.display = open ? 'block' : 'none';
  }

  if (toggleBtn) toggleBtn.addEventListener('click', () => setMenuOpen(!menuOpen));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      if (toggleBtn) toggleBtn.focus();
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        setMenuOpen(false);
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }
    });
  });

  // Experience is part of the Education nav item.
  const sectionToNav = { hero: '#hero', work: '#work', about: '#about', skills: '#skills', education: '#education', experience: '#education', contact: '#contact' };
  const ids = Object.keys(sectionToNav);

  function handleScroll() {
    if (wrapper) wrapper.classList.toggle('navbar-wrapper--scrolled', window.scrollY > 40);
    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    let activeHref = '#hero';
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && scrollPos >= el.offsetTop) activeHref = sectionToNav[id];
    }
    document.querySelectorAll('.navbar-link').forEach((l) => {
      const on = l.getAttribute('href') === activeHref;
      l.classList.toggle('navbar-link--active', on);
      if (on) l.setAttribute('aria-current', 'true');
      else l.removeAttribute('aria-current');
    });
    document.querySelectorAll('.navbar-mobile-link').forEach((l) => {
      l.classList.toggle('navbar-mobile-link--active', l.getAttribute('href') === activeHref);
    });
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* ============================================================================
   5. SUBTLE REVEAL ON SCROLL (CSS only; respects prefers-reduced-motion)
   ============================================================================ */
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  document.documentElement.classList.add('reveal-ready');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  items.forEach((el) => io.observe(el));
}

/* ============================================================================
   6. CASE STUDY DIALOG (shareable via #case-<id>)
   ============================================================================ */
function caseStudyHtml(p) {
  const c = p.caseStudy;
  const status = PROJECT_STATUS[p.status] || '';
  const list = (arr) => `<ul class="case-list">${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const links = [
    isSafeUrl(p.liveUrl) ? extLink(p.liveUrl, 'project-card__btn project-card__btn--primary', `<span>${esc(p.liveLabel || 'Live Demo')}</span>${icon('arrow', 'icon icon--sm')}`) : '',
    isSafeUrl(p.repoUrl) ? extLink(p.repoUrl, 'project-card__btn project-card__btn--secondary', `${icon('github', 'icon icon--sm')}<span>GitHub</span>`) : '',
  ].join('');

  return `
    <header class="case-hero">
      <span class="project-card__category">${esc(p.category)}</span>
      <h2 id="case-title" class="case-title">${esc(p.name)}</h2>
      ${status ? `<span class="status-pill status-pill--${esc(p.status)} status-pill--inline">${esc(status)}</span>` : ''}
      ${p.statusNote ? `<p class="case-note">${esc(p.statusNote)}</p>` : ''}
      <div class="project-card__actions">${links}</div>
    </header>
    <img class="case-image" src="${esc(p.image)}" alt="${esc(p.imageAlt || p.name + ' screenshot')}" width="1200" height="632" decoding="async" />
    <section class="case-section"><h3>Project overview</h3><p>${esc(c.overview)}</p></section>
    <section class="case-section"><h3>Why I built this</h3><p>${esc(c.why)}</p></section>
    <div class="case-two">
      <section class="case-section"><h3>Problem statement</h3><p>${esc(c.problem)}</p></section>
      <section class="case-section"><h3>Solution</h3><p>${esc(c.solution)}</p></section>
    </div>
    <section class="case-section"><h3>Key features</h3>${list(p.features)}</section>
    <section class="case-section"><h3>Technologies used</h3><ul class="project-card__tech-list">${chips(p.tech)}</ul></section>
    <section class="case-section"><h3>Architecture / workflow</h3><ol class="case-steps">${c.workflow.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></section>
    <section class="case-section"><h3>Screenshots</h3><p class="case-muted">Real screenshots will be added here. The image above is a temporary placeholder.</p></section>
    <section class="case-section"><h3>Challenges faced</h3>${list(c.challenges)}</section>
    <section class="case-section"><h3>What I learned</h3>${list(c.learned)}</section>
    <section class="case-section"><h3>My contribution</h3><p>${esc(p.contribution)}</p></section>`;
}

function initCaseStudies() {
  const dlg = document.getElementById('case-dialog');
  const content = document.getElementById('case-content');
  const closeBtn = document.getElementById('case-close');
  if (!dlg || !content) return;
  let opener = null;

  function open(id, fromHash) {
    const p = FEATURED_PROJECTS.find((x) => x.id === id);
    if (!p) return;
    content.innerHTML = caseStudyHtml(p);
    dlg.scrollTop = 0;
    if (typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
    document.documentElement.classList.add('modal-open');
    if (!fromHash) history.replaceState(null, '', `#case-${id}`);
  }

  function close() {
    if (dlg.open) dlg.close();
  }

  dlg.addEventListener('close', () => {
    document.documentElement.classList.remove('modal-open');
    if (location.hash.startsWith('#case-')) history.replaceState(null, '', location.pathname + location.search + '#work');
    if (opener && document.contains(opener)) opener.focus();
    opener = null;
  });
  closeBtn.addEventListener('click', close);
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) close(); // click on the backdrop
  });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-case]');
    if (!btn) return;
    opener = btn;
    open(btn.getAttribute('data-case'), false);
  });

  const fromHash = () => {
    const m = location.hash.match(/^#case-([a-z0-9-]+)$/);
    if (m) open(m[1], true);
  };
  window.addEventListener('hashchange', () => {
    if (location.hash.startsWith('#case-')) fromHash();
  });
  fromHash();
}

/* ============================================================================
   7. RESUME LINKS (enabled only when the PDF really exists)
   ============================================================================ */
function initResume() {
  const links = document.querySelectorAll('[data-resume-link]');
  if (!links.length) return;
  links.forEach((a) => a.setAttribute('href', SITE_CONFIG.resumeUrl));

  const disable = () =>
    links.forEach((a) => {
      a.classList.add('is-disabled');
      a.setAttribute('aria-disabled', 'true');
      a.removeAttribute('download');
      a.setAttribute('title', 'Resume will be available soon');
      a.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Resume is not uploaded yet. Please email me and I will send it.');
      });
    });

  fetch(SITE_CONFIG.resumeUrl, { method: 'HEAD' })
    .then((r) => {
      const type = r.headers.get('content-type') || '';
      if (!r.ok || type.includes('text/html')) disable();
    })
    .catch(disable);
}

function showToast(message) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    t.setAttribute('role', 'status');
    document.body.appendChild(t);
  }
  t.textContent = message;
  t.classList.add('toast--show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => t.classList.remove('toast--show'), 3600);
}

/* ============================================================================
   8. CONTACT FORM (validation, loading, success/error; real backend optional)
   ============================================================================ */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = document.getElementById('cf-status');
  const submit = document.getElementById('cf-submit');
  const fields = {
    name: form.elements.name,
    email: form.elements.email,
    subject: form.elements.subject,
    message: form.elements.message,
  };
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validate() {
    const rules = {
      name: (v) => (v.trim().length < 2 ? 'Please enter your name.' : ''),
      email: (v) => (!emailRe.test(v.trim()) ? 'Please enter a valid email address.' : ''),
      subject: (v) => (v.trim().length < 3 ? 'Please add a short subject.' : ''),
      message: (v) => (v.trim().length < 10 ? 'Please write at least 10 characters.' : ''),
    };
    let firstBad = null;
    Object.keys(rules).forEach((k) => {
      const msg = rules[k](fields[k].value);
      document.getElementById(`cf-${k}-err`).textContent = msg;
      fields[k].setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (msg && !firstBad) firstBad = fields[k];
    });
    return firstBad;
  }

  function setStatus(msg, kind) {
    status.textContent = msg;
    status.className = 'form-status' + (kind ? ` form-status--${kind}` : '');
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setStatus('', '');
    if (form.elements.website.value) return; // honeypot: silently drop bots
    const bad = validate();
    if (bad) {
      bad.focus();
      return;
    }

    const payload = {
      name: fields.name.value.trim(),
      email: fields.email.value.trim(),
      subject: fields.subject.value.trim(),
      message: fields.message.value.trim(),
    };

    // No backend configured: be honest and fall back to the visitor's email app.
    if (!isSafeUrl(SITE_CONFIG.formEndpoint)) {
      const body = `${payload.message}\n\n— ${payload.name} (${payload.email})`;
      const href = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(body)}`;
      setStatus('The form service is not connected yet, so I am opening your email app with your message ready to send.', 'info');
      window.location.href = href;
      return;
    }

    submit.disabled = true;
    submit.classList.add('is-loading');
    setStatus('Sending…', 'info');
    try {
      const res = await fetch(SITE_CONFIG.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('bad status ' + res.status);
      form.reset();
      setStatus('Thanks! Your message was sent. I will reply to your email soon.', 'success');
    } catch (err) {
      setStatus(`Sorry, the message could not be sent. Please email me directly at ${SITE_CONFIG.email}.`, 'error');
    } finally {
      submit.disabled = false;
      submit.classList.remove('is-loading');
    }
  });

  form.addEventListener('input', (e) => {
    const t = e.target;
    if (t.getAttribute && t.getAttribute('aria-invalid') === 'true') validate();
  });
}

/* ============================================================================
   9. OPTIONAL PRIVACY-FRIENDLY ANALYTICS (off until configured)
   ============================================================================ */
function initAnalytics() {
  const domain = SITE_CONFIG.analytics && SITE_CONFIG.analytics.plausibleDomain;
  if (!domain || navigator.doNotTrack === '1') return;
  const s = document.createElement('script');
  s.defer = true;
  s.src = 'https://plausible.io/js/script.js';
  s.setAttribute('data-domain', domain);
  document.head.appendChild(s);
}

document.addEventListener('DOMContentLoaded', () => {
  renderPortfolioSections();
  initCursorCharacter();
  initCustomCursor();
  initNavbar();
  initReveal();
  initCaseStudies();
  initResume();
  initContactForm();
  initAnalytics();
});


/* ============================================================================
   LIGHT-SECTION CURSOR: switch cursor colours once the red hero is out of view
   ============================================================================ */
(function () {
  const hero = document.getElementById('hero');
  if (!hero || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(
    (entries) => {
      const e = entries[entries.length - 1];
      document.documentElement.classList.toggle('on-light', !e.isIntersecting);
    },
    { threshold: 0.35 }
  ).observe(hero);
})();
