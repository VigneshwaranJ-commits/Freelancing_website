/**
 * Vigneshwaran J — Portfolio Animation & Interaction Engine
 * Modern ES2024+ (Private fields, IntersectionObserver, ResizeObserver,
 * Web Animations API, requestAnimationFrame, AbortController)
 */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isCoarsePointer = window.matchMedia('(hover: none), (pointer: coarse)').matches;

const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
const lerp = (start, end, t) => start + (end - start) * t;

/* ==========================================================================
   Project Case Study Data (shared across Home & Projects pages)
   ========================================================================== */
const PROJECTS = [
  {
    id: 'ecommerce',
    category: 'Full Stack E-Commerce',
    title: 'E-Commerce Website — AudioStore',
    description:
      'A sleek, conversion-focused wireless audio storefront featuring dynamic product filtering, secure cart & checkout flows, admin inventory management, and optimized MySQL queries.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL', 'Secure Checkout'],
    previewHTML: `
      <div class="mock-ecom" style="transform:none;">
        <img src="assets/images/project-headphones.jpg" alt="AudioStore E-Commerce" />
        <div class="mock-ecom-bar" style="height:26px;padding:0 14px;">
          <span class="mock-dots"><span style="width:7px;height:7px;"></span><span style="width:7px;height:7px;"></span><span style="width:7px;height:7px;"></span></span>
          <span style="font-size:0.72rem;color:#dbe0ff;font-weight:600;">AudioStore — Demo Preview</span>
        </div>
        <div class="mock-ecom-copy" style="left:28px;top:64px;">
          <strong style="font-size:1.55rem;margin-bottom:8px;">Wireless<br/>Pro Audio</strong>
          <small style="font-size:0.86rem;margin-bottom:14px;">Studio clarity with 40-hour battery life.</small>
          <span class="mock-ecom-btn" style="font-size:0.75rem;padding:7px 16px;">Explore Collection</span>
        </div>
      </div>`
  },
  {
    id: 'portfolio',
    category: 'Frontend & Motion',
    title: 'Developer Portfolio Website',
    description:
      'High-impact personal branding portfolio featuring electric-cyan cyber aesthetics, mouse-reactive 3D tilt cards, custom particle canvas, animated SVG accents, and silky page transitions.',
    tags: ['HTML5', 'CSS3', 'ES2024 JS', 'Canvas Particles', 'Responsive UI'],
    previewHTML: `
      <div class="mock-portfolio" style="transform:none;">
        <div class="mock-portfolio-nav" style="height:28px;padding:0 14px;font-size:0.7rem;">
          <strong style="color:#14faf8;">&lt;/&gt; DevPortfolio</strong>
          <span>Home · About · Projects · Contact</span>
        </div>
        <div class="mock-portfolio-body" style="padding:0 16px 0 32px;">
          <div class="mock-portfolio-copy">
            <h4 style="font-size:1.85rem;margin-bottom:8px;">Dream Big<br/><span>Build Bigger</span></h4>
            <small style="font-size:0.82rem;margin-bottom:14px;">Interactive Full Stack Showcase</small>
            <span class="mock-portfolio-pill" style="font-size:0.72rem;padding:6px 16px;">Launch Demo</span>
          </div>
          <div class="mock-portfolio-portrait"><img src="assets/images/hero-portrait.png" alt="Portfolio Portrait" /></div>
        </div>
      </div>`
  },
  {
    id: 'taskmanager',
    category: 'Full Stack SaaS App',
    title: 'Task Manager App',
    description:
      'Clean productivity workspace with role-based authentication, live status columns, priority tagging, instant search, and RESTful PHP/MySQL persistence built for speed and security.',
    tags: ['JavaScript', 'REST API', 'PHP 8', 'MySQL', 'Auth & RBAC'],
    previewHTML: `
      <div class="mock-tasks" style="transform:none;grid-template-columns:120px 1fr;">
        <div class="mock-tasks-side" style="padding:18px 12px;gap:12px;">
          <div class="mock-tasks-brand" style="height:22px;"></div>
          <div class="mock-tasks-navline active" style="height:10px;"></div>
          <div class="mock-tasks-navline" style="height:10px;"></div>
          <div class="mock-tasks-navline" style="height:10px;"></div>
          <div class="mock-tasks-navline" style="height:10px;width:65%;"></div>
        </div>
        <div class="mock-tasks-main" style="padding:20px 24px;gap:12px;">
          <div class="mock-tasks-title" style="font-size:1.15rem;"><span>My Tasks</span><span class="mock-tasks-add" style="width:24px;height:24px;font-size:1rem;">+</span></div>
          <div class="mock-task-row" style="padding:10px 14px;"><span class="mock-task-left" style="font-size:0.84rem;"><span class="mock-check done" style="width:13px;height:13px;"></span>JWT Authentication API</span><span class="mock-pill done" style="font-size:0.68rem;padding:4px 10px;">Done</span></div>
          <div class="mock-task-row" style="padding:10px 14px;"><span class="mock-task-left" style="font-size:0.84rem;"><span class="mock-check" style="width:13px;height:13px;"></span>Responsive Dashboard Polish</span><span class="mock-pill prog" style="font-size:0.68rem;padding:4px 10px;">Active</span></div>
          <div class="mock-task-row" style="padding:10px 14px;"><span class="mock-task-left" style="font-size:0.84rem;"><span class="mock-check" style="width:13px;height:13px;"></span>MySQL Query Optimization</span><span class="mock-pill rev" style="font-size:0.68rem;padding:4px 10px;">Review</span></div>
        </div>
      </div>`
  },
  {
    id: 'secshield',
    category: 'Cybersecurity',
    title: 'SecureAuth Portal',
    description:
      'Hardened authentication gateway implementing bcrypt hashing, CSRF token rotation, rate-limited login attempts, optional TOTP 2FA, and comprehensive security audit logging.',
    tags: ['OWASP', 'PHP 8', 'MySQL', 'CSRF/XSS Defense', 'Audit Logs'],
    previewHTML: `
      <div style="width:100%;height:100%;background:radial-gradient(circle at 50% 45%,rgba(20,250,248,0.22),#04131a 72%);display:grid;place-items:center;">
        <div style="text-align:center;">
          <svg viewBox="0 0 24 24" fill="#14faf8" width="68" height="68" style="filter:drop-shadow(0 0 18px rgba(20,250,248,0.75));margin:0 auto 10px;"><path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm0 8a1.5 1.5 0 0 1 1.5 1.5V13h.5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h.5v-1.5A1.5 1.5 0 0 1 12 10z"/></svg>
          <div style="font-size:1.35rem;font-weight:700;color:#fff;">SecureAuth Portal</div>
          <div style="color:#8cf9f6;font-size:0.86rem;">Zero-Trust Session &amp; RBAC Architecture</div>
        </div>
      </div>`
  },
  {
    id: 'analytics',
    category: 'Frontend UI',
    title: 'Analytics Dashboard',
    description:
      'High-clarity executive dashboard featuring responsive KPI cards, real-time animated chart transitions, dark-glass theme, and keyboard-accessible navigation.',
    tags: ['CSS Grid', 'JavaScript', 'SVG Charts', 'Dark UI'],
    previewHTML: `
      <div style="width:100%;height:100%;background:linear-gradient(145deg,#071d29,#041018);padding:34px;display:flex;flex-direction:column;justify-content:flex-end;gap:14px;">
        <div style="color:#14faf8;font-weight:600;">Monthly Performance Overview</div>
        <div style="display:flex;align-items:flex-end;gap:14px;height:130px;">
          <span style="flex:1;height:42%;background:linear-gradient(180deg,#14faf8,#06575c);border-radius:6px 6px 0 0;"></span>
          <span style="flex:1;height:70%;background:linear-gradient(180deg,#14faf8,#06575c);border-radius:6px 6px 0 0;"></span>
          <span style="flex:1;height:55%;background:linear-gradient(180deg,#14faf8,#06575c);border-radius:6px 6px 0 0;"></span>
          <span style="flex:1;height:94%;background:linear-gradient(180deg,#14faf8,#06575c);border-radius:6px 6px 0 0;"></span>
          <span style="flex:1;height:68%;background:linear-gradient(180deg,#14faf8,#06575c);border-radius:6px 6px 0 0;"></span>
          <span style="flex:1;height:86%;background:linear-gradient(180deg,#14faf8,#06575c);border-radius:6px 6px 0 0;"></span>
        </div>
      </div>`
  },
  {
    id: 'vulnscan',
    category: 'Security Tooling',
    title: 'Header Audit Utility',
    description:
      'Automated security posture checker inspecting HTTPS/HSTS enforcement, Content-Security-Policy headers, cookie flags, and common misconfigurations with actionable reports.',
    tags: ['Security', 'HTTP Headers', 'CSP', 'PHP CLI'],
    previewHTML: `
      <div style="width:100%;height:100%;background:linear-gradient(145deg,#081922,#030e14);padding:34px;font-family:var(--font-mono);font-size:0.9rem;color:#78f6f2;display:flex;flex-direction:column;gap:8px;justify-content:center;">
        <div style="color:#4de3d8;">$ audit --target https://client-app.io</div>
        <div style="color:#a7f3d0;">[PASS] HSTS + TLS 1.3 enforced</div>
        <div style="color:#a7f3d0;">[PASS] Prepared SQL statements verified</div>
        <div style="color:#a7f3d0;">[PASS] HttpOnly &amp; SameSite cookies active</div>
        <div style="color:#fde68a;">[INFO] Strict CSP upgrade ready</div>
        <div style="color:#14faf8;font-weight:700;">Overall Security Score: 96 / 100</div>
      </div>`
  }
];

/* ==========================================================================
   1. Hero Constellation Particle Field
   ========================================================================== */
class ParticleField {
  #canvas;
  #ctx;
  #particles = [];
  #mouse = { x: null, y: null, radius: 135 };
  #rafId = null;
  #width = 0;
  #height = 0;
  #resizeObserver;

  constructor(canvas) {
    this.#canvas = canvas;
    this.#ctx = canvas.getContext('2d');
    if (!this.#ctx || prefersReducedMotion) return;

    this.#resize();
    this.#seed();

    this.#resizeObserver = new ResizeObserver(() => {
      this.#resize();
      this.#seed();
    });
    this.#resizeObserver.observe(canvas.parentElement ?? document.body);

    const parent = canvas.parentElement ?? window;
    parent.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      this.#mouse.x = e.clientX - rect.left;
      this.#mouse.y = e.clientY - rect.top;
    });
    parent.addEventListener('pointerleave', () => {
      this.#mouse.x = null;
      this.#mouse.y = null;
    });

    this.#animate();
  }

  #resize() {
    const parent = this.#canvas.parentElement ?? document.body;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.#width = parent.clientWidth;
    this.#height = parent.clientHeight;
    this.#canvas.width = Math.max(1, Math.floor(this.#width * dpr));
    this.#canvas.height = Math.max(1, Math.floor(this.#height * dpr));
    this.#ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  #seed() {
    const count = clamp(Math.floor((this.#width * this.#height) / 17000), 26, 62);
    this.#particles = Array.from({ length: count }, () => ({
      x: Math.random() * this.#width,
      y: Math.random() * this.#height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.36 - 0.08,
      r: Math.random() * 2 + 0.8,
      alpha: Math.random() * 0.55 + 0.22
    }));
  }

  #animate = () => {
    const ctx = this.#ctx;
    ctx.clearRect(0, 0, this.#width, this.#height);

    for (let i = 0; i < this.#particles.length; i++) {
      const p = this.#particles[i];
      p.x += p.vx;
      p.y += p.vy;

      // Wrap seamlessly
      if (p.x < -10) p.x = this.#width + 10;
      if (p.x > this.#width + 10) p.x = -10;
      if (p.y < -10) p.y = this.#height + 10;
      if (p.y > this.#height + 10) p.y = -10;

      // Mouse gentle repulsion/glow
      if (this.#mouse.x !== null && this.#mouse.y !== null) {
        const dx = p.x - this.#mouse.x;
        const dy = p.y - this.#mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < this.#mouse.radius && dist > 1) {
          const force = (this.#mouse.radius - dist) / this.#mouse.radius;
          p.x += (dx / dist) * force * 1.1;
          p.y += (dy / dist) * force * 1.1;
        }
      }

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(20, 250, 248, ${p.alpha})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = 'rgba(20, 250, 248, 0.7)';
      ctx.fill();
      ctx.shadowBlur = 0;

      // Subtle connecting lines
      for (let j = i + 1; j < this.#particles.length; j++) {
        const q = this.#particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 105) {
          const opacity = (1 - dist / 105) * 0.14;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(20, 250, 248, ${opacity})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      // Connect to cursor
      if (this.#mouse.x !== null && this.#mouse.y !== null) {
        const mDist = Math.hypot(p.x - this.#mouse.x, p.y - this.#mouse.y);
        if (mDist < 130) {
          const opacity = (1 - mDist / 130) * 0.3;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(this.#mouse.x, this.#mouse.y);
          ctx.strokeStyle = `rgba(20, 250, 248, ${opacity})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }
    }

    this.#rafId = requestAnimationFrame(this.#animate);
  };
}

/* ==========================================================================
   2. Smooth Custom Dual-Layer Cursor + Page Ambient Aura
   ========================================================================== */
function initCursorEffects() {
  if (isCoarsePointer || prefersReducedMotion) return;

  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  const aura = document.getElementById('mouseAura');
  if (!dot || !ring) return;

  let tx = -100, ty = -100;
  let rx = -100, ry = -100;
  let ax = -100, ay = -100;
  let visible = false;

  const interactiveSelector = 'a, button, .tech-badge, .project-card, .service-card, input, textarea, [role="button"]';

  window.addEventListener('pointermove', (e) => {
    tx = e.clientX;
    ty = e.clientY;
    if (!visible) {
      visible = true;
      rx = tx; ry = ty; ax = tx; ay = ty;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
      aura?.classList.add('active');
    }
    const target = e.target;
    const isInteractive = target?.closest?.(interactiveSelector);
    ring.classList.toggle('hovering', Boolean(isInteractive));
  }, { passive: true });

  window.addEventListener('pointerdown', () => ring.classList.add('clicking'));
  window.addEventListener('pointerup', () => ring.classList.remove('clicking'));
  document.addEventListener('pointerleave', () => {
    visible = false;
    dot.style.opacity = '0';
    ring.style.opacity = '0';
    aura?.classList.remove('active');
  });

  const tick = () => {
    rx = lerp(rx, tx, 0.16);
    ry = lerp(ry, ty, 0.16);
    ax = lerp(ax, tx, 0.08);
    ay = lerp(ay, ty, 0.08);

    dot.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    if (aura) {
      aura.style.transform = `translate3d(${ax}px, ${ay}px, 0) translate(-50%, -50%)`;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ==========================================================================
   3. Hero Portrait Parallax & Subtle Scroll Depth
   ========================================================================== */
function initHeroParallax() {
  if (prefersReducedMotion) return;
  const stage = document.getElementById('portraitStage');
  const portrait = document.getElementById('heroPortrait');
  const motto = document.querySelector('.hero-motto');
  const hero = document.querySelector('.hero');
  if (!stage || !hero) return;

  let targetX = 0, targetY = 0;
  let curX = 0, curY = 0;

  hero.addEventListener('pointermove', (e) => {
    if (isCoarsePointer) return;
    const rect = hero.getBoundingClientRect();
    targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  }, { passive: true });

  hero.addEventListener('pointerleave', () => {
    targetX = 0;
    targetY = 0;
  });

  const loop = () => {
    if (isCoarsePointer || window.innerWidth <= 920) {
      stage.style.transform = '';
      if (portrait) portrait.style.transform = '';
      if (motto) motto.style.transform = '';
      requestAnimationFrame(loop);
      return;
    }

    curX = lerp(curX, targetX, 0.07);
    curY = lerp(curY, targetY, 0.07);
    const scrollOffset = clamp(window.scrollY * 0.12, 0, 48);

    stage.style.transform = `translate3d(${curX * 8}px, ${curY * 5 + scrollOffset}px, 0)`;
    if (portrait) {
      portrait.style.transform = `translate3d(${curX * 6}px, ${curY * 4}px, 0) scale(1.01)`;
    }
    if (motto) {
      motto.style.transform = `rotate(-10deg) translate3d(${curX * -14}px, ${curY * -10}px, 0)`;
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ==========================================================================
   4. Spotlight Cards + 3D Tilt Physics + Magnetic Buttons + Click Ripple
   ========================================================================== */
function initInteractiveSurfaces() {
  // Mouse-tracking radial spotlight glow
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }, { passive: true });
  });

  // 3D Tilt on Desktop
  if (!isCoarsePointer && !prefersReducedMotion) {
    document.querySelectorAll('.tilt-card').forEach((el) => {
      const maxTilt = Number(el.dataset.tiltMax || 6);
      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotY = (px - 0.5) * maxTilt * 2;
        const rotX = (0.5 - py) * maxTilt * 2;
        el.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-5px)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });

    // Magnetic Pull on CTA Buttons & Social Icons
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.26;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // Click Ripple Wave
  document.querySelectorAll('.ripple-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const circle = document.createElement('span');
      circle.className = 'ripple';
      circle.style.width = circle.style.height = `${size}px`;
      circle.style.left = `${e.clientX - rect.left - size / 2}px`;
      circle.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(circle);
      circle.addEventListener('animationend', () => circle.remove());
    });
  });
}

/* ==========================================================================
   5. Hero Role Typing Animation (Cycles smoothly after initial hold)
   ========================================================================== */
function initRoleTyping() {
  const el = document.getElementById('typedRole');
  if (!el || prefersReducedMotion) return;

  const roles = [
    'Full Stack Developer',
    'Web Security Specialist',
    'PHP & MySQL Engineer',
    'UI Animation Developer'
  ];

  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = false;

  const step = () => {
    const current = roles[roleIdx];
    if (deleting) {
      charIdx--;
      // Use zero-width space when empty so line box NEVER collapses vertically
      el.textContent = current.slice(0, charIdx) || '\u200B';
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(step, 340);
        return;
      }
      setTimeout(step, 38);
    } else {
      charIdx++;
      el.textContent = current.slice(0, charIdx) || '\u200B';
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(step, 2800);
        return;
      }
      setTimeout(step, 74);
    }
  };

  setTimeout(() => {
    deleting = true;
    step();
  }, 3400);
}

/* ==========================================================================
   6. Scroll Reveal, Skill Bars & Numeric Counters
   ========================================================================== */
function animateNumber(el, target, suffix = '', duration = 1350) {
  const start = performance.now();
  const update = (now) => {
    const progress = clamp((now - start) / duration, 0, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = `${Math.round(target * eased)}${suffix}`;
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

function initScrollAnimations() {
  const revealEls = document.querySelectorAll('[data-reveal]');
  const skillItems = document.querySelectorAll('.skill-item[data-skill]');
  const statCounters = document.querySelectorAll('[data-count]');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('revealed'));
    skillItems.forEach((item) => {
      const val = Number(item.dataset.skill || 0);
      const fill = item.querySelector('.skill-fill');
      const pct = item.querySelector('.skill-percent');
      if (fill) fill.style.width = `${val}%`;
      if (pct) pct.textContent = `${val}%`;
    });
    statCounters.forEach((el) => {
      el.textContent = `${el.dataset.count}${el.dataset.suffix || ''}`;
    });
    return;
  }

  const revealObs = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('revealed');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  revealEls.forEach((el) => revealObs.observe(el));

  const skillObs = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const item = entry.target;
      const val = Number(item.dataset.skill || 0);
      const fill = item.querySelector('.skill-fill');
      const pct = item.querySelector('.skill-percent');
      if (fill) {
        requestAnimationFrame(() => { fill.style.width = `${val}%`; });
      }
      if (pct) animateNumber(pct, val, '%', 1300);
      obs.unobserve(item);
    });
  }, { threshold: 0.25 });
  skillItems.forEach((item) => skillObs.observe(item));

  const statObs = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      animateNumber(el, Number(el.dataset.count || 0), el.dataset.suffix || '', 1400);
      obs.unobserve(el);
    });
  }, { threshold: 0.4 });
  statCounters.forEach((el) => statObs.observe(el));
}

/* ==========================================================================
   7. Header Scroll State, Progress Bar, Mobile Menu & Smooth Page Exit
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById('siteHeader');
  const progress = document.getElementById('scrollProgress');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('scrolled', y > 24);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  menuToggle?.addEventListener('click', () => {
    const open = navLinks?.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(Boolean(open)));
  });

  // Smooth fade transition between internal HTML pages
  document.querySelectorAll('a[href$=".html"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('http') || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const currentFile = window.location.pathname.split('/').pop() || 'index.html';
      if (href === currentFile) {
        navLinks?.classList.remove('open');
        return;
      }
      e.preventDefault();
      navLinks?.classList.remove('open');
      document.body.classList.add('page-exit');
      setTimeout(() => { window.location.href = href; }, 220);
    });
  });
}

/* ==========================================================================
   8. Project / Watch Portfolio Interactive Modal
   ========================================================================== */
function initPortfolioModal() {
  const backdrop = document.getElementById('portfolioModal');
  if (!backdrop) return;

  const preview = document.getElementById('modalPreview');
  const category = document.getElementById('modalCategory');
  const title = document.getElementById('modalTitle');
  const desc = document.getElementById('modalDesc');
  const tags = document.getElementById('modalTags');
  const closeBtn = document.getElementById('modalClose');
  const prevBtn = document.getElementById('modalPrevBtn');
  const nextBtn = document.getElementById('modalNextBtn');
  const watchBtn = document.getElementById('watchPortfolioBtn');

  let activeIdx = 0;

  const render = (idx) => {
    activeIdx = (idx + PROJECTS.length) % PROJECTS.length;
    const p = PROJECTS[activeIdx];
    preview.innerHTML = p.previewHTML;
    category.textContent = p.category;
    title.textContent = p.title;
    desc.textContent = p.description;
    tags.innerHTML = p.tags.map((t) => `<span class="tech-tag">${t}</span>`).join('');

    if (!prefersReducedMotion) {
      preview.animate(
        [{ opacity: 0.4, transform: 'scale(1.03)' }, { opacity: 1, transform: 'scale(1)' }],
        { duration: 320, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
      );
    }
  };

  const openModal = (idx = 0) => {
    render(idx);
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  watchBtn?.addEventListener('click', () => openModal(0));

  document.querySelectorAll('[data-project]').forEach((card) => {
    const id = card.dataset.project;
    const idx = Math.max(0, PROJECTS.findIndex((p) => p.id === id));
    card.addEventListener('click', () => openModal(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(idx);
      }
    });
  });

  closeBtn?.addEventListener('click', closeModal);
  prevBtn?.addEventListener('click', () => render(activeIdx - 1));
  nextBtn?.addEventListener('click', () => render(activeIdx + 1));
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (!backdrop.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') render(activeIdx - 1);
    if (e.key === 'ArrowRight') render(activeIdx + 1);
  });
}

/* ==========================================================================
   9. Projects Filter Tabs, FAQ Accordion & Contact Form Toast
   ========================================================================== */
function initFiltersAndFAQ() {
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  const cards = document.querySelectorAll('#projectsGrid [data-category]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      cards.forEach((card) => {
        const show = cat === 'all' || card.dataset.category === cat;
        if (show) {
          card.style.display = '';
          if (!prefersReducedMotion) {
            card.animate(
              [{ opacity: 0, transform: 'translateY(14px) scale(0.96)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }],
              { duration: 360, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
            );
          }
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  document.querySelectorAll('.faq-item .faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const answer = item.querySelector('.faq-a');
      const isOpen = item.classList.toggle('open');
      answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : '0px';
    });
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  const msg = document.getElementById('toastMessage');
  if (!toast || !msg) return;
  msg.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
}

function triggerPaperBoom(senderName = '') {
  if (!prefersReducedMotion) {
    const canvas = document.createElement('canvas');
    canvas.className = 'paper-boom-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const colors = [
      '#14faf8',
      '#25fffc',
      '#ffffff',
      '#ffd166',
      '#ff5d8f',
      '#38bdf8',
      '#a78bfa'
    ];
    const w = window.innerWidth;
    const h = window.innerHeight;
    const pieces = [];

    const spawnBurst = (originX, originY, count, angleMin, angleMax, speedMin, speedMax) => {
      for (let i = 0; i < count; i += 1) {
        const angle = angleMin + Math.random() * (angleMax - angleMin);
        const speed = speedMin + Math.random() * (speedMax - speedMin);
        pieces.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          w: 7 + Math.random() * 8,
          h: 4 + Math.random() * 7,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.24,
          tilt: Math.random() * Math.PI * 2,
          tiltSpeed: 0.08 + Math.random() * 0.14,
          drag: 0.975 + Math.random() * 0.015,
          gravity: 0.22 + Math.random() * 0.14,
          sway: Math.random() * Math.PI * 2,
          alpha: 1,
          ribbon: Math.random() > 0.72
        });
      }
    };

    // Center boom + dual side paper cannons
    spawnBurst(w * 0.5, h * 0.45, 70, -Math.PI, Math.PI, 4, 15);
    spawnBurst(w * 0.08, h * 0.85, 45, -Math.PI * 0.46, -Math.PI * 0.16, 10, 21);
    spawnBurst(w * 0.92, h * 0.85, 45, -Math.PI * 0.84, -Math.PI * 0.54, 10, 21);

    let frame = 0;
    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      let alive = 0;
      for (const p of pieces) {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.sway += 0.09;
        p.x += p.vx + Math.sin(p.sway) * 0.9;
        p.y += p.vy;
        p.rotation += p.rotSpeed;
        p.tilt += p.tiltSpeed;

        if (frame > 95) {
          p.alpha = Math.max(0, p.alpha - 0.016);
        }

        if (p.alpha > 0.01 && p.y < window.innerHeight + 60) {
          alive += 1;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.scale(1, Math.cos(p.tilt));
          ctx.fillStyle = p.color;
          if (p.ribbon) {
            ctx.fillRect(-p.w * 0.7, -p.h * 0.3, p.w * 1.4, p.h * 0.6);
          } else {
            ctx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
          }
          ctx.restore();
        }
      }

      if (alive > 0 && frame < 220) {
        requestAnimationFrame(render);
      } else {
        window.removeEventListener('resize', resize);
        canvas.remove();
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    requestAnimationFrame(render);
  }

  // Celebration overlay card
  const existing = document.getElementById('boomCelebration');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'boomCelebration';
  overlay.className = 'boom-celebration';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'boomTitle');

  const safeName = senderName
    ? senderName.replace(/[&<>"']/g, (ch) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ))
    : '';

  overlay.innerHTML = `
    <div class="boom-card">
      <div class="boom-badge" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" width="34" height="34">
          <path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <h3 class="boom-title" id="boomTitle">Your Message Is <span>Received!</span></h3>
      <p class="boom-text">
        ${safeName ? `Thank you, <strong>${safeName}</strong>! ` : 'Thank you! '}Your message has been received via WhatsApp. I will reply shortly.
      </p>
      <button type="button" class="btn btn-primary boom-close-btn">Awesome!</button>
    </div>
  `;

  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('open'));

  const closeOverlay = () => {
    overlay.classList.remove('open');
    window.removeEventListener('keydown', onKeyDown);
    setTimeout(() => overlay.remove(), 300);
  };

  const onKeyDown = (ev) => {
    if (ev.key === 'Escape') closeOverlay();
  };

  overlay.querySelector('.boom-close-btn')?.addEventListener('click', closeOverlay);
  overlay.addEventListener('click', (ev) => {
    if (ev.target === overlay) closeOverlay();
  });
  window.addEventListener('keydown', onKeyDown);

  setTimeout(() => {
    if (document.body.contains(overlay)) closeOverlay();
  }, 6500);
}

function initContactForms() {
  const WHATSAPP_NUMBER = '917845488701';
  const PENDING_KEY = 'vwPendingWhatsappReturn';
  const MAX_RETURN_AGE_MS = 30 * 60 * 1000;

  const readPending = () => {
    try {
      const raw = sessionStorage.getItem(PENDING_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  };

  const writePending = (data) => {
    try {
      sessionStorage.setItem(PENDING_KEY, JSON.stringify(data));
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
  };

  const clearPending = () => {
    try {
      sessionStorage.removeItem(PENDING_KEY);
    } catch (_) {
      // Ignore
    }
  };

  const markLeftPage = () => {
    const pending = readPending();
    if (pending && !pending.left) {
      pending.left = true;
      writePending(pending);
    }
  };

  const checkReturnedFromWhatsapp = () => {
    if (document.visibilityState === 'hidden') return;
    const pending = readPending();
    if (!pending) return;

    const elapsed = Date.now() - (pending.ts || 0);
    if (elapsed > MAX_RETURN_AGE_MS) {
      clearPending();
      return;
    }

    if (pending.left || elapsed >= 1500) {
      clearPending();
      triggerPaperBoom(pending.name || '');
    }
  };

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      markLeftPage();
    } else if (document.visibilityState === 'visible') {
      checkReturnedFromWhatsapp();
    }
  });
  window.addEventListener('blur', markLeftPage);
  window.addEventListener('pagehide', markLeftPage);
  window.addEventListener('focus', checkReturnedFromWhatsapp);
  window.addEventListener('pageshow', checkReturnedFromWhatsapp);

  // Also check on load in case mobile navigated back to the page
  checkReturnedFromWhatsapp();

  document.querySelectorAll('[data-contact-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('[name="name"]')?.value.trim();
      const email = form.querySelector('[name="email"]')?.value.trim();
      const subject = form.querySelector('[name="subject"]')?.value.trim();
      const message = form.querySelector('[name="message"]')?.value.trim();

      if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter your name, a valid email, and a message.');
        return;
      }

      const lines = [
        'Hello Vigneshwaran,',
        '',
        '*New Portfolio Contact Message*',
        `*Name:* ${name}`,
        `*Email:* ${email}`
      ];
      if (subject) {
        lines.push(`*Project Type:* ${subject}`);
      }
      lines.push('*Message:*', message);

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;

      writePending({ name, ts: Date.now(), left: false });

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalHTML = submitBtn?.innerHTML;
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>✓ Opening WhatsApp...</span>';
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalHTML;
        }, 2200);
      }

      const popup = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      if (!popup) {
        markLeftPage();
        window.location.href = whatsappUrl;
      }

      form.reset();
      showToast(
        navigator.onLine
          ? `Opening WhatsApp to send your message, ${name}!`
          : `Opening WhatsApp with your message, ${name}. Send once online.`
      );
    });
  });
}

/* ==========================================================================
   10. Progressive Web App (Service Worker, Offline Toast & Install Prompt)
   ========================================================================== */
function initPWA() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch((err) => {
        console.warn('Service worker registration failed:', err);
      });
    });
  }

  window.addEventListener('offline', () => {
    showToast('You are offline. Cached pages remain available.');
  });

  window.addEventListener('online', () => {
    showToast('Back online!');
  });

  let deferredPrompt = null;
  let installWrap = null;

  const hideInstallBanner = () => {
    if (installWrap) {
      installWrap.classList.remove('visible');
    }
  };

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;

    if (sessionStorage.getItem('pwaInstallDismissed') === '1') return;

    if (!installWrap) {
      installWrap = document.createElement('div');
      installWrap.className = 'pwa-install-wrap';
      installWrap.innerHTML = `
        <button type="button" class="pwa-install-btn" aria-label="Install portfolio app">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" width="17" height="17" aria-hidden="true">
            <path d="M12 3v12m0 0l-4-4m4 4l4-4" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke-linecap="round"/>
          </svg>
          <span>Install App</span>
        </button>
        <button type="button" class="pwa-install-dismiss" aria-label="Dismiss install prompt">×</button>
      `;

      const installBtn = installWrap.querySelector('.pwa-install-btn');
      const dismissBtn = installWrap.querySelector('.pwa-install-dismiss');

      installBtn?.addEventListener('click', async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        try {
          await deferredPrompt.userChoice;
        } finally {
          deferredPrompt = null;
          hideInstallBanner();
        }
      });

      dismissBtn?.addEventListener('click', () => {
        sessionStorage.setItem('pwaInstallDismissed', '1');
        hideInstallBanner();
      });

      document.body.appendChild(installWrap);
    }

    requestAnimationFrame(() => installWrap.classList.add('visible'));
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    hideInstallBanner();
    showToast('App installed! You can now use this site offline.');
  });
}

/* ==========================================================================
   Animated Cyber Preloader Controller
   ========================================================================== */
function initPreloader() {
  const loader = document.getElementById('siteLoader');
  if (!loader) {
    requestAnimationFrame(() => document.body.classList.add('page-ready'));
    return;
  }

  const fill = document.getElementById('loaderFill');
  const percentEl = document.getElementById('loaderPercent');
  const statusEl = document.getElementById('loaderStatus');
  const statuses = [
    'Initializing Interface...',
    'Loading Visual Assets...',
    'Syncing Animations...',
    'Ready to Launch'
  ];

  document.body.classList.add('is-loading');

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    if (fill) fill.style.width = '100%';
    if (percentEl) percentEl.textContent = '100%';
    if (statusEl) statusEl.textContent = 'Ready to Launch';
    document.body.classList.add('page-ready');
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.classList.remove('is-loading');
    }, 180);
    setTimeout(() => loader.remove(), 880);
  };

  if (prefersReducedMotion) {
    finish();
    return;
  }

  const duration = 1250;
  const start = performance.now();
  const tick = (now) => {
    const progress = clamp((now - start) / duration, 0, 1);
    const eased = 1 - Math.pow(1 - progress, 2.4);
    const pct = Math.round(eased * 100);
    if (fill) fill.style.width = `${pct}%`;
    if (percentEl) percentEl.textContent = `${pct}%`;
    if (statusEl) {
      const idx = Math.min(statuses.length - 1, Math.floor(eased * statuses.length));
      statusEl.textContent = statuses[idx];
    }
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      finish();
    }
  };
  requestAnimationFrame(tick);

  // Hard safety fallback so the loader never stalls
  window.addEventListener('load', () => setTimeout(finish, 900), { once: true });
  setTimeout(finish, 2600);
}

/* ==========================================================================
   Bootstrap All Modules
   ========================================================================== */
function bootstrap() {
  initPreloader();

  const canvas = document.getElementById('hero-particles');
  if (canvas) new ParticleField(canvas);

  initNavigation();
  initCursorEffects();
  initHeroParallax();
  initInteractiveSurfaces();
  initRoleTyping();
  initScrollAnimations();
  initPortfolioModal();
  initFiltersAndFAQ();
  initContactForms();
  initPWA();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
