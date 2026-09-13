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

  const CLASS_AVERAGES = [
    ['English 9', 98.0, 'English'],
    ['English 10', 92.5, 'English'],
    ['English 11', 91.0, 'English'],
    ['Algebra I', 99.0, 'Mathematics'],
    ['Geometry', 99.0, 'Mathematics'],
    ['Algebra II', 92.0, 'Mathematics'],
    ['Math for Health Professions', 92.0, 'Mathematics'],
    ['Living Environment', 96.0, 'Science'],
    ['Earth and Space Science', 98.5, 'Science'],
    ['AP Biology', 98.5, 'Science'],
    ['Chemistry', 95.0, 'Science'],
    ['Global History I', 95.5, 'Social studies'],
    ['World Civics', 95.5, 'Social studies'],
    ['US History', 87.0, 'Social studies'],
    ['Participation in Government', 94.0, 'Social studies'],
    ['Economics', 88.0, 'Social studies'],
    ['Spanish I', 96.0, 'Language'],
    ['Drawing', 90.0, 'Arts'],
    ['Physical Education', 97.8, 'Wellness'],
    ['Health and Safety', 98.0, 'Wellness']
  ];

  const SUBJECT_AVERAGES = [
    ['English', 93.83], ['Mathematics', 94.50], ['Science', 97.00],
    ['Social studies', 92.25], ['Spanish', 96.00], ['Visual arts', 90.00],
    ['Physical education', 97.80]
  ];

  const CREDENTIALS = [
    {
      image: 'cert-vortex-academy-rov.webp', year: '2023', category: 'Underwater systems', title: 'Vortex Academy ROV Training', issuer: 'Vortex Academy / MATE ROV',
      summary: 'A 195-hour ROV program that culminated in regional second place and qualification for the international MATE event.',
      detail: 'This record documents 195 hours of remotely operated vehicle training, regional second place, and international qualification. The program represents sustained work across mechanical assembly, electronics, testing, underwater operations, and team-based engineering under competition constraints.',
      skills: ['Systems integration', 'ROV operations', 'Team engineering'],
      source: 'https://materovcompetition.org/blog/tag/2023-competition-season'
    },
    {
      image: 'cert-mate-rov-international.webp', year: '2023', category: 'International competition', title: 'MATE ROV International Participation', issuer: 'MATE Inspiration for Innovation',
      summary: 'International competition participation in Longmont, Colorado with the Eternal team after advancing from the regional level.',
      detail: 'The certificate records participation with Team Eternal at the 2023 MATE ROV international competition in Longmont, Colorado. Reaching the international event required coordinated mission execution, equipment readiness, technical communication, and collaboration beyond the regional round.',
      skills: ['Mission execution', 'Technical communication', 'Team coordination'],
      source: 'https://divein.materovcompetition.org/team-lodging-page'
    },
    {
      image: 'cert-mate-egypt-regional.webp', year: '2022', category: 'Regional competition', title: 'MATE Egypt Regional Competition', issuer: 'MATE ROV / AASTMT',
      summary: 'Regional ROV competition experience hosted by the Arab Academy for Science, Technology and Maritime Transport.',
      detail: 'This certificate verifies participation in the May 2022 MATE Egypt Regional ROV Competition at AASTMT. The event placed classroom engineering into a mission-based environment where vehicle reliability, operator coordination, troubleshooting, and clear documentation matter together.',
      skills: ['Vehicle reliability', 'Troubleshooting', 'Competition readiness'],
      source: 'https://materovcompetition.org/blog/tag/2022-competition-season'
    },
    {
      image: 'cert-yesist12.webp', year: '2022', category: 'Student innovation', title: "IEEE YESIST'12 Preliminary Round", issuer: 'IEEE-HKN / AASTMT',
      summary: 'Preliminary-round participation at AASTMT Abu Kir in an international platform for student innovation and humanitarian technology.',
      detail: 'The record confirms participation in the IEEE YESIST12 preliminary round at the AASTMT Abu Kir campus. YESIST12 is structured around young people presenting technology ideas connected to humanitarian and social needs, so the experience emphasizes innovation framing, technical explanation, and teamwork.',
      skills: ['Innovation framing', 'Presentation', 'Collaborative problem solving'],
      source: 'https://portal.ieeeyesist12.org/'
    },
    {
      image: 'cert-computer-vision.webp', year: '2022', category: 'Applied artificial intelligence', title: 'Computer Vision: Self-Driving Car', issuer: 'Egypt Makes Electronics',
      summary: 'Thirty hours of computer-vision study organized around the practical problem of machine perception for a self-driving car.',
      detail: 'This certificate verifies completion of a 30-hour computer vision course focused on a self-driving-car application. The applied setting connects camera input and visual interpretation with the larger engineering problem of safe autonomous decision-making.',
      skills: ['Computer vision', 'Applied AI', 'Autonomous systems'],
      source: 'https://www.itida.gov.eg/english/Programs/Capacity-Building-EME-Program/Pages/default.aspx'
    },
    {
      image: 'cert-java-programming.webp', year: '2022', category: 'Programming foundations', title: 'Introduction to Programming Using Java', issuer: 'Arab Academy for Science, Technology and Maritime Transport',
      summary: 'A 48-hour, 16-session introduction to programming completed with a final grade of A.',
      detail: 'The AASTMT certificate records 48 hours across 16 sessions and a final grade of A. The course established a formal programming foundation through Java and strengthened the structured problem-solving habits that support later work in web, mobile, and technical software projects.',
      skills: ['Java foundations', 'Problem decomposition', 'Structured programming'],
      source: 'https://aast.edu/en/'
    },
    {
      image: 'cert-machine-learning.webp', year: '2022', category: 'Applied artificial intelligence', title: 'Machine Learning Internship', issuer: 'Egypt Makes Electronics / ITIDA',
      summary: 'A verified 50-hour internship track connecting machine-learning study with Egypt Makes Electronics capacity building.',
      detail: 'This record verifies completion of a 50-hour machine learning internship. Its Egypt Makes Electronics context connects the training to a wider national program focused on practical technical capacity in electronic systems, embedded software, and advanced engineering work.',
      skills: ['Machine learning', 'Technical practice', 'Independent study'],
      source: 'https://www.itida.gov.eg/english/Programs/Capacity-Building-EME-Program/Pages/default.aspx'
    },
    {
      image: 'cert-micromouse.webp', year: '2022', category: 'Autonomous robotics', title: 'Micromouse Challenge Achievement', issuer: 'Egypt Makes Electronics Innovation Hub',
      summary: 'Achievement recognition in a junior, project-based open-source robotics challenge centered on autonomous maze navigation.',
      detail: 'The certificate recognizes achievement in the junior Micromouse robotics challenge. The format combines a compact physical build with sensing, movement, path planning, repeated testing, and rapid debugging inside a constrained maze environment.',
      skills: ['Autonomous robotics', 'Path planning', 'Iterative testing'],
      source: 'https://www.itida.gov.eg/english/Programs/Capacity-Building-EME-Program/Pages/default.aspx'
    },
    {
      image: 'cert-robofest.webp', year: '2020', category: 'Creative robotics', title: 'Robofest World Championship: RoboArts', issuer: 'Lawrence Technological University',
      summary: 'World Championship recognition for Jr. RoboArts team Robodance 3737-1 during the 2020 online international program.',
      detail: 'This certificate records achievement in the Jr. RoboArts category as part of Team Robodance 3737-1. Robofest combines engineering with creative performance; the 2020 World Championship moved online while retaining international judging and formal category events.',
      skills: ['Creative robotics', 'Performance design', 'International collaboration'],
      source: 'https://www.robofest.net/index.php/prior-robofests/prior-year-world-championships'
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

  function renderClassAverages() {
    const host = $('#classAverages');
    if (!host) return;
    host.innerHTML = CLASS_AVERAGES.map(([course, score, discipline]) => `
      <article class="class-average" role="listitem" aria-label="${escapeHTML(course)} course average: ${score.toFixed(1)}">
        <div><span>${escapeHTML(discipline)}</span><h4>${escapeHTML(course)}</h4></div>
        <div class="class-average__bar" aria-hidden="true"><i style="--score:${score}"></i></div>
        <strong>${score.toFixed(1)}</strong>
      </article>`).join('');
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
          <p>${credential.year} / ${escapeHTML(credential.category)}</p>
          <h3>${escapeHTML(credential.title)}</h3>
          <p class="credential-card__issuer">${escapeHTML(credential.issuer)}</p>
          <p class="credential-card__summary">${escapeHTML(credential.summary)}</p>
          <ul class="credential-card__skills" aria-label="What this credential demonstrates">${credential.skills.map((skill) => `<li>${escapeHTML(skill)}</li>`).join('')}</ul>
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
      $('#credentialSkills').innerHTML = credential.skills.map((skill) => `<li>${escapeHTML(skill)}</li>`).join('');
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
    const basePath = $('.flight-plan__base', plan);
    const nodes = $$('[data-flight-node]', plan);
    const label = $('#flightLabel');
    const percent = $('#flightPercent');
    const navLinks = $$('#siteNav a');
    if (!path || !plan || !sections.length) return;
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    let queued = false;

    const alignNodes = () => {
      const svg = basePath?.ownerSVGElement;
      const viewBox = svg?.viewBox?.baseVal;
      if (!basePath || !viewBox || !nodes.length) return;
      const baseLength = basePath.getTotalLength();
      const intervals = Math.max(1, nodes.length - 1);
      nodes.forEach((node, index) => {
        const point = basePath.getPointAtLength(baseLength * (index / intervals));
        node.style.setProperty('--node-x', `${((point.x - viewBox.x) / viewBox.width) * 100}%`);
        node.style.setProperty('--node-y', `${((point.y - viewBox.y) / viewBox.height) * 100}%`);
      });
    };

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
      nodes.forEach((node, index) => node.classList.toggle('is-visited', index <= activeIndex));
      navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${active.id}`));
      plan.dataset.scVerifyState = `${active.id}:${Math.round(progress * 100)}`;
    };

    const requestUpdate = () => {
      if (!queued) { queued = true; requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', () => { alignNodes(); requestUpdate(); }, { passive: true });
    alignNodes();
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
  renderClassAverages();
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
