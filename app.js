/**
 * Chanyut Benjapalakorn — Personal Portfolio Interactive Controller
 * Handles: Theme Toggle, Project Filtering, Deep-Dive Case Study Drawer,
 * One-Click Clipboard Copy + Toast, and Bento Card Cursor Spotlight.
 */

(function () {
  'use strict';

  /* ========================================================================
     1. DEEP-DIVE CASE STUDY DATA FOR ALL 3 FEATURED PROJECTS
     ======================================================================== */
  const PROJECTS_DATA = {
    matchwork: {
      id: 'matchwork',
      indexLabel: '01 / 03',
      year: '2026',
      roleBadge: 'UI/UX & Frontend Dev',
      badgeClass: 'badge-blue',
      imageSrc: './assets/matchwork-preview.png',
      imageAlt: 'MatchWork v2 — Candidate Swipe Deck & Weighted Skill Matching UI',
      images: [
        {
          src: './assets/matchwork-preview.png',
          alt: 'MatchWork v2 — Candidate Discover Swipe Deck with 88% Match Score and Weighted Skill Tags',
          caption: 'Candidate Discover: Swipe Deck & Tag-Weighted Compatibility Score'
        },
        {
          src: './assets/matchwork-recruiter.png',
          alt: 'MatchWork v2 — Recruiter Candidate Discovery Feed with Weighted Skill Tags and Filters',
          caption: 'Recruiter Discover: Candidate Ranking, Filters & Mutual-Interest Matching'
        },
        {
          src: './assets/matchwork-admin.png',
          alt: 'MatchWork v2 — Admin Console with KPI Cards, Recharts BarChart & PieChart Analytics',
          caption: 'Admin Console: Recharts Analytics Dashboard & Platform Governance'
        }
      ],
      bannerKicker: 'UI/UX & FRONTEND • REACT 19, SOCKET.IO & MYSQL',
      bannerSummary:
        'A dual-sided job and candidate matching prototype. I designed the skill-tag matching user flow, dashboard screens, and real-time chat UI, then built the React 19 frontend connected to REST APIs and a MySQL database.',
      title: 'MatchWork — Job & Candidate Matching Platform',
      subtitle: 'Dual-Sided Job & Candidate Matching Prototype with Skill-Tag Scoring & Real-Time Chat',
      facts: [
        { label: 'Role', value: 'UI/UX & Frontend Dev' },
        { label: 'Frontend & API', value: 'React 19 + REST API + Socket.io' },
        { label: 'Database & QA', value: 'MySQL + Docker + Jest' }
      ],
      problem:
        'Job seekers and part-time applicants often struggle to tell which roles match their actual skills, while recruiters waste time screening mismatched profiles without clear skill-fit indicators.',
      archHeading: 'Design Process & Frontend Integration',
      architectureIntro:
        'Started by mapping the two-sided user flow for candidates and recruiters, then built the React 19 + Tailwind CSS v4 interface connected to an Express.js REST API, Socket.io chat rooms, and a MySQL database.',
      flowSteps: [
        {
          tag: 'STEP 01 • USER FLOW & MATCH LOGIC',
          title: 'Skill-Tag Matching Flow',
          desc: 'Designed the discovery flow where weighted skill tags (0.0–1.0), work style, and experience level calculate a visible % Match Score on each card before a user decides to apply or pass.'
        },
        {
          tag: 'STEP 02 • UI DESIGN & SWIPE DECK',
          title: 'Candidate & Recruiter Interfaces',
          desc: 'Designed and built the Swipe Deck UI (Like, Save, Pass with keyboard shortcuts and undo) alongside a Recruiter discovery feed with tag filters.'
        },
        {
          tag: 'STEP 03 • REAL-TIME CHAT & AUTH',
          title: 'Socket.io Chat & Role Access',
          desc: 'Connected JWT-authenticated Socket.io chat rooms that unlock on mutual interest, plus a Demo Account Switcher to test Candidate, Company, and Admin views.'
        },
        {
          tag: 'STEP 04 • DASHBOARD & DATA',
          title: 'Admin Console & MySQL Connection',
          desc: 'Built the Admin dashboard with Recharts charts for skill-tag demand and moderation, backed by Sequelize ORM (MySQL 8.0) and verified with 5 Jest test suites.'
        }
      ],
      highlights: [
        'Designed the dual-sided user flow and Swipe Deck UI that surfaces weighted skill-tag compatibility scores upfront.',
        'Built responsive React 19 + Tailwind CSS v4 screens for Candidate Discovery, Recruiter Feeds, and the Recharts Admin Dashboard.',
        'Connected frontend state to Express REST APIs, MySQL (via Sequelize), and JWT-authenticated Socket.io real-time chat.',
        'Packaged the prototype with Docker Compose and wrote 5 Jest test suites to check core matching and auth flows.'
      ],
      techStack: [
        'React 19',
        'Vite 8',
        'Tailwind CSS v4',
        'Node.js',
        'Express.js',
        'Socket.io',
        'Sequelize ORM',
        'MySQL 8.0 / PostgreSQL',
        'Recharts',
        'JWT & bcryptjs',
        'Docker Compose',
        'Jest'
      ],
      demoUrl: 'https://matchwork-demo.onrender.com',
      githubUrl: 'https://github.com/Chanyut-Benja/MatchWork-Prototype'
    },

    easydorm: {
      id: 'easydorm',
      indexLabel: '02 / 03',
      year: '2026',
      roleBadge: 'Product Design & Web',
      badgeClass: 'badge-cyan',
      imageSrc: './assets/easydorm-preview.png',
      imageAlt: 'EasyDorm Upgrade — Student Home Dashboard & Announcements UI',
      images: [
        {
          src: './assets/easydorm-preview.png',
          alt: 'EasyDorm Upgrade — Student Home Dashboard with Balance Summary, Quick Actions & Dormitory Announcements',
          caption: 'Student Home: Balance Summary, Quick Actions & Dormitory Announcements'
        },
        {
          src: './assets/easydorm-billing.png',
          alt: 'EasyDorm Upgrade — Billing & Payment Screen with Water/Electricity Breakdown',
          caption: 'Billing & Payment: Water/Electricity Breakdown & PromptPay QR Flow'
        },
        {
          src: './assets/easydorm-admin.png',
          alt: 'EasyDorm Upgrade — Admin Console (Easy Dorm OPS) with KPI Cards & Slip Verification Queue',
          caption: 'Admin Console (Easy Dorm OPS): KPIs, Slip Verification & Maintenance Queue'
        }
      ],
      bannerKicker: 'UI/UX CASE STUDY • FIGMA (iOS HIG) & REACT 19 PROTOTYPE',
      bannerSummary:
        'A dormitory management prototype evolved from an iOS HIG Figma case study into a responsive React 19 + Tailwind CSS v4 web app for resident billing, PromptPay QR payments, and maintenance tracking.',
      title: 'EasyDorm — Smart Dormitory System',
      subtitle: 'iOS HIG Figma Case Study & Responsive React 19 Web Prototype',
      facts: [
        { label: 'Role', value: 'Product Designer & Frontend Dev' },
        { label: 'Design System', value: 'Figma (iOS HIG)' },
        { label: 'Frontend Prototype', value: 'React 19 + Tailwind CSS v4' }
      ],
      problem:
        'Dormitory residents and admins often deal with paper utility bills and scattered chat messages for repair requests, leading to missed due dates, unclear repair status, and slow manual slip checks.',
      archHeading: 'UX Requirements, Figma Design & React Prototype',
      architectureIntro:
        'Analyzed UX requirements for both residents and dorm admins, designed the component system in Figma following iOS Human Interface Guidelines (HIG), and built a responsive React 19 + Tailwind CSS v4 web prototype.',
      flowSteps: [
        {
          tag: 'STEP 01 • UX REQUIREMENTS',
          title: 'Resident & Admin Workflow Analysis',
          desc: 'Identified key pain points for both roles—checking monthly water/electricity bills, submitting repair tickets with photos, and verifying transfer slips.'
        },
        {
          tag: 'STEP 02 • FIGMA & iOS HIG',
          title: 'UI System & Usability Iteration',
          desc: 'Designed screens in Figma using iOS HIG spacing, typography, and clear navigation, then added persistent back controls and direct rating buttons after usability review.'
        },
        {
          tag: 'STEP 03 • STUDENT PROTOTYPE',
          title: 'Billing, PromptPay QR & Repair Flow',
          desc: 'Built utility breakdown views, PromptPay QR / Mobile Banking payment screens with digital receipts, and a step-by-step repair status tracker.'
        },
        {
          tag: 'STEP 04 • ADMIN & RESPONSIVE UI',
          title: 'Role Switcher & Adaptive Layout',
          desc: 'Implemented an Admin OPS view for slip approval and repair queues, plus a live Student/Admin switcher and Desktop/Mobile viewport toggle.'
        }
      ],
      highlights: [
        'Analyzed resident and admin UX requirements to simplify monthly utility billing and maintenance reporting into clear task flows.',
        'Designed reusable UI components and screens in Figma following iOS Human Interface Guidelines (HIG) and iterated after usability checks.',
        'Built the responsive web prototype in React 19 and Tailwind CSS v4 with adaptive Desktop sidebar and Mobile drawer layouts.',
        'Implemented interactive PromptPay QR payment flows, repair status tracking, and a live Student/Admin role switcher.'
      ],
      techStack: [
        'React 19',
        'Vite 8',
        'Tailwind CSS v4',
        'Figma (iOS HIG)',
        'Product Design',
        'UX/UI & Usability Testing',
        'Lucide Icons',
        'Adaptive Responsive UI'
      ],
      demoUrl: 'https://easydorm-upgrade.vercel.app',
      githubUrl: 'https://github.com/Chanyut-Benja/EasyDorm-Upgrade'
    },

    subjectn: {
      id: 'subjectn',
      indexLabel: '03 / 03',
      year: '2024',
      roleBadge: 'Game Development • Team of 6',
      badgeClass: 'badge-hybrid',
      imageSrc: './assets/subjectn-menu.jpg',
      imageAlt: 'Subject N: Lab Breakout — Title Screen & Main Menu',
      images: [
        {
          src: './assets/subjectn-menu.jpg',
          alt: 'Subject N: Lab Breakout — Title Screen & Main Menu (Play, Skill Tree, Settings, How to Play)',
          caption: 'Main Menu & Persistent Skill Tree Entry'
        },
        {
          src: './assets/subjectn-boss-brute.jpg',
          alt: 'Subject N: Lab Breakout — Floor 1 Boss Fight against The Brute with combat HUD',
          caption: 'Floor 1 Boss Encounter: The Brute & Combat HUD'
        },
        {
          src: './assets/subjectn-boss-stormcaller.jpg',
          alt: 'Subject N: Lab Breakout — Floor 2 Boss Fight against The Stormcaller with Weapons, Tech Passives, and Research Boons',
          caption: 'Floor 2 Boss Encounter: The Stormcaller & Modular Augment Loadout'
        }
      ],
      bannerKicker: 'TEAM OF 6 • 2D ACTION ROGUE-LITE (UNITY & C#)',
      bannerSummary:
        'A 2D top-down sci-fi action rogue-lite built in a Team of 6. I focused on designing the gameplay loop, Hades-style boon upgrade mechanics, and writing C# scripts in Unity for skill progression and combat HUD.',
      title: 'Subject N: Lab Breakout — 2D Action Rogue-lite',
      subtitle: 'Team of 6 Project • Modular Boon Upgrades, Skill Tree & C# Systems in Unity',
      facts: [
        { label: 'Role', value: 'Game Systems & C# Dev' },
        { label: 'Team Size', value: 'Team of 6' },
        { label: 'Engine', value: 'Unity Engine (C#)' }
      ],
      problem:
        'In a 2D action rogue-lite, runs feel repetitive if combat pacing is flat or upgrades only tweak basic numbers. We needed flexible skill and boon mechanics that create varied builds across floors while keeping Unity code easy for a 6-person team to maintain.',
      archHeading: 'Game Systems Design & C# Implementation',
      architectureIntro:
        'Designed modular upgrade and progression systems in Unity using C# and ScriptableObjects, separating skill data from combat controllers so our 6-person team could test and balance runs without breaking shared scenes.',
      flowSteps: [
        {
          tag: 'STEP 01 • GAMEPLAY PACING',
          title: 'Multi-Floor Lab Loop',
          desc: 'Structured containment-lab floors with escalating enemy waves, room-clear rewards, and boss fights (The Brute and The Stormcaller).'
        },
        {
          tag: 'STEP 02 • BOON MECHANICS',
          title: 'Randomized In-Run Upgrades',
          desc: 'Designed and scripted Hades-inspired post-room boon cards in C# that modify attacks, dashes, and passive tech effects during each run.'
        },
        {
          tag: 'STEP 03 • SKILL PROGRESSION',
          title: 'Persistent Skill Point Tree & HUD',
          desc: 'Built the node-based Skill Tree UI and C# unlock logic for permanent stat upgrades, along with combat HUD indicators for HP and active boons.'
        },
        {
          tag: 'STEP 04 • TEAM OF 6 WORKFLOW',
          title: 'Modular Unity & Git Collaboration',
          desc: 'Organized ScriptableObjects and Prefabs cleanly across a Team of 6 (programmers and artists) to reduce Git merge conflicts during playtesting.'
        }
      ],
      highlights: [
        'Co-developed in a Team of 6, taking ownership of core gameplay systems, boon upgrade mechanics, and in-game HUD UI.',
        'Wrote C# scripts and ScriptableObject data structures in Unity for randomized room-clear boons and stackable combat modifiers.',
        'Built the persistent Skill Point Tree UI and prerequisite unlock logic to support meta-progression between runs.',
        'Iterated on combat pacing, boss encounters, and upgrade balance through team playtesting sessions.'
      ],
      techStack: [
        'Unity',
        'C#',
        'Game Systems Architecture',
        'ScriptableObjects',
        'Game UI/HUD',
        'Adobe Illustrator',
        'Git/GitHub'
      ],
      githubUrl: 'https://github.com/Chanyut-Benja/lab-breakout-roguelite'
    }
  };

  const PROJECT_ORDER = ['matchwork', 'easydorm', 'subjectn'];

  /* ========================================================================
     2. THEME CONTROLLER (LIGHT #F8FAFC <-> DARK #0B0F19)
     ======================================================================== */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeLabelEl = document.getElementById('theme-label');
  const metaThemeColor = document.getElementById('meta-theme-color');
  const THEME_STORAGE_KEY = 'chanyut-portfolio-theme';

  function applyTheme(theme) {
    const normalized = theme === 'dark' ? 'dark' : 'light';
    htmlEl.setAttribute('data-theme', normalized);

    if (themeLabelEl) {
      themeLabelEl.textContent = normalized === 'light' ? 'Dark' : 'Light';
    }

    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', normalized === 'dark' ? '#0A0A0A' : '#FAFAFA');
    }
  }

  // Initialize saved theme (defaults to crisp Light Mode #F8FAFC as specified)
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === 'dark' || savedTheme === 'light') {
      applyTheme(savedTheme);
    } else {
      applyTheme('light');
    }
  } catch (_) {
    applyTheme('light');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function () {
      const current = htmlEl.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (_) {
        // Ignore storage errors in private mode
      }
    });
  }

  /* ========================================================================
     3. INTERACTIVE PROJECT FILTER BAR
     ======================================================================== */
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectsGrid = document.getElementById('projects-grid');
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  let currentFilter = 'all';

  function filterProjects(category) {
    currentFilter = category;

    filterButtons.forEach(function (btn) {
      const isMatch = btn.dataset.filter === category;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    let visibleIndex = 0;
    projectCards.forEach(function (card) {
      const categories = (card.dataset.categories || '').split(/\s+/);
      const shouldShow = category === 'all' || categories.includes(category);

      card.classList.remove('is-filtering-in');

      if (shouldShow) {
        card.classList.remove('is-hidden');
        card.classList.add('is-visible');
        card.style.transitionDelay = '0ms';
        // Force reflow for crisp staggered entrance animation
        void card.offsetWidth;
        card.style.animationDelay = visibleIndex * 60 + 'ms';
        card.classList.add('is-filtering-in');
        visibleIndex += 1;
      } else {
        card.classList.add('is-hidden');
        card.style.animationDelay = '0ms';
      }
    });

    if (projectsGrid) {
      projectsGrid.classList.remove('filtered-1', 'filtered-2');
      if (category !== 'all') {
        if (visibleIndex === 1) {
          projectsGrid.classList.add('filtered-1');
        } else if (visibleIndex === 2) {
          projectsGrid.classList.add('filtered-2');
        }
      }
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetFilter = btn.dataset.filter || 'all';
      if (targetFilter !== currentFilter) {
        filterProjects(targetFilter);
      }
    });
  });

  /* Interactive Hero Focus Cards -> Smooth Scroll to #projects & Auto-Filter */
  const focusCards = Array.from(document.querySelectorAll('.focus-card[data-filter-target]'));
  const projectsSection = document.getElementById('projects');

  function activateFocusCard(card) {
    const targetFilter = card.dataset.filterTarget;
    if (!targetFilter) return;

    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    const matchingFilterBtn = document.querySelector('.filter-btn[data-filter="' + targetFilter + '"]');
    if (matchingFilterBtn) {
      matchingFilterBtn.click();
    } else {
      filterProjects(targetFilter);
    }
  }

  focusCards.forEach(function (card) {
    card.addEventListener('click', function () {
      activateFocusCard(card);
    });
    card.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activateFocusCard(card);
      }
    });
  });

  /* ========================================================================
     4. FULL-PAGE PROJECT DETAIL VIEW & COBALT-CYAN CURTAIN TRANSITION
     ======================================================================== */
  const mainContent = document.getElementById('main-content');
  const detailView = document.getElementById('project-detail-view');
  const pageTransition = document.getElementById('page-transition');
  const pdBackBtn = document.getElementById('pd-back-btn');
  const pdPrevBtn = document.getElementById('pd-prev-btn');
  const pdNextBtn = document.getElementById('pd-next-btn');

  const pdRoleBadge = document.getElementById('pd-role-badge');
  const pdIndexBadge = document.getElementById('pd-index-badge');
  const pdTitle = document.getElementById('pd-title');
  const pdSubtitle = document.getElementById('pd-subtitle');
  const pdGithubIconLink = document.getElementById('pd-github-icon-link');
  const pdYear = document.getElementById('pd-year');
  const pdRole = document.getElementById('pd-role');
  const pdTechLine = document.getElementById('pd-tech-line');
  const pdSummary = document.getElementById('pd-summary');
  const pdProblem = document.getElementById('pd-problem');
  const pdHighlights = document.getElementById('pd-highlights');
  const pdArchHeading = document.getElementById('pd-arch-heading');
  const pdArchIntro = document.getElementById('pd-architecture-intro');
  const pdFlowSteps = document.getElementById('pd-flow-steps');
  const pdShowcase = document.getElementById('pd-showcase');
  const pdHeaderActions = document.getElementById('pd-header-actions');
  const pdHeaderDemoBtn = document.getElementById('pd-header-demo-btn');
  const pdDemoBtn = document.getElementById('pd-demo-btn');
  const pdGithubBtn = document.getElementById('pd-github-btn');

  let activeProjectId = null;
  let lastFocusedTrigger = null;
  let savedScrollY = 0;
  let isTransitioning = false;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderProjectDetail(projectId) {
    const data = PROJECTS_DATA[projectId];
    if (!data) return;

    activeProjectId = projectId;

    if (pdRoleBadge) {
      pdRoleBadge.className = 'role-badge ' + data.badgeClass;
      pdRoleBadge.textContent = data.roleBadge;
    }
    if (pdIndexBadge) pdIndexBadge.textContent = data.indexLabel;
    if (pdTitle) pdTitle.textContent = data.title;
    if (pdSubtitle) pdSubtitle.textContent = data.subtitle;
    if (pdGithubIconLink) pdGithubIconLink.setAttribute('href', data.githubUrl);
    if (pdYear) pdYear.textContent = data.year || '2025';
    if (pdRole) pdRole.textContent = (data.facts && data.facts[0] && data.facts[0].value) || data.roleBadge;
    if (pdTechLine) pdTechLine.textContent = data.techStack.join(', ');
    if (pdSummary) pdSummary.textContent = data.bannerSummary;
    if (pdProblem) pdProblem.textContent = data.problem;
    if (pdArchHeading) pdArchHeading.textContent = data.archHeading;
    if (pdArchIntro) pdArchIntro.textContent = data.architectureIntro;

    if (pdHighlights) {
      pdHighlights.innerHTML = data.highlights
        .map(function (item) {
          return '<li>' + escapeHtml(item) + '</li>';
        })
        .join('');
    }

    if (pdFlowSteps) {
      pdFlowSteps.innerHTML = data.flowSteps
        .map(function (step) {
          return (
            '<div class="pd-flow-card">' +
            '<span class="pd-flow-tag">' + escapeHtml(step.tag) + '</span>' +
            '<div class="pd-flow-title">' + escapeHtml(step.title) + '</div>' +
            '<p class="pd-flow-desc">' + escapeHtml(step.desc) + '</p>' +
            '</div>'
          );
        })
        .join('');
    }

    if (pdShowcase) {
      if (data.images && data.images.length > 0) {
        pdShowcase.innerHTML = data.images
          .map(function (img) {
            return (
              '<figure class="pd-showcase-frame">' +
              '<img src="' + escapeHtml(img.src) + '" alt="' + escapeHtml(img.alt || data.title) + '" class="pd-showcase-img" loading="lazy" />' +
              (img.caption ? '<figcaption class="pd-showcase-caption">' + escapeHtml(img.caption) + '</figcaption>' : '') +
              '</figure>'
            );
          })
          .join('');
      } else if (data.imageSrc) {
        pdShowcase.innerHTML =
          '<div class="pd-showcase-frame">' +
          '<img src="' + escapeHtml(data.imageSrc) + '" alt="' + escapeHtml(data.imageAlt || data.title) + '" class="pd-showcase-img" loading="lazy" />' +
          '</div>';
      } else {
        pdShowcase.innerHTML =
          '<div class="pd-game-showcase">' +
          '<div class="pd-game-hud-top">' +
          '<span>SECTOR B-03 // CONTAINMENT LAB</span>' +
          '<span>UNITY 2D • C# SYSTEMS</span>' +
          '</div>' +
          '<div class="pd-game-hp-bar"><div class="pd-game-hp-fill"></div></div>' +
          '<div class="pd-game-augments">' +
          '<div class="pd-game-augment-card">' +
          '<span class="pd-game-augment-tag">AUGMENT 01</span>' +
          '<div class="pd-game-augment-name">Overclock Dash</div>' +
          '<p class="pd-game-augment-desc">Modular dash cooldown &amp; kinetic burst modifier.</p>' +
          '</div>' +
          '<div class="pd-game-augment-card">' +
          '<span class="pd-game-augment-tag">AUGMENT 02</span>' +
          '<div class="pd-game-augment-name">Arc Capacitor</div>' +
          '<p class="pd-game-augment-desc">Chain-lightning synergy on primary weapon hits.</p>' +
          '</div>' +
          '<div class="pd-game-augment-card">' +
          '<span class="pd-game-augment-tag">META TREE</span>' +
          '<div class="pd-game-augment-name">Skill Point Graph</div>' +
          '<p class="pd-game-augment-desc">Persistent node unlocks with prerequisite validation.</p>' +
          '</div>' +
          '</div>' +
          '</div>';
      }
    }

    if (pdGithubBtn) pdGithubBtn.setAttribute('href', data.githubUrl);

    if (data.demoUrl) {
      if (pdHeaderActions) pdHeaderActions.hidden = false;
      if (pdHeaderDemoBtn) pdHeaderDemoBtn.setAttribute('href', data.demoUrl);
      if (pdDemoBtn) {
        pdDemoBtn.hidden = false;
        pdDemoBtn.setAttribute('href', data.demoUrl);
      }
    } else {
      if (pdHeaderActions) pdHeaderActions.hidden = true;
      if (pdHeaderDemoBtn) pdHeaderDemoBtn.setAttribute('href', '#');
      if (pdDemoBtn) {
        pdDemoBtn.hidden = true;
        pdDemoBtn.setAttribute('href', '#');
      }
    }
  }

  function runPageTransition(onCovered, skipAnimation) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (skipAnimation || reduceMotion || !pageTransition) {
      onCovered();
      return;
    }

    isTransitioning = true;
    pageTransition.classList.remove('is-leaving');
    pageTransition.classList.add('is-active', 'is-entering');

    setTimeout(function () {
      onCovered();
      pageTransition.classList.remove('is-entering');
      pageTransition.classList.add('is-leaving');

      setTimeout(function () {
        pageTransition.classList.remove('is-active', 'is-leaving');
        isTransitioning = false;
      }, 380);
    }, 340);
  }

  function openProjectDetail(projectId, triggerEl, options) {
    const opts = options || {};
    if (!detailView || !mainContent || !PROJECTS_DATA[projectId] || isTransitioning) return;

    const wasAlreadyOpen = !detailView.hidden;
    if (!wasAlreadyOpen) {
      savedScrollY = window.scrollY;
      lastFocusedTrigger = triggerEl || document.activeElement;
    }

    runPageTransition(function () {
      renderProjectDetail(projectId);
      mainContent.hidden = true;
      detailView.hidden = false;
      detailView.setAttribute('aria-hidden', 'false');
      document.body.classList.add('project-detail-active');
      window.scrollTo({ top: 0, behavior: 'instant' });

      if (opts.updateHash !== false) {
        const targetHash = '#project/' + projectId;
        if (window.location.hash !== targetHash) {
          history.pushState({ projectId: projectId }, '', targetHash);
        }
      }

      if (pdBackBtn) {
        pdBackBtn.focus({ preventScroll: true });
      }
    }, opts.skipAnimation);
  }

  function closeProjectDetail(options) {
    const opts = options || {};
    if (!detailView || !mainContent || detailView.hidden || isTransitioning) return;

    runPageTransition(function () {
      detailView.hidden = true;
      detailView.setAttribute('aria-hidden', 'true');
      mainContent.hidden = false;
      document.body.classList.remove('project-detail-active');
      activeProjectId = null;

      if (opts.updateHash !== false) {
        history.pushState(null, '', '#projects');
      }

      window.scrollTo({ top: savedScrollY || 0, behavior: 'instant' });
      if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
        lastFocusedTrigger.focus({ preventScroll: true });
      }
    }, opts.skipAnimation);
  }

  function navigateProjectDetail(direction) {
    if (!activeProjectId || isTransitioning) return;
    const idx = PROJECT_ORDER.indexOf(activeProjectId);
    if (idx === -1) return;
    const nextIdx = (idx + direction + PROJECT_ORDER.length) % PROJECT_ORDER.length;
    openProjectDetail(PROJECT_ORDER[nextIdx], null, { skipAnimation: false });
  }

  // Bind Project Row Click & Keyboard Activation
  projectCards.forEach(function (card) {
    card.addEventListener('click', function (event) {
      if (event.target.closest('a')) return;
      const projectId = card.dataset.projectId;
      openProjectDetail(projectId, card);
    });

    card.addEventListener('keydown', function (event) {
      if (event.target.closest('a')) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        const projectId = card.dataset.projectId;
        openProjectDetail(projectId, card);
      }
    });
  });

  if (pdBackBtn) {
    pdBackBtn.addEventListener('click', function () {
      closeProjectDetail();
    });
  }
  if (pdPrevBtn) {
    pdPrevBtn.addEventListener('click', function () {
      navigateProjectDetail(-1);
    });
  }
  if (pdNextBtn) {
    pdNextBtn.addEventListener('click', function () {
      navigateProjectDetail(1);
    });
  }

  document.addEventListener('keydown', function (event) {
    if (!detailView || detailView.hidden) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeProjectDetail();
    } else if (event.key === 'ArrowLeft') {
      navigateProjectDetail(-1);
    } else if (event.key === 'ArrowRight') {
      navigateProjectDetail(1);
    }
  });

  // Sync with browser Back / Forward buttons & direct hash links
  function handleHashRoute(skipAnimation) {
    const match = window.location.hash.match(/^#project\/([a-z0-9-]+)$/i);
    if (match && PROJECTS_DATA[match[1]]) {
      openProjectDetail(match[1], null, { updateHash: false, skipAnimation: !!skipAnimation });
    } else if (detailView && !detailView.hidden) {
      closeProjectDetail({ updateHash: false, skipAnimation: !!skipAnimation });
    }
  }

  window.addEventListener('popstate', function () {
    handleHashRoute(false);
  });

  handleHashRoute(true);

  /* ========================================================================
     5. ONE-CLICK CLIPBOARD COPY + FLOATING TOAST
     ======================================================================== */
  const toastEl = document.getElementById('toast');
  const toastMessageEl = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMessageEl) return;
    if (toastTimer) clearTimeout(toastTimer);

    toastMessageEl.textContent = message;
    toastEl.hidden = false;

    requestAnimationFrame(function () {
      toastEl.classList.add('is-visible');
    });

    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
      setTimeout(function () {
        toastEl.hidden = true;
      }, 240);
    }, 2400);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        resolve();
      } catch (err) {
        reject(err);
      }
    });
  }

  // Hero Email Copy Button
  document.querySelectorAll('.copy-email-btn').forEach(function (btn) {
    const textSpan = btn.querySelector('.copy-btn-text');
    let resetBtnTimer = null;

    btn.addEventListener('click', function () {
      const value = btn.dataset.copy || 'chanyut.benjapala@gmail.com';
      const defaultLabel = btn.dataset.labelDefault || value;

      copyToClipboard(value).then(function () {
        btn.classList.add('is-copied');
        if (textSpan) {
          textSpan.textContent = 'Email Copied!';
        }
        showToast('Copied ' + value + ' to clipboard');

        if (resetBtnTimer) clearTimeout(resetBtnTimer);
        resetBtnTimer = setTimeout(function () {
          btn.classList.remove('is-copied');
          if (textSpan) {
            textSpan.textContent = defaultLabel;
          }
        }, 2200);
      });
    });
  });

  // Connect Card Quick Copy Buttons
  document.querySelectorAll('.mini-copy-btn').forEach(function (btn) {
    let resetMiniTimer = null;
    const originalText = btn.textContent.trim();

    btn.addEventListener('click', function () {
      const value = btn.dataset.copy || '';
      if (!value) return;

      copyToClipboard(value).then(function () {
        btn.classList.add('is-copied');
        btn.textContent = 'Copied ✓';
        showToast('Copied ' + value + ' to clipboard');

        if (resetMiniTimer) clearTimeout(resetMiniTimer);
        resetMiniTimer = setTimeout(function () {
          btn.classList.remove('is-copied');
          btn.textContent = originalText;
        }, 2000);
      });
    });
  });

  /* ========================================================================
     6. BENTO / HUD CARD SUBTLE CURSOR SPOTLIGHT TRACKING
     ======================================================================== */
  const allBentoCards = document.querySelectorAll('.bento-card, .hud-glass-card');
  allBentoCards.forEach(function (card) {
    card.addEventListener('mousemove', function (event) {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      card.style.setProperty('--mouse-x', x + 'px');
      card.style.setProperty('--mouse-y', y + 'px');
    });
  });

  /* ========================================================================
     7. HERO, SCROLL CHOREOGRAPHY & INTERACTIVE MICRO-INTERACTIONS
     ======================================================================== */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  // Ambient Mouse Glow, Scroll Indicator & Scroll-Velocity Asterisk Loop (60fps)
  const scrollFill = document.getElementById('scroll-fill');
  const stackAsterisks = Array.from(document.querySelectorAll('.stack-asterisk'));

  function getTargetScrollPercent() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
    return 24 + progress * 76;
  }

  if (prefersReducedMotion) {
    if (scrollFill) {
      const syncScroll = function () {
        scrollFill.style.height = getTargetScrollPercent().toFixed(2) + '%';
      };
      window.addEventListener('scroll', syncScroll, { passive: true });
      syncScroll();
    }
  } else {
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.4;
    let currentX = targetX;
    let currentY = targetY;
    let currentX2 = targetX;
    let currentY2 = targetY;

    let targetFill = getTargetScrollPercent();
    let currentFill = targetFill;

    let lastScrollY = window.scrollY;
    let asteriskAngle = 0;
    let asteriskVelocity = 0;

    stackAsterisks.forEach(function (el) {
      el.classList.add('is-js-driven');
    });

    window.addEventListener(
      'pointermove',
      function (e) {
        targetX = e.clientX;
        targetY = e.clientY;
      },
      { passive: true }
    );

    window.addEventListener(
      'scroll',
      function () {
        targetFill = getTargetScrollPercent();
        const nowY = window.scrollY;
        const delta = nowY - lastScrollY;
        lastScrollY = nowY;
        asteriskVelocity = Math.max(-18, Math.min(18, asteriskVelocity + delta * 0.22));
      },
      { passive: true }
    );

    window.addEventListener(
      'resize',
      function () {
        targetFill = getTargetScrollPercent();
      },
      { passive: true }
    );

    function tickAnimations() {
      // Layered lerp for Cobalt & Cyan ambient glows
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      currentX2 += (targetX - currentX2) * 0.045;
      currentY2 += (targetY - currentY2) * 0.045;

      htmlEl.style.setProperty('--mx', currentX.toFixed(1) + 'px');
      htmlEl.style.setProperty('--my', currentY.toFixed(1) + 'px');
      htmlEl.style.setProperty('--mx2', currentX2.toFixed(1) + 'px');
      htmlEl.style.setProperty('--my2', currentY2.toFixed(1) + 'px');

      // Smooth scroll progress bar
      if (scrollFill) {
        currentFill += (targetFill - currentFill) * 0.16;
        scrollFill.style.height = currentFill.toFixed(2) + '%';
      }

      // Continuous + scroll-velocity asterisk rotation
      if (stackAsterisks.length > 0) {
        asteriskAngle = (asteriskAngle + 0.42 + asteriskVelocity) % 360;
        asteriskVelocity *= 0.92;
        if (Math.abs(asteriskVelocity) < 0.01) asteriskVelocity = 0;
        const rot = 'rotate(' + asteriskAngle.toFixed(2) + 'deg)';
        stackAsterisks.forEach(function (el) {
          el.style.transform = rot;
        });
      }

      requestAnimationFrame(tickAnimations);
    }

    requestAnimationFrame(tickAnimations);
  }

  // Hero Focus Cards 3D Perspective Tilt
  if (!prefersReducedMotion && isFinePointer) {
    document.querySelectorAll('.focus-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        const rx = (-ny * 8).toFixed(2);
        const ry = (nx * 10).toFixed(2);
        card.style.transform =
          'perspective(900px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateX(-8px)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });

    // Selected Project Row Floating Thumbnail Vertical Parallax
    document.querySelectorAll('.selected-project-row').forEach(function (row) {
      row.addEventListener('mousemove', function (e) {
        const rect = row.getBoundingClientRect();
        const offsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 18;
        row.style.setProperty('--thumb-y', offsetY.toFixed(1) + 'px');
      });

      row.addEventListener('mouseleave', function () {
        row.style.setProperty('--thumb-y', '0px');
      });
    });

    // Magnetic Effect on Primary & Secondary HUD Buttons
    document.querySelectorAll('.hud-btn-primary, .hud-btn-secondary').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width * 0.5)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height * 0.5)) * 0.22;
        const tx = Math.max(-8, Math.min(8, dx)).toFixed(1);
        const ty = Math.max(-6, Math.min(6, dy)).toFixed(1);
        btn.style.transform = 'translate(' + tx + 'px, ' + ty + 'px) translateY(-2px)';
      });

      btn.addEventListener('mouseleave', function () {
        btn.style.transform = '';
      });
    });
  }

  // Stack Item Icon-Color Glow Extraction
  function toRgba(colorStr, alpha) {
    const match = colorStr.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!match) return '';
    return 'rgba(' + match[1] + ', ' + match[2] + ', ' + match[3] + ', ' + alpha + ')';
  }

  document.querySelectorAll('.stack-item').forEach(function (item) {
    const icon = item.querySelector('.stack-icon');
    if (!icon || icon.classList.contains('stack-icon-neutral')) return;
    const computedColor = window.getComputedStyle(icon).color;
    const softGlow = toRgba(computedColor, 0.34);
    if (computedColor && softGlow) {
      item.style.setProperty('--item-glow', computedColor);
      item.style.setProperty('--item-glow-soft', softGlow);
    }
  });

  // Scroll-Reveal Choreography (reveals cleanly on scroll into view)
  const revealTargets = Array.from(
    document.querySelectorAll(
      '.stack-hud-tag:not(.hud-tag-compact), .hud-section-title, .hud-section-subtitle, .stack-row, .selected-project-row, .edu-hud-row, .contact-row'
    )
  );

  function setStackItemDelays(row, staggered) {
    if (!row.classList.contains('stack-row')) return;
    row.querySelectorAll('.stack-item').forEach(function (item, idx) {
      item.style.transitionDelay = staggered ? idx * 45 + 'ms' : '0ms';
    });
  }

  function revealRowElement(row, delayMs) {
    if (row._revealTimer) clearTimeout(row._revealTimer);
    row.classList.remove('is-scroll-above');
    setStackItemDelays(row, true);
    row.style.transitionDelay = delayMs + 'ms';
    row.classList.add('is-visible');

    // Clear transitionDelay after reveal so hover micro-interactions respond instantly
    row._revealTimer = setTimeout(function () {
      row.style.transitionDelay = '0ms';
      setStackItemDelays(row, false);
    }, 700 + delayMs);
  }

  if (revealTargets.length > 0) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealTargets.forEach(function (row) {
        row.classList.add('is-visible');
        setStackItemDelays(row, false);
      });
    } else {
      const rowObserver = new IntersectionObserver(
        function (entries) {
          let batchIdx = 0;
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              revealRowElement(entry.target, batchIdx * 60);
              batchIdx += 1;
              rowObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
      );

      revealTargets.forEach(function (row) {
        rowObserver.observe(row);
      });

      function revealInOrAboveViewport() {
        let batchIdx = 0;
        const thresholdY = window.innerHeight + 60;
        revealTargets.forEach(function (row) {
          if (row.classList.contains('is-visible')) return;
          const rect = row.getBoundingClientRect();
          if (rect.top < thresholdY) {
            revealRowElement(row, Math.min(batchIdx * 40, 160));
            batchIdx += 1;
            rowObserver.unobserve(row);
          }
        });
      }

      window.addEventListener('hashchange', function () {
        setTimeout(revealInOrAboveViewport, 60);
      });

      document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function () {
          setTimeout(revealInOrAboveViewport, 80);
          setTimeout(revealInOrAboveViewport, 380);
        });
      });

      window.addEventListener('scroll', revealInOrAboveViewport, { passive: true });
      revealInOrAboveViewport();
    }
  }

  /* =========================================================
     8. CV PREVIEW MODAL
     ========================================================= */
  const cvModal = document.getElementById('cv-preview-modal');
  const cvFrame = document.getElementById('cv-preview-frame');
  const cvCloseBtn = document.getElementById('cv-modal-close');
  const cvTriggers = document.querySelectorAll('[data-cv-preview]');
  let lastCvTrigger = null;
  let cvCloseTimer = null;

  if (cvFrame) {
    cvFrame.addEventListener('load', function () {
      cvFrame.dataset.loaded = 'true';
      if (cvModal) cvModal.classList.remove('is-loading');
    });
  }

  function openCvModal(trigger) {
    if (!cvModal) return;
    if (cvCloseTimer) {
      clearTimeout(cvCloseTimer);
      cvCloseTimer = null;
    }
    lastCvTrigger = trigger || document.activeElement;
    if (cvFrame && !cvFrame.getAttribute('src')) {
      cvModal.classList.add('is-loading');
      cvFrame.setAttribute('src', './assets/Chanyut_Benjapalakorn_CV.pdf#view=FitH');
    }
    cvModal.hidden = false;
    cvModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (prefersReducedMotion) {
      cvModal.classList.add('is-open');
    } else {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          cvModal.classList.add('is-open');
        });
      });
    }

    if (cvCloseBtn) cvCloseBtn.focus();
  }

  function closeCvModal() {
    if (!cvModal || cvModal.hidden) return;
    cvModal.classList.remove('is-open');
    cvModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    const hideDelay = prefersReducedMotion ? 0 : 280;
    cvCloseTimer = setTimeout(function () {
      cvModal.hidden = true;
      cvCloseTimer = null;
    }, hideDelay);

    if (lastCvTrigger && typeof lastCvTrigger.focus === 'function') {
      lastCvTrigger.focus();
    }
  }

  cvTriggers.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      openCvModal(btn);
    });
  });

  if (cvCloseBtn) {
    cvCloseBtn.addEventListener('click', closeCvModal);
  }

  if (cvModal) {
    cvModal.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-cv-close')) {
        closeCvModal();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && cvModal && !cvModal.hidden) {
      closeCvModal();
    }
  });
})();
