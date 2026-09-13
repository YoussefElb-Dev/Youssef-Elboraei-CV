(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const COURSES = [
    ['2025 Term 2', 'Drawing 2 of 2', 90, 1.00],
    ['2025 Term 2', 'English 11 CC 2 of 2', 88, 1.00],
    ['2025 Term 2', 'US History 2 of 2', 82, 1.00],
    ['2025 Term 2', 'Math for Health Professions', 92, 0.50],
    ['2025 Term 2', 'CC Algebra 2, 2 of 2', 92, 2.00],
    ['2025 Term 2', 'Physical Education 6', 95, 0.58],
    ['2025 Term 2', 'Chemistry 2 of 2', 96, 1.00],
    ['2025 Term 2', 'Chemistry Lab 2 of 2', 'P', 0.00],
    ['2025 Term 1', 'Drawing 1 of 2', 90, 1.00],
    ['2025 Term 1', 'English 11 CC 1 of 2', 94, 1.00],
    ['2025 Term 1', 'US History 1 of 2', 92, 1.00],
    ['2025 Term 1', 'Math for Health Professions', 92, 0.50],
    ['2025 Term 1', 'CC Algebra 2, 1 of 2', 92, 2.00],
    ['2025 Term 1', 'Physical Education 5', 95, 0.58],
    ['2025 Term 1', 'Chemistry 1 of 2', 94, 1.00],
    ['2025 Term 1', 'Chemistry Lab 1 of 2', 'P', 0.00],
    ['2024 Term 2', 'English 10, 2 of 2', 90, 1.00],
    ['2024 Term 2', 'Spanish I, 2 of 2', 97, 1.00],
    ['2024 Term 2', 'Participation in Government', 94, 1.00],
    ['2024 Term 2', 'CC Geometry 2 of 2', 98, 1.00],
    ['2024 Term 2', 'Physical Education 4', 100, 0.58],
    ['2024 Term 2', 'AP Biology', 97, 1.00],
    ['2024 Term 2', 'Earth and Space Science', 97, 1.00],
    ['2024 Term 2', 'Earth and Space Science Lab', 'P', 0.00],
    ['2024 Term 1', 'English 10, 1 of 2', 95, 1.00],
    ['2024 Term 1', 'Spanish I, 1 of 2', 95, 1.00],
    ['2024 Term 1', 'Economics', 88, 1.00],
    ['2024 Term 1', 'CC Geometry 1 of 2', 100, 1.00],
    ['2024 Term 1', 'Physical Education 3', 100, 0.58],
    ['2024 Term 1', 'AP Biology', 100, 1.00],
    ['2024 Term 1', 'Earth and Space Science', 100, 1.00],
    ['2024 Term 1', 'Earth and Space Science Lab', 'P', 0.00],
    ['2023 Term 2', 'English 9, 2 of 2', 96, 1.00],
    ['2023 Term 2', 'Global History I, 1 year', 95, 2.00],
    ['2023 Term 2', 'World Civics 2 of 2', 95, 0.50],
    ['2023 Term 2', 'CC Algebra 2 of 2', 100, 2.00],
    ['2023 Term 2', 'Physical Education 2', 99, 0.50],
    ['2023 Term 2', 'Living Environment 2 of 2', 95, 1.00],
    ['2023 Term 2', 'Living Environment Lab 2 of 2', 'P', 0.00],
    ['2023 Term 1', 'English 9, 1 of 2', 100, 1.00],
    ['2023 Term 1', 'Global History I, 1 year', 96, 2.00],
    ['2023 Term 1', 'World Civics 1 of 2', 96, 0.50],
    ['2023 Term 1', 'CC Algebra 1 of 2', 98, 2.00],
    ['2023 Term 1', 'Health and Safety', 98, 1.00],
    ['2023 Term 1', 'Living Environment 1 of 2', 97, 1.00],
    ['2023 Term 1', 'Living Environment Lab 1 of 2', 'P', 0.00]
  ];

  const TERM_AVERAGES = [
    ['2023 T1', 97.47], ['2023 T2', 96.69], ['2024 T1', 98.00],
    ['2024 T2', 97.12], ['2025 T1', 92.31], ['2025 T2', 90.15]
  ];

  const SUBJECT_AVERAGES = [
    ['English', 93.83], ['Mathematics', 94.50], ['Science', 97.00],
    ['Social studies', 92.25], ['Spanish', 96.00], ['Visual arts', 90.00],
    ['Physical education', 97.80]
  ];

  const CREDENTIALS = [
    {
      image: 'cert-vortex-academy-rov.webp', year: '2023', title: 'Vortex Academy ROV Training', issuer: 'Vortex Academy / MATE ROV',
      detail: '195 hours of remotely operated vehicle training, second place in a regional competition, and international qualification.',
      source: 'https://materovcompetition.org/blog/tag/2023-competition-season'
    },
    {
      image: 'cert-mate-rov-international.webp', year: '2023', title: 'MATE ROV International Participation', issuer: 'MATE Inspiration for Innovation',
      detail: 'Certificate of participation for the 2023 international competition in Longmont, Colorado with the Eternal team.',
      source: 'https://divein.materovcompetition.org/team-lodging-page'
    },
    {
      image: 'cert-mate-egypt-regional.webp', year: '2022', title: 'MATE Egypt Regional Competition', issuer: 'MATE ROV / AASTMT',
      detail: 'Participation in the MATE Egypt Regional ROV Competition hosted at the Arab Academy for Science, Technology and Maritime Transport.',
      source: 'https://materovcompetition.org/blog/tag/2022-competition-season'
    },
    {
      image: 'cert-yesist12.webp', year: '2022', title: "IEEE YESIST'12 Preliminary Round", issuer: 'IEEE-HKN / AASTMT',
      detail: 'Certificate of participation in the preliminary round at the AASTMT Abu Kir campus.',
      source: 'https://portal.ieeeyesist12.org/'
    },
    {
      image: 'cert-computer-vision.webp', year: '2022', title: 'Computer Vision: Self-Driving Car', issuer: 'Egypt Makes Electronics',
      detail: 'Completion of a 30-hour computer vision course focused on a self-driving-car application.',
      source: 'https://sis.gov.eg/en/presidency/internal-affairs/presidential-initiatives/egypt-makes-electronics/'
    },
    {
      image: 'cert-java-programming.webp', year: '2022', title: 'Introduction to Programming Using Java', issuer: 'Arab Academy for Science, Technology and Maritime Transport',
      detail: '48 hours across 16 sessions with a final grade of A.',
      source: 'https://aast.edu/en/'
    },
    {
      image: 'cert-machine-learning.webp', year: '2022', title: 'Machine Learning Internship', issuer: 'Egypt Makes Electronics / ITIDA',
      detail: 'Completion of a verified 50-hour machine learning internship track.',
      source: 'https://sis.gov.eg/en/presidency/internal-affairs/presidential-initiatives/egypt-makes-electronics/'
    },
    {
      image: 'cert-micromouse.webp', year: '2022', title: 'Micromouse Challenge Achievement', issuer: 'Egypt Makes Electronics Innovation Hub',
      detail: 'Recognition for achievement in the junior project-based open-source robotics challenge.',
      source: 'https://sis.gov.eg/en/presidency/internal-affairs/presidential-initiatives/egypt-makes-electronics/'
    },
    {
      image: 'cert-robofest.webp', year: '2020', title: 'Robofest World Championship: RoboArts', issuer: 'Lawrence Technological University',
      detail: 'World Championship certificate of achievement for Jr. RoboArts team Robodance 3737-1.',
      source: 'https://www.robofest.net/index.php/component/content/article/world-championship-2?Itemid=435&catid=2'
    }
  ];

  function escapeHTML(value) {
    return String(value).replace(/[&<>'"]/g, (character) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    })[character]);
  }

  function setTheme(theme) {
    const next = theme === 'dark' ? 'dark' : 'light';
    root.dataset.theme = next;
    try { localStorage.setItem('youssef-theme', next); } catch (_) { /* storage can be unavailable */ }
    const toggle = $('#themeToggle');
    if (toggle) {
      const isDark = next === 'dark';
      toggle.setAttribute('aria-pressed', String(isDark));
      toggle.setAttribute('aria-label', isDark ? 'Use light theme' : 'Use dark theme');
    }
    $('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#0e151b' : '#f4f6f8');
  }

  function initializeTheme() {
    let saved = null;
    try { saved = localStorage.getItem('youssef-theme'); } catch (_) { /* use system setting */ }
    setTheme(saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
    $('#themeToggle')?.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
  }

  function initializeNavigation() {
    const button = $('#menuButton');
    const nav = $('#siteNav');
    if (!button || !nav) return;
    const close = () => {
      nav.classList.remove('is-open');
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-label', 'Open navigation');
    };
    button.addEventListener('click', () => {
      const open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.addEventListener('click', (event) => { if (event.target.closest('a')) close(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 1100) close(); }, { passive: true });
  }

  function renderCourseTable() {
    const rows = $('#courseRows');
    const filter = $('#termFilter');
    if (!rows || !filter) return;
    const terms = [...new Set(COURSES.map(([term]) => term))];
    filter.insertAdjacentHTML('beforeend', terms.map((term) => `<option value="${escapeHTML(term)}">${escapeHTML(term)}</option>`).join(''));
    const render = () => {
      const selected = filter.value;
      rows.innerHTML = COURSES
        .filter(([term]) => selected === 'all' || term === selected)
        .map(([term, course, mark, credits]) => `<tr><td>${escapeHTML(term)}</td><td>${escapeHTML(course)}</td><td>${escapeHTML(mark)}</td><td>${credits.toFixed(2)}</td></tr>`)
        .join('');
    };
    filter.addEventListener('change', render);
    render();
  }

  function renderTermChart() {
    const chart = $('#termChart');
    if (!chart) return;
    const width = 920;
    const height = 420;
    const margin = { top: 42, right: 34, bottom: 68, left: 54 };
    const minY = 88;
    const maxY = 100;
    const x = (index) => margin.left + index * ((width - margin.left - margin.right) / (TERM_AVERAGES.length - 1));
    const y = (value) => margin.top + ((maxY - value) / (maxY - minY)) * (height - margin.top - margin.bottom);
    const points = TERM_AVERAGES.map(([, value], index) => [x(index), y(value)]);
    const trend = points.map(([px, py], index) => `${index ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`).join(' ');
    const baseY = height - margin.bottom;
    const area = `${trend} L${points.at(-1)[0].toFixed(1)} ${baseY} L${points[0][0].toFixed(1)} ${baseY} Z`;
    const grid = [88, 92, 96, 100].map((value) => {
      const gridY = y(value).toFixed(1);
      return `<path class="grid" d="M${margin.left} ${gridY}H${width - margin.right}"/><text x="${margin.left - 13}" y="${Number(gridY) + 5}" text-anchor="end">${value}</text>`;
    }).join('');
    const marks = TERM_AVERAGES.map(([chartLabel, value], index) => {
      const [pointX, pointY] = points[index];
      return `<circle class="point" cx="${pointX.toFixed(1)}" cy="${pointY.toFixed(1)}" r="7"/><text class="value" x="${pointX.toFixed(1)}" y="${(pointY - 20).toFixed(1)}" text-anchor="middle">${value.toFixed(2)}</text><text x="${pointX.toFixed(1)}" y="${height - 27}" text-anchor="middle">${chartLabel}</text>`;
    }).join('');
    chart.innerHTML = `${grid}<path class="area" d="${area}"/><path class="trend" d="${trend}"/>${marks}`;
  }

  function renderSubjectBars() {
    const host = $('#subjectBars');
    if (!host) return;
    host.innerHTML = SUBJECT_AVERAGES.map(([label, score]) => `<div class="subject-bar"><span>${escapeHTML(label)}</span><i style="--score:${score}" aria-hidden="true"></i><strong>${score.toFixed(1)}</strong></div>`).join('');
  }

  function initializeEducationTabs() {
    const tabs = $$('[data-education-tab]');
    const panels = $$('[data-education-panel]');
    if (!tabs.length) return;
    const select = (tab, focus = false) => {
      const name = tab.dataset.educationTab;
      tabs.forEach((item) => {
        const active = item === tab;
        item.setAttribute('aria-selected', String(active));
        item.tabIndex = active ? 0 : -1;
      });
      panels.forEach((panel) => {
        const active = panel.dataset.educationPanel === name;
        panel.hidden = !active;
        panel.classList.toggle('is-active', active);
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (event) => {
        let next = index;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        select(tabs[next], true);
      });
    });
  }

  function renderCredentials() {
    const grid = $('#credentialGrid');
    const dialog = $('#credentialDialog');
    if (!grid || !dialog) return;
    grid.innerHTML = CREDENTIALS.map((credential, index) => `
      <article class="credential-card" data-sc-in>
        <figure><img src="assets/img/${credential.image}" width="1200" height="850" loading="lazy" decoding="async" alt="${escapeHTML(credential.title)} certificate scan"></figure>
        <div class="credential-card__body">
          <p>${credential.year} / Verified record</p>
          <h3>${escapeHTML(credential.title)}</h3>
          <p>${escapeHTML(credential.issuer)}</p>
          <div class="credential-card__actions">
            <button type="button" data-credential-open="${index}">View certificate</button>
            <a href="${credential.source}" target="_blank" rel="noreferrer">Issuer reference</a>
          </div>
        </div>
      </article>`).join('');

    const openCredential = (index) => {
      const credential = CREDENTIALS[index];
      if (!credential) return;
      $('#credentialImage').src = `assets/img/${credential.image}`;
      $('#credentialImage').alt = `${credential.title} certificate scan`;
      $('#credentialIssuer').textContent = `${credential.year} / ${credential.issuer}`;
      $('#credentialTitle').textContent = credential.title;
      $('#credentialDetail').textContent = credential.detail;
      $('#credentialSource').href = credential.source;
      dialog.showModal();
      $('#credentialClose')?.focus();
    };

    grid.addEventListener('click', (event) => {
      const opener = event.target.closest('[data-credential-open]');
      if (opener) openCredential(Number(opener.dataset.credentialOpen));
    });
    $('#credentialClose')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      const rect = dialog.getBoundingClientRect();
      const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
      if (outside) dialog.close();
    });
  }

  function initializeFlightPlan() {
    const sections = [
      ['home', 'Identity'], ['projects', 'Selected work'], ['research', 'Research'],
      ['education', 'Education'], ['credentials', 'Credentials'],
      ['experience', 'Experience'], ['contact', 'Contact']
    ].map(([id, label]) => ({ id, label, element: document.getElementById(id) })).filter((entry) => entry.element);
    const path = $('#flightPath');
    const plan = $('#flightPlan');
    const label = $('#flightLabel');
    const percent = $('#flightPercent');
    const navLinks = $$('#siteNav a');
    if (!path || !plan || !sections.length) return;
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    let queued = false;

    const update = () => {
      queued = false;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      path.style.strokeDashoffset = `${length * (1 - progress)}`;
      const sampleY = window.scrollY + window.innerHeight * 0.43;
      let activeIndex = 0;
      sections.forEach((section, index) => { if (section.element.offsetTop <= sampleY) activeIndex = index; });
      const active = sections[activeIndex];
      if (label) label.textContent = active.label;
      if (percent) percent.textContent = `${String(Math.round(progress * 100)).padStart(2, '0')}%`;
      $$('[data-flight-node]').forEach((node, index) => node.classList.toggle('is-visited', index <= activeIndex));
      navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${active.id}`));
      plan.dataset.scVerifyState = `${active.id}:${Math.round(progress * 100)}`;
    };

    const requestUpdate = () => {
      if (!queued) { queued = true; requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
    update();
  }

  function initializeSmoothAnchors() {
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const target = $(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', link.getAttribute('href'));
    });
  }

  initializeTheme();
  initializeNavigation();
  renderCourseTable();
  renderTermChart();
  renderSubjectBars();
  initializeEducationTabs();
  renderCredentials();
  initializeFlightPlan();
  initializeSmoothAnchors();
  $('#year').textContent = new Date().getFullYear();
  $$('[data-sc-count]', document.body).forEach((counter) => {
    if (!counter.closest('#home')) counter.removeAttribute('data-sc-count');
  });

  if (window.ScrollCraft) window.ScrollCraft.mount(document.body);
})();
