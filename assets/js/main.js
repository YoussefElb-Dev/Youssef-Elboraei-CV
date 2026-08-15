/* =====================================================================
   Youssef Elboraei — Curriculum Vitae
   Vanilla JavaScript. No frameworks, no dependencies, no build step.
   ===================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------
     Helpers
  ------------------------------------------------------------------ */
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const lerp  = (a, b, t) => a + (b - a) * t;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function readVar(name, fallback) {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }

  /* ==================================================================
     DATA
  ================================================================== */
  /* Conservative calibration.
     "Advanced" is reserved for tools behind a shipped, deployed project.
     Anything the CV itself calls "basic", "foundations" or "beginner" stays in the
     bottom two tiers regardless of how it feels. Tiers: Advanced 85+ ·
     Proficient 70-84 · Working 55-69 · Foundations/Beginner <55. */
  const SKILL_GROUPS = [
    {
      id: 'web', label: 'Programming & Web',
      items: [
        ['HTML5', 88, 'Advanced'], ['CSS3', 86, 'Advanced'], ['JavaScript (ES6+)', 85, 'Advanced'],
        ['Responsive development', 84, 'Proficient'], ['Git & GitHub', 78, 'Proficient'],
        ['Progressive Web Apps', 76, 'Proficient'], ['TypeScript', 74, 'Proficient'],
        ['React', 74, 'Proficient'], ['Browser storage APIs', 74, 'Proficient'],
        ['Vercel', 72, 'Proficient'], ['Vite', 70, 'Proficient'],
        ['REST integrations', 70, 'Proficient'], ['Three.js', 66, 'Working'],
        ['Supabase', 60, 'Working'], ['Python', 58, 'Working'],
        ['Expo', 48, 'Foundations'], ['Java', 45, 'Foundations']
      ]
    },
    {
      id: 'ai', label: 'Automation & AI',
      items: [
        ['AI-assisted website creation', 78, 'Proficient'], ['Prompt engineering', 74, 'Proficient'],
        ['AI provider integrations', 70, 'Proficient'], ['Configurable REST adapters', 70, 'Proficient'],
        ['Automated form / data workflows', 52, 'Beginner'],
        ['Classification & messaging workflows', 50, 'Beginner'],
        ['n8n workflow automation', 42, 'Beginner']
      ]
    },
    {
      id: 'eng', label: 'Engineering & Design',
      items: [
        ['Robotics systems', 80, 'Proficient'], ['Mechanical assembly', 76, 'Proficient'],
        ['Aerospace principles', 74, 'Proficient'], ['3D visualisation', 68, 'Working'],
        ['SolidWorks CAD', 66, 'Working'], ['Technical blueprints', 66, 'Working'],
        ['Microcontrollers', 64, 'Working'], ['Hardware synthesis', 62, 'Working'],
        ['Structural testing', 62, 'Working']
      ]
    },
    {
      id: 'sci', label: 'Research & Science',
      items: [
        ['APA 7 academic writing', 82, 'Proficient'], ['Aeronautical systems analysis', 78, 'Proficient'],
        ['Literature review', 78, 'Proficient'], ['Climate-impact research', 76, 'Proficient'],
        ['Human physiology', 76, 'Proficient'], ['Neurological anatomy', 74, 'Proficient'],
        ['Data analysis', 68, 'Working'], ['Biomedical research', 64, 'Working'],
        ['Medical technology', 62, 'Working'], ['POS systems', 55, 'Working']
      ]
    },
    {
      id: 'pro', label: 'Professional & Leadership',
      items: [
        ['Technical communication', 84, 'Proficient'], ['Teaching & mentoring', 82, 'Proficient'],
        ['Cross-cultural adaptability', 82, 'Proficient'], ['Crisis response', 80, 'Proficient'],
        ['Microsoft Office', 80, 'Proficient'], ['Team leadership', 78, 'Proficient'],
        ['Conflict resolution', 78, 'Proficient'], ['Complex problem solving', 78, 'Proficient'],
        ['Canva', 78, 'Proficient'], ['Public speaking', 76, 'Proficient'],
        ['Project management', 70, 'Proficient']
      ]
    }
  ];

  const RADAR = [
    ['Software & Web', 78], ['Research & Science', 76], ['Engineering & CAD', 70],
    ['Leadership', 80], ['Aviation & Aerospace', 74], ['Automation & AI', 58]
  ];

  const ICONS = {
    exam: '<path d="M4 5.5A2.5 2.5 0 016.5 3H19v14H6.5A2.5 2.5 0 004 19.5z"/><path d="M4 19.5A2.5 2.5 0 016.5 17H19v4H6.5A2.5 2.5 0 014 19.5z"/><path d="M9 8h6M9 11.5h4"/>',
    desk: '<rect x="2.5" y="4" width="19" height="12.5" rx="2"/><path d="M8 20h8M12 16.5V20"/><path d="M6.5 8.5h5M6.5 12h8"/>',
    food: '<path d="M6 3v8a3 3 0 006 0V3"/><path d="M9 11v10"/><path d="M17.5 3c-1.6 1.6-2.5 3.8-2.5 6.2 0 1.6.6 2.6 2 3.1V21"/>',
    photo: '<rect x="3" y="5.5" width="18" height="14" rx="2.5"/><circle cx="9" cy="10.5" r="1.8"/><path d="M3 17l5-4.5 4 3.5 3-2.5 6 5"/>',
    voxel: '<path d="M12 2.8l8.2 4.7v9.4L12 21.6 3.8 16.9V7.5z"/><path d="M3.8 7.5L12 12.2l8.2-4.7M12 12.2v9.4"/>',
    robot: '<rect x="4.5" y="8" width="15" height="11" rx="2.6"/><path d="M12 8V4.5M12 4.5a1.6 1.6 0 110-.1z"/><circle cx="9" cy="13" r="1.2"/><circle cx="15" cy="13" r="1.2"/><path d="M2.5 12v3M21.5 12v3M9.5 16.5h5"/>'
  };

  const PROJECTS = [
    {
      id: 'permitready', title: 'PermitReady', year: '2025', icon: 'exam',
      eyebrow: 'Flagship application',
      subtitle: 'New York DMV Exam Simulator',
      stack: 'React · TypeScript · Vite · Supabase / Expo prototyping · PWA · AI integrations',
      tags: ['React', 'TypeScript', 'PWA', 'AI', 'Supabase'],
      filters: ['software', 'ai'],
      desc: 'A gamified New York permit-test preparation engine with realistic exam rules, dynamic state management, study workflows, and progress tracking.',
      metrics: [['1,200', 'Question bank'], ['100', 'Full-exam questions'], ['100%', 'Offline capable']],
      bullets: [
        'Designed and deployed a gamified New York permit-test preparation engine with realistic exam rules, dynamic state management, study workflows, and progress tracking.',
        'Built a 1,200-question offline bank, 20-question mock exams, a timed 100-question full-length exam, custom test generation, mistakes review, analytics, accessibility settings, XP, and test history.',
        'Implemented an installable offline web app with a service worker, locally bundled traffic-sign assets and handbook materials, persistent question rotation, and validation tooling.',
        'Added optional multi-provider AI test generation with validation and privacy-conscious session-only API settings; developed full-stack/mobile concepts using Supabase and Expo.'
      ],
      link: 'https://github.com/YoussefElb-Dev/PermitReady'
    },
    {
      id: 'servicedesk', title: 'ServiceDesk OS Simulator', year: '2025', icon: 'desk',
      eyebrow: 'Training simulator',
      subtitle: 'Browser-based IT service-desk environment',
      stack: 'HTML5 · CSS3 · JavaScript · Browser speech APIs · REST / AI integration',
      tags: ['JavaScript', 'Speech API', 'Simulation', 'AI'],
      filters: ['software', 'ai'],
      desc: 'A full IT service-desk training simulator with SLA scoring, technical evidence gates, ticket workflows, and a functional simulated remote desktop.',
      metrics: [['12', 'Incident scenarios'], ['144', 'Employee directory'], ['16', 'Server rack']],
      bullets: [
        'Developed a comprehensive browser-based IT service-desk training simulator with 12 incident scenarios, SLA scoring, technical evidence gates, ticket workflows, and resolution validation.',
        'Created a searchable 144-employee company directory, identity and MFA actions, a 16-server infrastructure rack, network topology, monitoring charts, change logs, and production-style operations.',
        'Built a functional simulated remote desktop with troubleshooting tools, service recovery, security controls, event logs, device management, VPN diagnostics, support chat, and evidence capture.',
        'Implemented voice-based caller simulation, 15 searchable runbooks, offline functionality, and safer session-only handling for optional AI API keys.'
      ],
      link: 'https://github.com/YoussefElb-Dev/ServiceDeskSimulator'
    },
    {
      id: 'nutrix', title: 'Nutrix', year: '2024', icon: 'food',
      eyebrow: 'Consumer web app',
      subtitle: 'Living Food Intelligence',
      stack: 'HTML5 · CSS3 · JavaScript · Interactive UI and local state',
      tags: ['JavaScript', 'UI/UX', 'Education', 'Health'],
      filters: ['software'],
      desc: 'A multi-page food intelligence application that turns nutrition facts, ingredients, additives and halal guidance into an accessible visual system.',
      metrics: [['Multi', 'Page catalogues'], ['Mifflin', 'St Jeor engine'], ['AA', 'High contrast']],
      bullets: [
        'Built a multi-page food intelligence application explaining nutrition facts, ingredients, sweets, additives, dietary information, and halal guidance in an accessible visual system.',
        'Developed food and sweets catalogues, an ingredient-analysis laboratory, favorites, focus mode, food comparison concepts, and an educational Mifflin-St Jeor calorie estimator.',
        'Designed a responsive, high-contrast interface that translates technical nutrition and chemical terminology into understandable consumer information.'
      ],
      link: 'https://github.com/YoussefElb-Dev/Food-Information-Website'
    },
    {
      id: 'yoyoedits', title: 'YoYoEdits', year: '2024', icon: 'photo',
      eyebrow: 'Privacy-first tool',
      subtitle: 'Browser Photo Editor',
      stack: 'Vanilla JavaScript · CSS filters · Canvas export · Configurable REST adapter',
      tags: ['Vanilla JS', 'Canvas', 'Privacy', 'AI'],
      filters: ['software', 'ai'],
      desc: 'A photo editor that runs with no accounts, no external libraries, and no required online assets — image processing stays on the device.',
      metrics: [['3', 'Export formats'], ['0', 'External libraries'], ['0', 'Accounts required']],
      bullets: [
        'Created a privacy-focused browser photo editor that operates without accounts, external libraries, or required online assets.',
        'Implemented GPU-friendly real-time manual adjustments and local export to PNG, JPEG, and WebP formats.',
        'Built a configurable AI Studio REST adapter supporting multiple authentication methods, multipart or base64 uploads, custom fields, models, endpoints, and response paths.',
        'Kept manual image processing local and designed session-only API-key behavior for safer testing.'
      ],
      link: 'https://github.com/YoussefElb-Dev/YOYOEdits'
    },
    {
      id: 'voxel', title: 'Browser Voxel Game Engine', year: '2024', icon: 'voxel',
      eyebrow: 'Graphics engineering',
      subtitle: '3D rendering directly in the browser',
      stack: 'JavaScript · Three.js · WebGL concepts',
      tags: ['Three.js', 'WebGL', '3D', 'Performance'],
      filters: ['software', '3d'],
      desc: 'A 3D voxel rendering engine architected from the ground up in the browser, with real-time mesh generation and camera projection work.',
      metrics: [['Real-time', 'Rendering'], ['Custom', 'Mesh generation'], ['3D', 'Camera matrices']],
      bullets: [
        'Architected and programmed a 3D voxel rendering engine directly in the browser using JavaScript and Three.js.',
        'Optimized real-time performance, camera projection matrices, mesh generation, scene rendering, and interactive browser graphics.',
        'Applied 3D web-development tools to convert complex spatial and engineering concepts into interactive visual experiences.'
      ]
    },
    {
      id: 'robotics', title: 'Robotics & Engineering Portfolio', year: '2020 — 2023', icon: 'robot',
      eyebrow: 'Hardware portfolio',
      subtitle: '20+ hands-on engineering builds',
      stack: 'SolidWorks · Microcontrollers · Mechanical systems · Structural testing',
      tags: ['SolidWorks', 'Robotics', 'ROV', 'Hardware'],
      filters: ['hardware'],
      desc: 'More than twenty extracurricular engineering projects — custom robotic constructs, microcontrollers, hardware synthesis and structural testing.',
      metrics: [['20+', 'Projects built'], ['195h', 'ROV training'], ['2nd', 'MATE regional']],
      bullets: [
        'Completed more than 20 hands-on extracurricular engineering projects involving mechanical assembly, custom robotic constructs, microcontrollers, hardware synthesis, and structural testing.',
        'Designed physical components and technical concepts with SolidWorks for robotics applications and collaborated on advanced projects with attention to engineering principles and build reliability.',
        'Completed 195 hours of ROV training, achieved second place in a MATE ROV regional competition, qualified internationally, and participated in global and regional robotics programs.'
      ]
    }
  ];

  const PROJECT_FILTERS = [
    ['all', 'All work'], ['software', 'Software'], ['ai', 'AI & automation'],
    ['3d', '3D & graphics'], ['hardware', 'Hardware & robotics']
  ];

  const CERTS = [
    {
      file: 'cert-mate-rov-international', year: '2023',
      title: 'MATE ROV International Participation',
      issuer: 'MATE Inspiration for Innovation · Longmont, Colorado',
      detail: 'Eternal team · Vortex Robotics · International competition',
      alt: 'Certificate of Participation, MATE ROV Competition, Longmont Colorado 2023, Eternal / Vortex Robotics'
    },
    {
      file: 'cert-vortex-academy-rov', year: '2023',
      title: 'Vortex Academy ROV Training',
      issuer: 'Vortex Academy · Granted 13 November 2023',
      detail: '195 training hours · 2nd place, MATE ROV regional · Qualified internationally',
      alt: 'Vortex Academy certificate for completing 195 hours of ROV training and achieving second place'
    },
    {
      file: 'cert-yesist12', year: '2022',
      title: "YESIST'12 Certificate of Participation",
      issuer: 'IEEE Eta Kappa Nu Mu Beta Chapter · AASTMT, Abu Kir Campus',
      detail: 'Preliminary round · College of Engineering and Technology',
      alt: "YESIST'12 2022 certificate of participation, preliminary round, IEEE-HKN and AASTMT"
    },
    {
      file: 'cert-computer-vision', year: '2022',
      title: 'Computer Vision — Self-Driving Car',
      issuer: 'Egypt Makes Electronics · Ideaspace · EME Innovation Hub Borg',
      detail: '30-hour course · 15 April 2022',
      alt: 'Certificate for completing a 30-hour Computer Vision self-driving car course'
    },
    {
      file: 'cert-java-programming', year: '2022',
      title: 'Introduction to Programming Using Java',
      issuer: 'Arab Academy for Science, Technology & Maritime Transport',
      detail: '48 hours · 16 sessions · Final grade A · 23 Jun — 29 Aug 2022',
      alt: 'AASTMT certificate for Introduction to Programming Using Java language, final grade A'
    },
    {
      file: 'cert-machine-learning', year: '2022',
      title: 'Machine Learning Internship',
      issuer: 'Egypt Makes Electronics · Sponsored by ITIDA · Managed by Ideaspace',
      detail: '50 hours · Verified certificate issued 2 October 2022',
      alt: 'Verified certificate for a 50-hour Machine Learning track within the EME internship program'
    },
    {
      file: 'cert-micromouse', year: '2022',
      title: 'Micromouse Challenge Achievement',
      issuer: 'Egypt Makes Electronics Innovation Hub Borg',
      detail: 'Junior robotics challenge · Project-based open-source robots · 15 August 2022',
      alt: 'Certificate awarded for an honorable achievement in the Micromouse challenge for juniors'
    },
    {
      file: 'cert-mate-egypt-regional', year: '2022',
      title: 'MATE Egypt Regional ROV Competition',
      issuer: 'MATE ROV Competition · Hosted at AASTMT',
      detail: 'Certificate of participation · 19–21 May 2022 · Strategic partner NTRA',
      alt: 'MATE Egypt Regional ROV Competition 2022 certificate of participation'
    },
    {
      file: 'cert-robofest', year: '2020',
      title: 'Robofest World Championship — RoboArts',
      issuer: 'Lawrence Technological University · Southfield, Michigan, USA',
      detail: 'Jr. RoboArts team Robodance (3737-1) · 11 September 2020',
      alt: 'Robofest 2020 World Championship RoboArts certificate of achievement from Lawrence Tech'
    }
  ];

  const HONORS = [
    ['ROV', 'Vortex Academy ROV Training', '195 hours · regional second place · international qualification', '2023'],
    ['INT', 'MATE ROV International Participation', 'Eternal team · Longmont, Colorado', '2023'],
    ['IEEE', "YESIST'12 Certificate of Participation", 'Preliminary round · IEEE-HKN / AASTMT', '2022'],
    ['CV', 'Computer Vision — Self-Driving Car', '30-hour course · Egypt Makes Electronics', '2022'],
    ['JAVA', 'Introduction to Programming Using Java', '48 hours · final grade A · AASTMT', '2022'],
    ['ML', 'Machine Learning Internship', '50 hours · Egypt Makes Electronics', '2022'],
    ['MM', 'Micromouse Challenge Achievement', 'Junior Robotics Challenge · Innovation Hub Borg', '2022'],
    ['MATE', 'MATE Egypt Regional ROV Competition', 'Certificate of participation · AASTMT', '2022'],
    ['RBF', 'Robofest World Championship RoboArts', 'Jr. RoboArts team · Lawrence Technological University', '2020']
  ];

  const INTERESTS = [
    'Aerospace engineering', 'Aviation', 'Computer science', 'Artificial intelligence', 'Robotics',
    'Biomedical technology', 'Medical technology', 'Technical education', 'Full-stack development',
    'Human performance research'
  ];

  const ROLES = [
    'aeronautics research', 'full-stack software', 'robotics & ROV systems',
    'biomedical technology', 'SolidWorks & CAD', '3D web experiences', 'technical teaching'
  ];

  /* ==================================================================
     PRELOADER
  ================================================================== */
  (function preloader() {
    const el = $('#preloader');
    if (!el) return;
    const bar = $('#preloaderBar'), pct = $('#preloaderPct'),
          water = $('#preloaderWater'), ring = $('#preloaderRing');
    const CIRC = 2 * Math.PI * 54;
    let p = 0, done = false;

    const set = (v) => {
      p = clamp(v, 0, 100);
      if (bar) bar.style.width = p + '%';
      if (pct) pct.textContent = Math.round(p);
      if (water) water.style.height = p + '%';
      if (ring) ring.style.strokeDashoffset = String(CIRC * (1 - p / 100));
    };
    set(0);

    const tick = setInterval(() => {
      if (done) return;
      set(p + (p < 70 ? Math.random() * 9 + 4 : Math.random() * 3 + 1));
      if (p >= 96) clearInterval(tick);
    }, 130);

    const finish = () => {
      if (done) return;
      done = true;
      clearInterval(tick);
      set(100);
      setTimeout(() => {
        el.classList.add('is-done');
        document.body.classList.remove('is-locked');
        setTimeout(() => el.remove(), 800);
        window.dispatchEvent(new CustomEvent('cv:ready'));
      }, 420);
    };

    document.body.classList.add('is-locked');
    if (document.readyState === 'complete') setTimeout(finish, 500);
    else window.addEventListener('load', () => setTimeout(finish, 450));
    setTimeout(finish, 5000); // hard safety net
  })();

  /* ==================================================================
     THEME
  ================================================================== */
  const Theme = (function () {
    const root = document.documentElement;
    const btn = $('#themeBtn');
    const KEY = 'ye-cv-theme';

    function apply(mode, announce) {
      root.setAttribute('data-theme', mode);
      if (btn) btn.setAttribute('aria-pressed', mode === 'deep' ? 'true' : 'false');
      const meta = $('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', mode === 'deep' ? '#04182a' : '#012a4a');
      try { localStorage.setItem(KEY, mode); } catch (e) { /* private mode */ }
      window.dispatchEvent(new CustomEvent('cv:theme', { detail: mode }));
      if (announce) Toast.show(mode === 'deep' ? 'Deep-dive mode on' : 'Surface mode on');
    }

    let saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* noop */ }
    if (!saved) saved = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'deep' : 'surface';
    apply(saved, false);

    function toggle() { apply(root.getAttribute('data-theme') === 'deep' ? 'surface' : 'deep', true); }
    if (btn) btn.addEventListener('click', toggle);
    return { toggle, current: () => root.getAttribute('data-theme') };
  })();

  /* ==================================================================
     TOASTS
  ================================================================== */
  const Toast = (function () {
    const host = $('#toasts');
    const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';
    function show(msg, ms = 2400) {
      if (!host) return;
      const t = document.createElement('div');
      t.className = 'toast';
      t.innerHTML = CHECK + '<span>' + esc(msg) + '</span>';
      host.appendChild(t);
      setTimeout(() => {
        t.classList.add('is-out');
        setTimeout(() => t.remove(), 320);
      }, ms);
    }
    return { show };
  })();

  /* ==================================================================
     OVERLAY MANAGER (scroll lock + focus restore)
  ================================================================== */
  const Overlay = (function () {
    const stack = [];
    function open(el, focusEl) {
      if (!el || stack.includes(el)) return;
      el.__returnFocus = document.activeElement;
      el.hidden = false;
      stack.push(el);
      document.body.classList.add('is-locked');
      requestAnimationFrame(() => {
        el.classList.add('is-open');
        (focusEl || el.querySelector('input, button, [tabindex]'))?.focus?.();
      });
    }
    function close(el) {
      if (!el || !stack.includes(el)) return;
      el.classList.remove('is-open');
      stack.splice(stack.indexOf(el), 1);
      if (!stack.length) document.body.classList.remove('is-locked');
      setTimeout(() => {
        el.hidden = true;
        el.__returnFocus?.focus?.();
      }, 320);
    }
    function top() { return stack[stack.length - 1] || null; }
    function isOpen(el) { return stack.includes(el); }

    // Focus trap
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const cur = top();
      if (!cur) return;
      const f = $$('a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])', cur)
        .filter((n) => n.offsetParent !== null || n === document.activeElement);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    return { open, close, top, isOpen };
  })();

  /* ==================================================================
     CUSTOM CURSOR
  ================================================================== */
  (function cursor() {
    if (isTouch || prefersReduced) return;
    const dot = $('#cursorDot'), ring = $('#cursorRing');
    if (!dot || !ring) return;
    let mx = -100, my = -100, rx = -100, ry = -100, shown = false;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      if (!shown) { shown = true; dot.style.opacity = '1'; ring.style.opacity = '1'; }
      dot.style.transform = `translate(${mx - 3.5}px, ${my - 3.5}px)`;
    }, { passive: true });

    document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; shown = false; });

    (function loop() {
      rx = lerp(rx, mx, 0.16); ry = lerp(ry, my, 0.16);
      const s = ring.classList.contains('is-hot') ? 28 : 17;
      ring.style.transform = `translate(${rx - s}px, ${ry - s}px)`;
      requestAnimationFrame(loop);
    })();

    const HOT = 'a, button, .project, .cert, .tilt, input, textarea, .cstc__node, [role="switch"]';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest?.(HOT)) ring.classList.add('is-hot');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest?.(HOT)) ring.classList.remove('is-hot');
    });
  })();

  /* ==================================================================
     AMBIENT BUBBLES
  ================================================================== */
  (function bubbles() {
    if (prefersReduced) return;
    const cv = $('#bubbleCanvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, dpr = 1, parts = [], raf = null, visible = true;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      cv.style.width = w + 'px'; cv.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = clamp(Math.round(w / 26), 22, 60);
      parts = Array.from({ length: n }, spawn);
    }
    function spawn() {
      return {
        x: Math.random() * w, y: h + Math.random() * h,
        r: Math.random() * 4.2 + 1.1, sp: Math.random() * 0.55 + 0.16,
        drift: (Math.random() - 0.5) * 0.42, ph: Math.random() * Math.PI * 2,
        a: Math.random() * 0.4 + 0.14
      };
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      const deep = Theme.current() === 'deep';
      for (const p of parts) {
        p.y -= p.sp; p.ph += 0.017;
        p.x += Math.sin(p.ph) * p.drift;
        if (p.y < -20) { Object.assign(p, spawn(), { y: h + 20 }); }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.strokeStyle = deep ? `rgba(169,214,229,${p.a})` : `rgba(44,125,160,${p.a * 0.75})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(p.x - p.r * 0.3, p.y - p.r * 0.3, p.r * 0.28, 0, Math.PI * 2);
        ctx.fillStyle = deep ? `rgba(255,255,255,${p.a * 0.6})` : `rgba(137,194,217,${p.a * 0.5})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    }
    function start() { if (!raf && visible) draw(); }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      visible = !document.hidden;
      visible ? start() : stop();
    });
    start();
  })();

  /* ==================================================================
     HERO OCEAN CANVAS
  ================================================================== */
  (function ocean() {
    const cv = $('#oceanCanvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, dpr = 1, t = 0, raf = null, visible = true, inView = true;

    const LAYERS = [
      { amp: 15, len: 0.0062, sp: 0.0130, y: 0.34, o: 0.20 },
      { amp: 21, len: 0.0044, sp: 0.0094, y: 0.48, o: 0.26 },
      { amp: 27, len: 0.0033, sp: 0.0067, y: 0.63, o: 0.34 },
      { amp: 20, len: 0.0051, sp: 0.0048, y: 0.79, o: 0.46 }
    ];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = cv.getBoundingClientRect();
      w = r.width; h = r.height || 1;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function palette() {
      return Theme.current() === 'deep'
        ? ['#0a3a5c', '#0d4a72', '#125d8c', '#1a6fa3']
        : ['#a9d6e5', '#89c2d9', '#61a5c2', '#2c7da0'];
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const cols = palette();
      LAYERS.forEach((L, i) => {
        const base = h * L.y;
        ctx.beginPath();
        ctx.moveTo(0, h);
        ctx.lineTo(0, base);
        for (let x = 0; x <= w; x += 6) {
          const y = base
            + Math.sin(x * L.len + t * L.sp * 60) * L.amp
            + Math.sin(x * L.len * 2.4 + t * L.sp * 92) * (L.amp * 0.34);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        const g = ctx.createLinearGradient(0, base - L.amp, 0, h);
        g.addColorStop(0, cols[i] + Math.round(L.o * 255).toString(16).padStart(2, '0'));
        g.addColorStop(1, cols[i] + Math.round(Math.min(L.o * 1.9, 1) * 255).toString(16).padStart(2, '0'));
        ctx.fillStyle = g;
        ctx.fill();
      });
      t += prefersReduced ? 0 : 1;
      raf = requestAnimationFrame(draw);
    }
    function start() { if (!raf && visible && inView) draw(); }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }

    resize();
    window.addEventListener('resize', () => { resize(); if (prefersReduced) { stop(); draw(); stop(); } }, { passive: true });
    window.addEventListener('cv:theme', () => { if (prefersReduced) { stop(); draw(); stop(); } });
    document.addEventListener('visibilitychange', () => { visible = !document.hidden; visible ? start() : stop(); });

    const hero = $('.hero');
    if (hero && 'IntersectionObserver' in window) {
      new IntersectionObserver((es) => {
        inView = es[0].isIntersecting;
        inView ? start() : stop();
      }, { threshold: 0 }).observe(hero);
    }
    if (prefersReduced) { draw(); stop(); } else start();
  })();

  /* ==================================================================
     REVEAL ON SCROLL
  ================================================================== */
  const Reveal = (function () {
    let io = null;
    function init() {
      if (!('IntersectionObserver' in window)) {
        $$('.reveal').forEach((el) => el.classList.add('is-in'));
        return;
      }
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const d = parseInt(e.target.dataset.revealDelay || '0', 10);
          setTimeout(() => e.target.classList.add('is-in'), d);
          io.unobserve(e.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
      observe();
    }
    function observe(ctx = document) {
      if (!io) { $$('.reveal', ctx).forEach((el) => el.classList.add('is-in')); return; }
      $$('.reveal:not(.is-in)', ctx).forEach((el) => io.observe(el));
    }
    return { init, observe };
  })();

  /* ==================================================================
     COUNTERS
  ================================================================== */
  (function counters() {
    const nodes = $$('[data-count]');
    if (!nodes.length) return;

    function run(el) {
      const target = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.decimals || '0', 10);
      const pre = el.dataset.prefix || '';
      const suf = el.dataset.suffix || '';
      const out = el.querySelector('.stat__value') || el;
      const dur = prefersReduced ? 0 : 1500;
      const t0 = performance.now();

      const fmt = (v) => pre + (dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US')) + suf;
      if (!dur) { out.textContent = fmt(target); return; }

      (function step(now) {
        const p = clamp((now - t0) / dur, 0, 1);
        const e = 1 - Math.pow(1 - p, 3);
        out.textContent = fmt(target * e);
        if (p < 1) requestAnimationFrame(step);
        else out.textContent = fmt(target);
      })(t0);
    }

    if (!('IntersectionObserver' in window)) { nodes.forEach(run); return; }
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.4 });
    nodes.forEach((n) => io.observe(n));
  })();

  /* ==================================================================
     TILT + MAGNETIC
  ================================================================== */
  function initTilt(ctx = document) {
    if (isTouch || prefersReduced) return;
    $$('[data-tilt]', ctx).forEach((el) => {
      if (el.__tilt) return;
      el.__tilt = true;
      const MAX = 6;
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform =
          `perspective(1100px) rotateX(${(-py * MAX).toFixed(2)}deg) rotateY(${(px * MAX).toFixed(2)}deg) translateY(-4px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  (function magnetic() {
    if (isTouch || prefersReduced) return;
    $$('.magnetic').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.24;
        const y = (e.clientY - r.top - r.height / 2) * 0.34;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  })();

  /* ==================================================================
     ROLE ROTATOR
  ================================================================== */
  (function roles() {
    const out = $('#roleText');
    if (!out) return;
    if (prefersReduced) { out.textContent = ROLES[0]; return; }
    let i = 0, j = 0, del = false;

    (function tick() {
      const word = ROLES[i];
      out.textContent = word.slice(0, j);
      let wait = del ? 38 : 62;
      if (!del && j === word.length) { wait = 1900; del = true; }
      else if (del && j === 0) { del = false; i = (i + 1) % ROLES.length; wait = 340; }
      else j += del ? -1 : 1;
      setTimeout(tick, wait);
    })();
  })();

  /* ==================================================================
     HEADER · NAV · SCROLL SPY · PROGRESS · DEPTH
  ================================================================== */
  (function navigation() {
    const header = $('#siteHeader');
    const nav = $('#primaryNav');
    const burger = $('#hamburger');
    const links = $$('[data-nav]');
    const indicator = $('#navIndicator');
    const progress = $('#scrollProgress');
    const toTop = $('#toTop');
    const gauge = $('#depthGauge');
    const dFill = $('#depthFill'), dSub = $('#depthSub'),
          dVal = $('#depthValue'), dZone = $('#depthZone');

    const sections = links
      .map((a) => ({ a, el: $(a.getAttribute('href')) }))
      .filter((s) => s.el);

    function moveIndicator(a) {
      if (!indicator || !a || window.innerWidth <= 1180) return;
      indicator.style.left = a.offsetLeft + 'px';
      indicator.style.width = a.offsetWidth + 'px';
      indicator.classList.add('is-on');
    }

    function zoneFor(m) {
      if (m < 200) return 'Sunlight zone';
      if (m < 1000) return 'Twilight zone';
      return 'Midnight zone';
    }

    let ticking = false;
    function onScroll() {
      const y = window.scrollY;
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const pct = clamp(y / max, 0, 1);

      header?.classList.toggle('is-stuck', y > 24);
      if (progress) progress.style.width = (pct * 100).toFixed(2) + '%';
      toTop?.classList.toggle('is-on', y > window.innerHeight * 0.7);

      if (gauge) {
        gauge.classList.toggle('is-on', y > window.innerHeight * 0.55);
        const depth = Math.round(pct * 1200);
        if (dFill) dFill.style.height = (pct * 100) + '%';
        if (dSub) dSub.style.top = `calc(${pct * 100}% - 6px)`;
        if (dVal) dVal.textContent = depth.toLocaleString('en-US');
        if (dZone) dZone.textContent = zoneFor(depth);
      }

      // scroll spy
      const line = y + (window.innerHeight * 0.32);
      let active = null;
      for (const s of sections) {
        if (s.el.offsetTop <= line) active = s;
      }
      if (y + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        active = sections[sections.length - 1];
      }
      links.forEach((a) => a.classList.toggle('is-active', active && a === active.a));
      if (active) moveIndicator(active.a);
      else indicator?.classList.remove('is-on');

      // timeline rails
      $$('[data-rail-fill]').forEach((fill) => {
        const tl = fill.closest('.timeline');
        if (!tl) return;
        const r = tl.getBoundingClientRect();
        const p = clamp((window.innerHeight * 0.62 - r.top) / r.height, 0, 1);
        fill.style.height = (p * 100) + '%';
      });

      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    burger?.addEventListener('click', () => {
      const open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      burger.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      nav?.classList.toggle('is-open', !open);
    });
    links.forEach((a) => a.addEventListener('click', () => {
      burger?.setAttribute('aria-expanded', 'false');
      nav?.classList.remove('is-open');
    }));

    toTop?.addEventListener('click', () =>
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' }));

    onScroll();
    window.addEventListener('cv:ready', onScroll);
  })();

  /* ==================================================================
     TAG CLOUD
  ================================================================== */
  (function tags() {
    const host = $('#tagCloud');
    if (!host) return;
    host.innerHTML = INTERESTS.map((t) => `<button type="button" tabindex="-1">${esc(t)}</button>`).join('');
  })();

  /* ==================================================================
     SKILLS: render, filter, search, radar
  ================================================================== */
  (function skills() {
    const list = $('#skillList'), chips = $('#skillChips'),
          search = $('#skillSearch'), empty = $('#skillEmpty');
    if (!list || !chips) return;

    let filter = 'all', query = '';

    const total = SKILL_GROUPS.reduce((n, g) => n + g.items.length, 0);
    chips.innerHTML =
      `<button class="chip is-active" role="tab" data-f="all">All<span class="chip__count">${total}</span></button>` +
      SKILL_GROUPS.map((g) =>
        `<button class="chip" role="tab" data-f="${g.id}">${esc(g.label)}<span class="chip__count">${g.items.length}</span></button>`
      ).join('');

    function hl(text) {
      if (!query) return esc(text);
      const i = text.toLowerCase().indexOf(query);
      if (i < 0) return esc(text);
      return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + query.length)) + '</mark>' + esc(text.slice(i + query.length));
    }

    function render() {
      let shown = 0;
      list.innerHTML = SKILL_GROUPS.map((g) => {
        if (filter !== 'all' && filter !== g.id) return '';
        const items = g.items.filter(([n]) => !query || n.toLowerCase().includes(query));
        if (!items.length) return '';
        shown += items.length;
        return `<section class="skillgroup">
          <div class="skillgroup__head"><h3>${esc(g.label)}</h3></div>
          <div class="skillgroup__items">
            ${items.map(([n, v, lvl]) => `
              <div class="skillrow">
                <span class="skillrow__name">${hl(n)}</span>
                <span class="skillrow__level">${esc(lvl)}</span>
                <span class="skillrow__meter"><span data-w="${v}"></span></span>
              </div>`).join('')}
          </div>
        </section>`;
      }).join('');

      if (empty) empty.hidden = shown > 0;
      requestAnimationFrame(() => {
        $$('.skillrow__meter span', list).forEach((b) => { b.style.width = b.dataset.w + '%'; });
      });
    }

    chips.addEventListener('click', (e) => {
      const b = e.target.closest('.chip');
      if (!b) return;
      $$('.chip', chips).forEach((c) => c.classList.remove('is-active'));
      b.classList.add('is-active');
      filter = b.dataset.f;
      render();
    });

    let deb;
    search?.addEventListener('input', () => {
      clearTimeout(deb);
      deb = setTimeout(() => { query = search.value.trim().toLowerCase(); render(); }, 130);
    });

    render();

    /* ---- radar chart ---- */
    const cv = $('#radarCanvas'), legend = $('#radarLegend');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    let anim = 0, drawn = false;

    if (legend) {
      legend.innerHTML = RADAR.map(([l, v]) =>
        `<li><i></i>${esc(l)}<b>${v}</b></li>`).join('');
    }

    function paint(progress) {
      const W = cv.width, H = cv.height;
      const cx = W / 2, cy = H / 2 + 6, R = Math.min(W, H) * 0.36;
      const N = RADAR.length;
      const deep = Theme.current() === 'deep';
      const grid = deep ? 'rgba(169,214,229,.2)' : 'rgba(1,79,134,.16)';
      const label = deep ? '#a8c8dc' : '#46647c';

      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1;

      // rings
      for (let r = 1; r <= 4; r++) {
        ctx.beginPath();
        for (let i = 0; i <= N; i++) {
          const a = (Math.PI * 2 * i) / N - Math.PI / 2;
          const rr = (R * r) / 4;
          const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grid;
        ctx.stroke();
      }
      // spokes
      for (let i = 0; i < N; i++) {
        const a = (Math.PI * 2 * i) / N - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
        ctx.strokeStyle = grid;
        ctx.stroke();
      }
      // shape
      ctx.beginPath();
      RADAR.forEach(([, v], i) => {
        const a = (Math.PI * 2 * i) / N - Math.PI / 2;
        const rr = R * (v / 100) * progress;
        const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.closePath();
      const g = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
      g.addColorStop(0, deep ? 'rgba(169,214,229,.5)' : 'rgba(44,125,160,.42)');
      g.addColorStop(1, deep ? 'rgba(97,165,194,.28)' : 'rgba(137,194,217,.3)');
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = deep ? '#a9d6e5' : '#01497c';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // points + labels
      ctx.font = '600 12px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      RADAR.forEach(([lbl, v], i) => {
        const a = (Math.PI * 2 * i) / N - Math.PI / 2;
        const rr = R * (v / 100) * progress;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 4, 0, Math.PI * 2);
        ctx.fillStyle = deep ? '#e8f4fa' : '#01497c';
        ctx.fill();

        const lx = cx + Math.cos(a) * (R + 34), ly = cy + Math.sin(a) * (R + 26);
        ctx.fillStyle = label;
        const words = lbl.split(' & ');
        if (words.length === 2) {
          ctx.fillText(words[0] + ' &', lx, ly - 7);
          ctx.fillText(words[1], lx, ly + 7);
        } else ctx.fillText(lbl, lx, ly);
      });
    }

    function animate() {
      if (prefersReduced) { paint(1); return; }
      const t0 = performance.now();
      (function step(now) {
        const p = clamp((now - t0) / 1200, 0, 1);
        anim = 1 - Math.pow(1 - p, 3);
        paint(anim);
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((es) => {
        if (es[0].isIntersecting && !drawn) { drawn = true; animate(); }
      }, { threshold: 0.3 }).observe(cv);
    } else { drawn = true; animate(); }

    window.addEventListener('cv:theme', () => { if (drawn) paint(anim || 1); });
  })();

  /* ==================================================================
     WINGLET LAB
  ================================================================== */
  (function winglet() {
    const sw = $('#wingletSwitch');
    if (!sw) return;
    const path = $('#wingletPath'), vortex = $('#vortexGroup'), flow = $('#wingFlow');
    const state = $('#wingletState'), tipLabel = $('#wingTipLabel'), note = $('#labNote');
    const fuelV = $('#fuelVal'), fuelB = $('#fuelBar');
    const dragV = $('#dragVal'), dragB = $('#dragBar');
    const vxV = $('#vortexVal'), vxB = $('#vortexBar');

    // airflow streamlines
    if (flow) {
      let d = '';
      for (let i = 0; i < 7; i++) {
        const y = 96 + i * 15;
        d += `<path d="M0 ${y} C 160 ${y - 3}, 320 ${y + 2}, 470 ${y + (i - 3) * 1.5}" style="animation-delay:${(-i * 0.4).toFixed(1)}s"/>`;
      }
      flow.innerHTML = d;
    }

    const OFF = {
      fuel: '100.0', fuelW: 100, fuelGood: false,
      drag: 'High', dragW: 100,
      vx: 'Strong', vxW: 92,
      tip: 'Wingtip vortex — high induced drag',
      note: 'Wingtip pressure differential rolls spanwise flow into a trailing vortex. That vortex is energy the engines paid for and did not convert into lift.'
    };
    const ON = {
      fuel: '96.6', fuelW: 96.6, fuelGood: true,
      drag: 'Reduced', dragW: 62,
      vx: 'Weakened', vxW: 34,
      tip: 'Blended winglet — vortex diffused, span efficiency up',
      note: 'The blended winglet raises effective span efficiency and diffuses the tip vortex. Documented result: approximately a 3.4% fuel-consumption reduction for Boeing 737 aircraft.'
    };

    function apply(on) {
      const s = on ? ON : OFF;
      sw.setAttribute('aria-checked', String(on));
      if (state) state.textContent = on ? 'ON' : 'OFF';
      path?.classList.toggle('is-off', !on);
      vortex?.classList.toggle('is-weak', on);
      if (fuelV) fuelV.textContent = s.fuel;
      if (fuelB) { fuelB.style.width = s.fuelW + '%'; fuelB.classList.toggle('is-good', s.fuelGood); }
      if (dragV) dragV.textContent = s.drag;
      if (dragB) { dragB.style.width = s.dragW + '%'; dragB.classList.toggle('is-good', on); }
      if (vxV) vxV.textContent = s.vx;
      if (vxB) { vxB.style.width = s.vxW + '%'; vxB.classList.toggle('is-good', on); }
      if (tipLabel) tipLabel.textContent = s.tip;
      if (note) { note.style.opacity = '0'; setTimeout(() => { note.textContent = s.note; note.style.opacity = '1'; }, 180); }
    }

    apply(false);
    sw.addEventListener('click', () => apply(sw.getAttribute('aria-checked') !== 'true'));
    sw.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); sw.click(); }
    });
  })();

  /* ==================================================================
     CSTC DIAGRAM
  ================================================================== */
  (function cstc() {
    const info = $('#cstcInfo');
    const nodes = $$('.cstc__node');
    if (!info || !nodes.length) return;
    const base = info.textContent;

    function select(n) {
      nodes.forEach((x) => x.classList.toggle('is-sel', x === n));
      info.textContent = n ? n.dataset.info : base;
    }
    nodes.forEach((n) => {
      n.addEventListener('mouseenter', () => select(n));
      n.addEventListener('focus', () => select(n));
      n.addEventListener('click', () => select(n));
      n.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(n); }
      });
    });
    $('.cstc')?.addEventListener('mouseleave', () => select(null));
  })();

  /* ==================================================================
     ACCORDION
  ================================================================== */
  (function accordion() {
    const acc = $('#researchAccordion');
    if (!acc) return;
    $$('.acc', acc).forEach((item) => {
      const head = $('.acc__head', item);
      if (head?.getAttribute('aria-expanded') === 'true') item.classList.add('is-open');
      head?.addEventListener('click', () => {
        const open = item.classList.toggle('is-open');
        head.setAttribute('aria-expanded', String(open));
      });
    });
  })();

  /* ==================================================================
     PROJECTS
  ================================================================== */
  (function projects() {
    const grid = $('#projectGrid'), chips = $('#projectChips');
    if (!grid || !chips) return;

    const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

    chips.innerHTML = PROJECT_FILTERS.map(([id, label], i) => {
      const n = id === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.filters.includes(id)).length;
      return `<button class="chip${i === 0 ? ' is-active' : ''}" role="tab" data-f="${id}">${esc(label)}<span class="chip__count">${n}</span></button>`;
    }).join('');

    grid.innerHTML = PROJECTS.map((p, i) => `
      <button class="project" type="button" data-id="${p.id}" data-filters="${p.filters.join(' ')}"
              style="animation-delay:${i * 60}ms" aria-label="Open details for ${esc(p.title)}">
        <div class="project__top">
          <span class="project__glyph" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[p.icon] || ''}</svg></span>
          <span class="project__year">${esc(p.year)}</span>
        </div>
        <h3 class="project__title">${esc(p.title)}</h3>
        <p class="project__stack">${esc(p.subtitle)}</p>
        <p class="project__desc">${esc(p.desc)}</p>
        <div class="project__stats">${p.metrics.map(([v, l]) => `<span><b>${esc(v)}</b> ${esc(l)}</span>`).join('')}</div>
        <div class="project__foot">
          <div class="project__tags">${p.tags.slice(0, 3).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
          <span class="project__more">Details ${ARROW}</span>
        </div>
      </button>`).join('');

    chips.addEventListener('click', (e) => {
      const b = e.target.closest('.chip');
      if (!b) return;
      $$('.chip', chips).forEach((c) => c.classList.remove('is-active'));
      b.classList.add('is-active');
      const f = b.dataset.f;
      $$('.project', grid).forEach((card, i) => {
        const ok = f === 'all' || card.dataset.filters.split(' ').includes(f);
        card.classList.toggle('is-hidden', !ok);
        if (ok) { card.style.animation = 'none'; void card.offsetWidth; card.style.animation = `fadeUp .45s var(--ease) ${i * 45}ms both`; }
      });
    });

    // modal
    const modal = $('#projectModal');
    function open(p) {
      if (!modal) return;
      $('#pmEyebrow').textContent = p.eyebrow;
      $('#pmTitle').textContent = p.title + ' — ' + p.subtitle;
      $('#pmStack').textContent = p.stack;
      $('#pmMetrics').innerHTML = p.metrics.map(([v, l]) =>
        `<div class="modal__metric"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('');
      $('#pmBullets').innerHTML = p.bullets.map((b) => `<li>${esc(b)}</li>`).join('');
      $('#pmTags').innerHTML = p.tags.map((t) => `<span>${esc(t)}</span>`).join('');
      $('#pmActions').innerHTML = p.link
        ? `<a class="btn btn--primary" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">
             <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/></svg>
             View repository</a>
           <a class="btn btn--outline" href="#contact" data-close-modal>Discuss this project</a>`
        : `<a class="btn btn--outline" href="#contact" data-close-modal>Ask me about this project</a>`;
      Overlay.open(modal, $('.modal__close', modal));
    }

    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.project');
      if (!card) return;
      const p = PROJECTS.find((x) => x.id === card.dataset.id);
      if (p) open(p);
    });

    window.CVOpenProject = (id) => {
      const p = PROJECTS.find((x) => x.id === id);
      if (p) open(p);
    };
  })();

  /* ==================================================================
     CERTIFICATES + LIGHTBOX
  ================================================================== */
  (function certificates() {
    const grid = $('#certGrid');
    if (!grid) return;

    const EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3.2"/></svg>';

    grid.innerHTML = CERTS.map((c, i) => `
      <button class="cert" type="button" data-i="${i}" style="animation-delay:${i * 55}ms"
              aria-label="Open certificate: ${esc(c.title)}">
        <span class="cert__frame">
          <span class="cert__year">${esc(c.year)}</span>
          <img src="assets/img/${c.file}.webp" alt="${esc(c.alt)}" loading="lazy" decoding="async" width="800" height="600" />
          <span class="cert__overlay">${EYE}<span>View</span></span>
        </span>
        <span class="cert__body">
          <span class="cert__title">${esc(c.title)}</span>
          <span class="cert__issuer">${esc(c.issuer)}</span>
          <span class="cert__detail">${esc(c.detail)}</span>
        </span>
      </button>`).join('');

    /* ---- lightbox ---- */
    const lb = $('#lightbox');
    if (!lb) return;
    const img = $('#lbImage'), stage = $('#lbStage'),
          title = $('#lbTitle'), issuer = $('#lbIssuer'), detail = $('#lbDetail'),
          counter = $('#lbCounter'), zoomVal = $('#lbZoomVal'), openLink = $('#lbOpen');
    let idx = 0, scale = 1, tx = 0, ty = 0, dragging = false, sx = 0, sy = 0;

    function transform() {
      img.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
      if (zoomVal) zoomVal.textContent = Math.round(scale * 100) + '%';
      stage.classList.toggle('is-zoomed', scale > 1);
    }
    function reset() { scale = 1; tx = 0; ty = 0; transform(); }

    function show(i) {
      idx = (i + CERTS.length) % CERTS.length;
      const c = CERTS[idx];
      img.src = `assets/img/${c.file}.webp`;
      img.alt = c.alt;
      title.textContent = c.title;
      issuer.textContent = c.issuer;
      detail.textContent = c.detail;
      counter.textContent = `${idx + 1} / ${CERTS.length}`;
      if (openLink) openLink.href = `assets/img/${c.file}.webp`;
      reset();
    }

    function zoom(delta) { scale = clamp(scale + delta, 1, 4); if (scale === 1) { tx = 0; ty = 0; } transform(); }

    grid.addEventListener('click', (e) => {
      const b = e.target.closest('.cert');
      if (!b) return;
      show(parseInt(b.dataset.i, 10));
      Overlay.open(lb, $('#lbClose'));
    });

    $('#lbClose')?.addEventListener('click', () => Overlay.close(lb));
    $('#lbPrev')?.addEventListener('click', () => show(idx - 1));
    $('#lbNext')?.addEventListener('click', () => show(idx + 1));
    $('#lbZoomIn')?.addEventListener('click', () => zoom(0.5));
    $('#lbZoomOut')?.addEventListener('click', () => zoom(-0.5));

    lb.addEventListener('click', (e) => {
      if (e.target === lb || e.target === $('.lightbox__figure', lb)) Overlay.close(lb);
    });

    stage?.addEventListener('wheel', (e) => {
      e.preventDefault();
      zoom(e.deltaY < 0 ? 0.28 : -0.28);
    }, { passive: false });

    stage?.addEventListener('dblclick', () => (scale > 1 ? reset() : zoom(1)));

    stage?.addEventListener('pointerdown', (e) => {
      if (scale <= 1) return;
      dragging = true; sx = e.clientX - tx; sy = e.clientY - ty;
      stage.classList.add('is-dragging');
      stage.setPointerCapture(e.pointerId);
    });
    stage?.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      tx = e.clientX - sx; ty = e.clientY - sy; transform();
    });
    ['pointerup', 'pointercancel'].forEach((ev) => stage?.addEventListener(ev, () => {
      dragging = false; stage.classList.remove('is-dragging');
    }));

    // swipe on touch
    let tsx = null;
    stage?.addEventListener('touchstart', (e) => { if (scale === 1) tsx = e.touches[0].clientX; }, { passive: true });
    stage?.addEventListener('touchend', (e) => {
      if (tsx === null) return;
      const dx = e.changedTouches[0].clientX - tsx;
      if (Math.abs(dx) > 55) show(idx + (dx < 0 ? 1 : -1));
      tsx = null;
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (!Overlay.isOpen(lb)) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); show(idx + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1); }
      else if (e.key === '+' || e.key === '=') zoom(0.5);
      else if (e.key === '-') zoom(-0.5);
      else if (e.key === '0') reset();
    });

    window.CVOpenCert = (i) => { show(i); Overlay.open(lb, $('#lbClose')); };
  })();

  /* ==================================================================
     HONORS LIST
  ================================================================== */
  (function honors() {
    const host = $('#honorList');
    if (!host) return;
    host.innerHTML = HONORS.map(([mark, name, meta, year]) => `
      <li class="honor-item">
        <span class="honor-item__mark">${esc(mark)}</span>
        <span class="honor-item__name">${esc(name)}</span>
        <span class="honor-item__year">${esc(year)}</span>
        <span class="honor-item__meta">${esc(meta)}</span>
      </li>`).join('');
  })();

  /* ==================================================================
     COPY TO CLIPBOARD
  ================================================================== */
  (function copy() {
    document.addEventListener('click', async (e) => {
      const b = e.target.closest('.copyable');
      if (!b) return;
      const text = b.dataset.copy || '';
      try {
        await navigator.clipboard.writeText(text);
      } catch (err) {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (e2) { /* noop */ }
        ta.remove();
      }
      Toast.show('Copied: ' + text);
      const hint = $('.contact-card__hint', b);
      if (hint) {
        const prev = hint.textContent;
        hint.textContent = 'Copied';
        setTimeout(() => { hint.textContent = prev; }, 1600);
      }
    });
  })();

  /* ==================================================================
     CONTACT FORM → mailto
  ================================================================== */
  (function contact() {
    const form = $('#contactForm');
    if (!form) return;
    const EMAIL = 'youssef.elboraei.2010@gmail.com';

    function setErr(id, on) { $('#' + id)?.closest('.field')?.classList.toggle('has-error', on); }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#cfName').value.trim();
      const mail = $('#cfEmail').value.trim();
      const subj = $('#cfSubject').value.trim();
      const msg  = $('#cfMessage').value.trim();

      const badMail = mail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail);
      setErr('cfEmail', badMail);
      setErr('cfMessage', !msg);
      if (badMail || !msg) {
        Toast.show(!msg ? 'Please add a message first' : 'That email address looks off');
        (!msg ? $('#cfMessage') : $('#cfEmail')).focus();
        return;
      }

      const subject = subj || `Portfolio enquiry${name ? ' from ' + name : ''}`;
      const body = msg + '\n\n—\n' + (name ? name + '\n' : '') + (mail ? mail + '\n' : '');
      window.location.href =
        `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      Toast.show('Opening your mail app…');
    });

    ['cfEmail', 'cfMessage'].forEach((id) =>
      $('#' + id)?.addEventListener('input', () => setErr(id, false)));
  })();

  /* ==================================================================
     COMMAND PALETTE
  ================================================================== */
  (function palette() {
    const pal = $('#palette'), input = $('#paletteInput'), results = $('#paletteResults');
    if (!pal || !input || !results) return;

    const INDEX = [];
    const push = (kind, group, label, sub, action, icon) =>
      INDEX.push({ kind, group, label, sub, action, icon });

    // sections
    [['#home', 'Home', 'Top of the CV'], ['#about', 'About', 'Professional summary & values'],
     ['#education', 'Education', 'High school, York College, Plaza College'],
     ['#skills', 'Skills', 'Five capability domains'],
     ['#research', 'Research', 'Aviation, Tourette syndrome, Parkinson\'s'],
     ['#projects', 'Projects', 'Software & hardware portfolio'],
     ['#experience', 'Experience', 'Freelance, clinical, leadership'],
     ['#certificates', 'Certificates', '9 verified credentials'],
     ['#honors', 'Honors', 'Awards, grants & recognition'],
     ['#athletics', 'Athletics', 'Swimming, table tennis, conditioning'],
     ['#services', 'Freelance', 'Services, work style, availability'],
     ['#contact', 'Contact', 'Email, phone, GitHub, portfolio']
    ].forEach(([href, label, sub]) =>
      push('Section', 'Sections', label, sub, () => goto(href), '§'));

    // commands
    push('Action', 'Actions', 'Download full CV (PDF)', '4-page curriculum vitae', () => {
      const a = document.createElement('a');
      a.href = 'assets/doc/Youssef-Elboraei-CV.pdf'; a.download = ''; a.click();
    }, '↓');
    push('Action', 'Actions', 'Toggle deep-dive theme', 'Switch between surface and deep ocean', () => Theme.toggle(), '◐');
    push('Action', 'Actions', 'Print this CV', 'Opens the print dialog', () => window.print(), '⎙');
    push('Action', 'Actions', 'Copy email address', 'youssef.elboraei.2010@gmail.com', async () => {
      try { await navigator.clipboard.writeText('youssef.elboraei.2010@gmail.com'); Toast.show('Email copied'); }
      catch (e) { Toast.show('Copy failed — select it manually'); }
    }, '@');
    push('Action', 'Actions', 'Open GitHub profile', 'github.com/YoussefElb-Dev',
      () => window.open('https://github.com/YoussefElb-Dev', '_blank', 'noopener'), '⌥');
    push('Action', 'Actions', 'Keyboard shortcuts', 'See every shortcut', () => {
      close(); setTimeout(() => Overlay.open($('#shortcutsModal')), 340);
    }, '?');

    // projects
    PROJECTS.forEach((p) =>
      push('Project', 'Projects', p.title, p.subtitle, () => {
        close();
        setTimeout(() => window.CVOpenProject?.(p.id), 340);
      }, '▸'));

    // certificates
    CERTS.forEach((c, i) =>
      push('Certificate', 'Certificates', c.title, c.issuer, () => {
        close();
        setTimeout(() => window.CVOpenCert?.(i), 340);
      }, '✓'));

    // skills
    SKILL_GROUPS.forEach((g) => g.items.forEach(([n, , lvl]) =>
      push('Skill', 'Skills', n, g.label + ' · ' + lvl, () => {
        goto('#skills');
        const s = $('#skillSearch');
        if (s) { s.value = n; s.dispatchEvent(new Event('input')); }
      }, '•')));

    let filtered = [], sel = 0;

    function goto(href) {
      close();
      setTimeout(() => {
        const el = $(href);
        el ? el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
           : window.scrollTo({ top: 0 });
      }, 200);
    }

    function score(item, q) {
      const l = item.label.toLowerCase(), s = (item.sub || '').toLowerCase();
      if (l === q) return 100;
      if (l.startsWith(q)) return 80;
      if (l.includes(q)) return 60;
      if (s.includes(q)) return 30;
      return 0;
    }

    function render(q) {
      q = q.trim().toLowerCase();
      filtered = q
        ? INDEX.map((i) => ({ i, s: score(i, q) })).filter((x) => x.s > 0)
            .sort((a, b) => b.s - a.s).slice(0, 40).map((x) => x.i)
        : INDEX.filter((i) => i.group === 'Sections' || i.group === 'Actions');
      sel = 0;

      if (!filtered.length) {
        results.innerHTML = `<li class="palette__empty">No matches for “${esc(q)}”.</li>`;
        return;
      }
      let html = '', lastGroup = '';
      filtered.forEach((it, i) => {
        if (it.group !== lastGroup) { html += `<li class="palette__group">${esc(it.group)}</li>`; lastGroup = it.group; }
        html += `<li><button class="palette__item${i === 0 ? ' is-sel' : ''}" type="button" role="option" data-i="${i}">
          <span class="palette__icon">${esc(it.icon)}</span>
          <span class="palette__text"><strong>${esc(it.label)}</strong><small>${esc(it.sub || '')}</small></span>
          <span class="palette__kind">${esc(it.kind)}</span>
        </button></li>`;
      });
      results.innerHTML = html;
    }

    function highlight() {
      const items = $$('.palette__item', results);
      items.forEach((n, i) => n.classList.toggle('is-sel', i === sel));
      items[sel]?.scrollIntoView({ block: 'nearest' });
    }

    function open() {
      input.value = '';
      render('');
      Overlay.open(pal, input);
    }
    function close() { Overlay.close(pal); }

    input.addEventListener('input', () => render(input.value));
    results.addEventListener('click', (e) => {
      const b = e.target.closest('.palette__item');
      if (!b) return;
      filtered[parseInt(b.dataset.i, 10)]?.action();
    });

    pal.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, filtered.length - 1); highlight(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); highlight(); }
      else if (e.key === 'Enter') { e.preventDefault(); filtered[sel]?.action(); }
    });

    $$('[data-close-palette]').forEach((n) => n.addEventListener('click', close));
    $('#paletteBtn')?.addEventListener('click', open);
    $('#heroPaletteBtn')?.addEventListener('click', open);

    window.CVPalette = { open, close, isOpen: () => Overlay.isOpen(pal) };
  })();

  /* ==================================================================
     GLOBAL KEYBOARD
  ================================================================== */
  (function keys() {
    let chord = null, chordTimer = null;

    document.addEventListener('keydown', (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;

      // Ctrl/Cmd + K
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        window.CVPalette?.isOpen() ? window.CVPalette.close() : window.CVPalette.open();
        return;
      }
      // Escape
      if (e.key === 'Escape') {
        const top = Overlay.top();
        if (top) { e.preventDefault(); Overlay.close(top); }
        return;
      }
      if (typing || e.ctrlKey || e.metaKey || e.altKey) return;

      // ? shortcuts
      if (e.key === '?') { e.preventDefault(); Overlay.open($('#shortcutsModal')); return; }
      if (Overlay.top()) return;

      // chords: g then t / c
      if (chord === 'g') {
        clearTimeout(chordTimer); chord = null;
        const map = { t: '#home', c: '#contact', p: '#projects', s: '#skills', r: '#research', e: '#experience' };
        const href = map[e.key.toLowerCase()];
        if (href) {
          e.preventDefault();
          $(href)?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        }
        return;
      }
      if (e.key.toLowerCase() === 'g') {
        chord = 'g';
        clearTimeout(chordTimer);
        chordTimer = setTimeout(() => { chord = null; }, 1200);
        return;
      }
      if (e.key.toLowerCase() === 't') { e.preventDefault(); Theme.toggle(); }
    });
  })();

  /* ==================================================================
     MODAL CLOSE BINDINGS
  ================================================================== */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-close-modal]');
    if (!b) return;
    const m = b.closest('.modal');
    if (m) Overlay.close(m);
  });

  /* ==================================================================
     KONAMI — deep dive easter egg
  ================================================================== */
  (function konami() {
    const SEQ = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let i = 0;
    document.addEventListener('keydown', (e) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      i = (k === SEQ[i]) ? i + 1 : (k === SEQ[0] ? 1 : 0);
      if (i === SEQ.length) {
        i = 0;
        document.documentElement.setAttribute('data-theme', 'deep');
        Toast.show('🤿 Full dive engaged — 1,200 m. Thanks for reading this far.', 4200);
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: prefersReduced ? 'auto' : 'smooth' });
      }
    });
  })();

  /* ==================================================================
     SMOOTH ANCHORS (respects reduced motion)
  ================================================================== */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const el = $(href);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', href);
  });

  /* ==================================================================
     BOOT
  ================================================================== */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  Reveal.init();
  initTilt();
  Reveal.observe();

  window.addEventListener('cv:ready', () => {
    Reveal.observe();
    initTilt();
  });
})();
