// About text, verbatim from TEXT.md. Shared by the web and terminal views.
const about = [
  "I'm interested in how things work behind the scenes: how data moves through a system, how software is built, and how to make things work more reliably.",
  "I've worked on research projects at Carnegie Mellon University and Macalester College, and have also explored data engineering, machine learning, and software development through personal projects.",
  "Originally from Italy, I'm pursuing a B.A. in Computer Science and Chemistry at Macalester College in Saint Paul, Minnesota.",
];

const projects = {
  codefolio: {
    title: "CodeFolio",
    meta: "Team of 4 · 2026",
    featured: true,
    art: "codefolio",
    tone: "var(--lav-strong)",
    subtitle: "Full-stack web platform · CodePath WEB103 Capstone",
    badge: "WEB103 Capstone",
    desc: "CodeFolio is a developer portfolio builder and social platform where developers can create personalized profiles, upload project demos, and connect with others in the community. The app supports full CRUD, GitHub OAuth authentication, project bookmarking, a social feed, comments, likes, connection requests, and real-time notifications.\n\nBuilt as a team capstone for CodePath WEB103. Live at codefolio-client.onrender.com.",
    embed: null,
    tags: ["React", "Node.js", "Express", "PostgreSQL", "Neon", "TailwindCSS", "GitHub OAuth", "REST API"],
    links: [
      { label: "Live Demo", href: "https://codefolio-client.onrender.com", primary: true },
      { label: "GitHub", href: "https://github.com/CapstoneGuild/codefolio" },
    ],
    collab: "Built with Mercy Akinyemi, Dominique Wilson, and Mycah Accad."
  },
  pinpals: {
    title: "PinPals",
    meta: "Team of 4 · Macalester College, 2026",
    featured: true,
    art: "pinpals",
    tone: "var(--sage)",
    subtitle: "iOS location-sharing app · Macalester College, Spring 2026",
    badge: "iOS · Swift",
    desc: "PinPals lets friends share location pins on a live shared map. Users sign up, add friends, drop pins anywhere (with a name, comment, rating, and category), and see only their own and their friends' pins.\n\nKey features: real-time Firestore sync, MapKit search with autocomplete, friend request system, pin detail sheets, and filter-by-friend mode. I built the Firebase Auth/Firestore setup, the complete friends system including requests and real-time listeners, and the ViewModels.",
    embed: null,
    tags: ["Swift 5.9", "SwiftUI", "Firebase Auth", "Firestore", "MapKit", "MVVM", "iOS 17"],
    links: [
      { label: "GitHub", href: "https://github.com/BerniPdn/SocialLocations" },
    ],
    collab: "Built with Bernarda Perez De Nucci, Silas Revenaugh, and Shahed Zahaykeh."
  },
  lstm: {
    title: "Transformers vs LSTMs with Attention",
    meta: "With Hiba · BeyondAI Program",
    featured: true,
    art: "lstm",
    tone: "var(--peach)",
    subtitle: "ML research · BeyondAI Program",
    badge: "BeyondAI",
    desc: "A comparative study of Transformer architectures vs LSTM models with attention mechanisms on sequence modeling tasks. The research analyzed performance, training efficiency, and generalization across different sequence lengths and dataset sizes.\n\nResults and methodology are available in the GitHub repository. Findings were also presented as a research poster.",
    embed: null,
    tags: ["Python", "PyTorch", "Transformers", "LSTM", "Attention", "ML Research"],
    links: [
      { label: "GitHub", href: "https://github.com/hibablj/LSTMvsTRANSFORMERS/tree/main/results" },
    ],
    collab: "Research collaboration with Hiba. BeyondAI research program."
  },
  quantum: {
    title: "Quantum Cryptography",
    meta: "With Taskia Islam · BeyondQuantum 2025",
    art: "quantum",
    tone: "var(--sky)",
    subtitle: "Research poster · BeyondQuantum 2025",
    badge: "BeyondQuantum 2025",
    desc: "Research on quantum key distribution (QKD) — how quantum mechanical properties can be used to establish provably secure communication channels resistant to both classical and quantum eavesdroppers.\n\nThe work was conducted through the BeyondQuantum 2025 research program and culminated in a research poster presented to a technical audience.",
    embed: null,
    tags: ["Quantum Computing", "QKD", "Cryptography", "Qiskit", "Research Poster"],
    links: [
      { label: "GitHub", href: "https://github.com/ThinkingBeyond/BeyondQuantum-2025/tree/main/Taskia%20Islam%20and%20Irene%20Gallini" },
    ],
    collab: "Research collaboration with Taskia Islam. BeyondQuantum 2025 program."
  },
  layoffs: {
    title: "MySQL Layoffs Analysis",
    meta: "Solo · 2024",
    subtitle: "Data Cleaning & Exploratory Data Analysis · MySQL",
    badge: "MySQL · EDA",
    desc: "An end-to-end data pipeline project applied to a real-world dataset of tech layoffs. The work covers two phases: data cleaning (removing duplicates, standardizing categorical fields like industry and country, handling nulls, and converting text-based date fields into proper formats) and exploratory data analysis (surfacing trends by company, industry, stage, and geography over time).\n\nBuilt entirely in MySQL, with an emphasis on writing clean, well-structured SQL that could be extended into a reporting pipeline.",
    embed: null,
    tags: ["MySQL", "SQL", "Data Cleaning", "EDA", "Aggregation", "Window Functions"],
    links: [
      { label: "GitHub", href: "https://github.com/IreneGallini/mysql-layoffs-analysis" },
    ],
    collab: ""
  },
  imdb: {
    title: "IMDB Database Redesign",
    meta: "Team of 3 · COMP302",
    subtitle: "Relational database design & population · COMP302",
    badge: "DB Design · COMP302",
    desc: "A ground-up redesign of the IMDB relational database schema. The project involved modeling entities and relationships for films, people, roles, genres, and ratings; designing and enforcing constraints and triggers; and populating the database with real IMDB data via a scripted ingestion process.\n\nFocus areas included normalization, ER diagram design, and writing non-trivial queries that exercise joins, subqueries, and aggregations across the schema.",
    embed: null,
    tags: ["SQL", "PostgreSQL", "Database Design", "ER Modeling", "Normalization", "Triggers"],
    links: [
      { label: "GitHub", href: "https://github.com/IreneGallini/comp302_group_project" },
    ],
    collab: "Built with Nayla and Sam."
  }
};

// Everything below this line is shown in both the web and terminal views.
const experience = [
  { when: "Summer 2026", role: "Undergraduate Research Intern", org: "Isayev Group, Carnegie Mellon", desc: "Built a production-oriented platform that lets industrial scientists predict chemical reaction outcomes (Flask, Docker, REST APIs)." },
  { when: "2025 – 2026", role: "Teaching Assistant", org: "Macalester College", desc: "Supported 60+ students in Data Structures and OOP through debugging sessions, code reviews and pair programming." },
  { when: "Summer 2025", role: "Undergraduate Research Intern", org: "Kuwata Group, Macalester", desc: "Automated end-to-end quantum chemistry simulations on HPC clusters; presented at Purdue University." },
];

const education = {
  degree: "B.A. in Computer Science and Chemistry",
  school: "Macalester College · May 2028",
};

const skills = [
  { group: "Languages", items: ["Python", "Java", "SQL", "JavaScript"] },
  { group: "Backend", items: ["Flask", "REST APIs", "Docker", "PostgreSQL"] },
  { group: "Data & ML", items: ["PyTorch", "XGBoost", "DuckDB", "Spark"] },
  { group: "Spoken", items: ["Italian", "English"] },
];

const certifications = [
  { org: "CodePath", name: "Technical Interview Prep (TIP102)", desc: "Data structures, algorithms, and problem-solving strategies for technical interviews." },
  { org: "CodePath", name: "Cybersecurity (CYB102)", desc: "Foundations of cybersecurity — threats, defenses, and security analysis techniques.",
    link: { label: "View capstone presentation", href: "https://docs.google.com/presentation/d/1LrnoveYxCE0asahI9cYsAR78xHnWIgcIhP98foIY_zA/edit" } },
  { org: "CodePath", name: "Advanced Web Development (WEB103)", desc: "Full-stack web engineering: REST APIs, authentication, databases, and deployment. Final project: CodeFolio." },
];

const contact = [
  { label: "GitHub", href: "https://github.com/IreneGallini", text: "github.com/IreneGallini" },
  { label: "Email", href: "mailto:igallini@macalester.edu", text: "igallini@macalester.edu" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/irene-gallini-38942b261/", text: "linkedin.com/in/irene-gallini-38942b261" },
];

/* ── Web view ─────────────────────────────────────── */

const ACCENT = "#5A3FD6";
const INK = "#17151F";

// Drawings for the featured project tiles
const projectArt = {
  codefolio: `<g transform="translate(40 20)"><rect x="70" y="40" width="260" height="190" rx="14" fill="#FFFFFF"/><circle cx="110" cy="84" r="20" fill="${ACCENT}"/><rect x="142" y="72" width="120" height="10" rx="5" fill="${INK}"/><rect x="142" y="90" width="80" height="8" rx="4" fill="#C9C3DA"/><rect x="90" y="122" width="104" height="70" rx="10" fill="#EFEBFF"/><rect x="206" y="122" width="104" height="70" rx="10" fill="#EFEBFF"/></g>`,
  pinpals: `<path d="M0 140 C 80 120, 120 60, 200 80 S 330 40, 400 60" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round"/><path d="M-10 40 C 60 70, 140 160, 230 150 S 360 180, 420 170" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity="0.7"/><path d="M200 34 c-17 0 -30 13 -30 29 c0 22 30 48 30 48 s30 -26 30 -48 c0 -16 -13 -29 -30 -29z" fill="${ACCENT}"/><circle cx="200" cy="63" r="10" fill="#FFFFFF"/><path d="M300 70 c-10 0 -18 8 -18 17 c0 13 18 29 18 29 s18 -16 18 -29 c0 -9 -8 -17 -18 -17z" fill="${INK}"/><circle cx="300" cy="87" r="6" fill="#FFFFFF"/><path d="M104 96 c-10 0 -18 8 -18 17 c0 13 18 29 18 29 s18 -16 18 -29 c0 -9 -8 -17 -18 -17z" fill="${INK}"/><circle cx="104" cy="113" r="6" fill="#FFFFFF"/>`,
  lstm: `<g fill="#FFFFFF"><rect x="60" y="130" width="40" height="40" rx="10"/><rect x="120" y="130" width="40" height="40" rx="10"/><rect x="180" y="130" width="40" height="40" rx="10"/><rect x="240" y="130" width="40" height="40" rx="10"/><rect x="300" y="130" width="40" height="40" rx="10"/></g><g fill="none" stroke-width="3" stroke-linecap="round"><path d="M80 126 Q 140 40 200 126" stroke="${ACCENT}"/><path d="M80 126 Q 200 10 320 126" stroke="${INK}" opacity="0.5"/><path d="M200 126 Q 260 60 320 126" stroke="${ACCENT}"/><path d="M140 126 Q 200 70 260 126" stroke="${INK}" opacity="0.3"/></g>`,
  quantum: `<g transform="translate(70 0)"><circle cx="200" cy="100" r="70" fill="#FFFFFF"/><g fill="none" stroke="${INK}" stroke-width="2"><ellipse cx="200" cy="100" rx="70" ry="22"/><line x1="200" y1="30" x2="200" y2="170" stroke-dasharray="3 6"/></g><line x1="200" y1="100" x2="244" y2="58" stroke="${ACCENT}" stroke-width="4" stroke-linecap="round"/><circle cx="244" cy="58" r="8" fill="${ACCENT}"/></g>`,
};

const ARROW = `<svg class="arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function escapeHtml(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function setHtml(id, html) {
  document.getElementById(id).innerHTML = html;
}

function paragraphs(list) {
  return list.map(text => `<p>${escapeHtml(text)}</p>`).join('');
}

function stackText(p, count) {
  return p.tags.slice(0, count).map(escapeHtml).join(' / ');
}

// Web-only hero content. The bio drops its third paragraph (Italy, Macalester)
// because the "at a glance" list beside it covers those facts; the terminal
// keeps all three paragraphs.
const webAbout = about.slice(0, 2);

const glance = [
  { label: "Studying", value: "CS & Chemistry, Macalester \u201928" },
  { label: "From", value: "Italy" },
  { label: "Based in", value: "Saint Paul, MN" },
];

// The shared data separates parts with a middle dot (the terminal shows it).
// The web view doesn't: these helpers reword it for the web only.
const DOT = ' \u00B7 ';

function slashes(text) {
  return String(text).split(DOT).join(' / ');
}

// "Team of 4 / Macalester College, 2026" (dot-separated) → "Macalester College, 2026"
function projectContext(meta) {
  return meta.split(DOT).filter(part => !/^(Team of \d+|With .+|Solo)$/.test(part)).join(', ');
}

function renderWebView() {
  const keys = Object.keys(projects);

  setHtml('about-text', paragraphs(webAbout));

  setHtml('experience-list', experience.map(e => `
    <li>
      <span class="when">${escapeHtml(e.when)}</span>
      <div>
        <h3>${escapeHtml(e.role)}</h3>
        ${e.org ? `<p class="org">${escapeHtml(e.org)}</p>` : ''}
        <p>${escapeHtml(e.desc)}</p>
      </div>
    </li>`).join(''));
  setHtml('glance', glance.map(g => `
    <div><dt>${escapeHtml(g.label)}</dt><dd>${escapeHtml(g.value)}</dd></div>`).join(''));

  document.getElementById('project-count').textContent = `${keys.length} projects`;

  // Featured projects as cards; a project without a drawing gets a plain strip.
  const plainTones = ['var(--sage)', 'var(--lav-strong)', 'var(--peach)', 'var(--sky)'];
  let plain = 0;
  setHtml('projects-featured', keys.filter(k => projects[k].featured).map(k => {
    const p = projects[k];
    const tone = p.tone || plainTones[plain++ % plainTones.length];
    const art = p.art && projectArt[p.art]
      ? `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid ${p.art === 'pinpals' ? 'slice' : 'meet'}" aria-hidden="true">${projectArt[p.art]}</svg>`
      : '';
    return `
    <article class="tile project">
      <div class="project-art" style="background:${tone}">
        ${art}
        ${p.badge ? `<span class="chip">${escapeHtml(slashes(p.badge))}</span>` : ''}
      </div>
      <div class="project-body">
        <h3><button type="button" class="project-open" onclick="openModal('${k}')">${escapeHtml(p.title)}</button></h3>
        <p class="project-desc">${escapeHtml(p.desc.split('\n\n').join(' '))}</p>
        <p class="stack">${stackText(p, 5)}</p>
        <div class="project-foot"><span>${escapeHtml(projectContext(p.meta))}</span><span class="view">View project ${ARROW}</span></div>
      </div>
    </article>`;
  }).join(''));

  setHtml('projects-more', keys.filter(k => !projects[k].featured).map(k => {
    const p = projects[k];
    return `
    <button type="button" class="more-row" onclick="openModal('${k}')">
      <span class="more-main">
        <span class="more-title">${escapeHtml(p.title)}</span>
        <span class="stack">${stackText(p, 3)}</span>
      </span>
      <span class="more-meta">${escapeHtml(projectContext(p.meta))}</span>
      ${ARROW}
    </button>`;
  }).join(''));

  setHtml('skills-list', skills.map(s => `
    <div>
      <dt>${escapeHtml(s.group)}</dt>
      <dd>${s.items.map(item => `<span class="skill">${escapeHtml(item)}</span>`).join('')}</dd>
    </div>`).join(''));

  setHtml('certs-list', certifications.map(c => `
    <div class="cert">
      <h3>${escapeHtml(c.name)}</h3>
      <p class="cert-org">${escapeHtml(c.org)}</p>
      <p>${escapeHtml(c.desc)}</p>
      ${c.link ? `<a href="${c.link.href}" target="_blank" rel="noopener">${escapeHtml(c.link.label)} ${ARROW}</a>` : ''}
    </div>`).join(''));

  setHtml('contact-list', contact.map(c => `
    <div>
      <dt>${escapeHtml(c.label)}</dt>
      <dd><a href="${c.href}"${c.href.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener"'}>${escapeHtml(c.text)}</a></dd>
    </div>`).join(''));
}

// Highlights the nav link for the section in view.
function watchSections() {
  const root = document.getElementById('web-view');
  const links = [...document.querySelectorAll('.nav-links a')];
  const sections = links.map(a => document.getElementById(a.getAttribute('href').slice(1)));
  const inView = new Set();
  let clicked = null; // a clicked link stays active until the visitor scrolls by hand

  function mark(section) {
    links.forEach((a, i) => {
      const on = sections[i] === section;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  function update() {
    if (clicked) return mark(clicked);
    // At the very bottom the last section may never reach the top band.
    if (root.scrollTop + root.clientHeight >= root.scrollHeight - 2) return mark(sections[sections.length - 1]);
    mark(sections.find(s => inView.has(s)) || null);
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
    update();
  }, { root, rootMargin: '-72px 0px -55% 0px' });

  sections.forEach(s => observer.observe(s));
  root.addEventListener('scroll', update, { passive: true });
  links.forEach((a, i) => a.addEventListener('click', () => { clicked = sections[i]; mark(clicked); }));
  ['wheel', 'touchmove', 'keydown'].forEach(type =>
    root.addEventListener(type, () => { clicked = null; }, { passive: true }));
}

/* ── Project modal ────────────────────────────────── */

let modalReturnFocus = null;

function openModal(key) {
  const p = projects[key];

  document.getElementById('modal-badge').textContent = slashes(p.badge);
  document.getElementById('modal-title-el').textContent = p.title;
  document.getElementById('modal-subtitle-el').textContent = slashes(p.subtitle);
  setHtml('modal-desc-el', paragraphs(p.desc.split('\n\n')));

  const embedWrap = document.getElementById('modal-embed-wrap');
  const iframe = document.getElementById('modal-iframe');
  embedWrap.hidden = !p.embed;
  if (p.embed) iframe.src = p.embed;
  else iframe.removeAttribute('src');

  document.getElementById('modal-tags-el').textContent = p.tags.join(' / ');

  setHtml('modal-links-el', p.links.map(l =>
    `<a class="pill${l.primary ? ' pill-primary' : ''}" href="${l.href}" target="_blank" rel="noopener">${escapeHtml(l.label)} ${ARROW}</a>`
  ).join(''));

  const collabEl = document.getElementById('modal-collab-el');
  collabEl.textContent = p.collab || '';
  collabEl.hidden = !p.collab;

  modalReturnFocus = document.activeElement;
  document.getElementById('modal-overlay').classList.add('open');
  document.getElementById('web-view').classList.add('modal-open');
  document.getElementById('modal-close').focus();
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.getElementById('web-view').classList.remove('modal-open');
  document.getElementById('modal-iframe').removeAttribute('src');
  if (modalReturnFocus) modalReturnFocus.focus();
  modalReturnFocus = null;
}

function handleOverlayClick(e) {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
}

document.addEventListener('keydown', e => {
  if (!document.getElementById('modal-overlay').classList.contains('open')) return;

  if (e.key === 'Escape') closeModal();

  // Keep keyboard focus inside the open modal
  if (e.key === 'Tab') {
    const items = document.getElementById('modal-box').querySelectorAll('a[href], button');
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

renderWebView();
watchSections();
