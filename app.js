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
    easydorm: {
      id: 'easydorm',
      indexLabel: '01 / 03',
      year: '2025',
      roleBadge: 'UX/UI & Frontend Dev',
      badgeClass: 'badge-cyan',
      imageSrc: './assets/easydorm-preview.png',
      imageAlt: 'EasyDorm — Student Home Dashboard & Announcements UI',
      images: [
        {
          src: './assets/easydorm-preview.png',
          alt: 'EasyDorm — Student Home Dashboard with Balance Summary, Quick Actions & Dormitory Announcements',
          caption: 'Student Home: Balance Summary, Quick Actions & Dormitory Announcements'
        },
        {
          src: './assets/easydorm-billing.png',
          alt: 'EasyDorm — Billing & Payment Screen with Water/Electricity Breakdown and PromptPay QR',
          caption: 'Billing & Payment: Itemized PromptPay QR Utility Billing & Digital Receipts'
        },
        {
          src: './assets/easydorm-admin.png',
          alt: 'EasyDorm — Admin Console with KPI Cards, Payment Slip Verification & Maintenance Queue',
          caption: 'Admin Console: Payment Slip Verification & Maintenance Ticketing Dashboard'
        }
      ],
      bannerKicker: 'UX/UI & FRONTEND • REACT 19, VITE, TAILWIND CSS 4 & CONTEXT API',
      bannerSummary:
        'A responsive dormitory management web application translated from a Human Interface Design case study into a 17-screen React 19 + Tailwind CSS 4 app with live desktop/mobile viewport switching and role-based resident and admin workflows.',
      title: 'EasyDorm — Responsive Dormitory Management & UX/UI Web Application',
      subtitle: '17-Screen Responsive UX/UI Case Study & React 19 Prototype with Live Role & Viewport Switching',
      facts: [
        { label: 'Role', value: 'UX/UI & Frontend Dev' },
        { label: 'Architecture', value: 'React 19 + Vite + Context API' },
        { label: 'UX/UI Focus', value: '17 Screens + ViewSwitcher + navStack' }
      ],
      problem:
        'Dormitory residents and admins often deal with paper utility bills and scattered chat messages for repair requests, leading to missed due dates, unclear repair status, and slow manual payment slip checks.',
      archHeading: 'Human-Centered UX/UI & Dual-Viewport Prototyping',
      architectureIntro:
        'Translated a Human Interface Design case study into a 17-screen responsive web application built with React 19, Vite, Tailwind CSS 4, and Context API—featuring a live desktop/mobile viewport switcher (ViewSwitcher) and stack-based screen navigation (navStack).',
      flowSteps: [
        {
          tag: 'STEP 01 • HUMAN-CENTERED UX/UI',
          title: 'Resident & Admin User Flows',
          desc: 'Mapped end-to-end user flows for both residents and dorm admins—covering monthly utility billing, maintenance ticketing, and payment slip verification.'
        },
        {
          tag: 'STEP 02 • DUAL-VIEWPORT PROTOTYPING',
          title: 'ViewSwitcher & Stack Navigation',
          desc: 'Built a 17-screen responsive web app featuring a live desktop/mobile viewport switcher (ViewSwitcher) and stack-based screen navigation (navStack) managed via Context API.'
        },
        {
          tag: 'STEP 03 • BILLING & PAYMENTS',
          title: 'Itemized PromptPay QR & Receipts',
          desc: 'Designed and built itemized PromptPay QR utility billing screens, payment slip verification states, and digital receipt tracking.'
        },
        {
          tag: 'STEP 04 • ADMIN & ROLE SWITCHING',
          title: 'Maintenance Ticketing & Live Role Switch',
          desc: 'Implemented a maintenance ticketing dashboard and slip review queue with live Resident/Admin role switching for interactive testing.'
        }
      ],
      highlights: [
        'Translated a Human Interface Design case study into a 17-screen responsive web app with React 19, Vite, Tailwind CSS 4, and Context API.',
        'Engineered a live desktop/mobile viewport switcher (ViewSwitcher) and stack-based screen navigation (navStack) for dual-viewport prototyping.',
        'Built itemized PromptPay QR utility billing screens, payment slip verification states, and digital receipt tracking.',
        'Implemented a maintenance ticketing dashboard with live Resident/Admin role switching.'
      ],
      techStack: [
        'React 19',
        'Vite',
        'Tailwind CSS 4',
        'Context API',
        'Responsive UX/UI',
        'Figma'
      ],
      demoUrl: 'https://easydorm-upgrade.vercel.app',
      githubUrl: 'https://github.com/Chanyut-Benja/EasyDorm-Upgrade'
    },

    matchwork: {
      id: 'matchwork',
      indexLabel: '02 / 03',
      year: '2026',
      roleBadge: 'UX/UI & Frontend Dev',
      badgeClass: 'badge-blue',
      imageSrc: './assets/matchwork-preview.png',
      imageAlt: 'MatchWork — Candidate Swipe Deck & Match-Score Indicators UI',
      images: [
        {
          src: './assets/matchwork-preview.png',
          alt: 'MatchWork — Candidate Discover Swipe Deck with Match-Score Indicators and Skill Tags',
          caption: 'Candidate Discover: Gesture-Driven SwipeDeck & Match-Score Indicators'
        },
        {
          src: './assets/matchwork-recruiter.png',
          alt: 'MatchWork — Recruiter Candidate Discovery Feed with Skill-Tag Matching and Filters',
          caption: 'Recruiter Discover: Skill-Tag Matching, Filters & Mutual-Interest Workflows'
        },
        {
          src: './assets/matchwork-admin.png',
          alt: 'MatchWork — Admin Analytics Dashboard with Recharts BarChart & PieChart',
          caption: 'Admin Analytics Dashboard: Data Visualization with Recharts'
        }
      ],
      bannerKicker: 'UX/UI & FRONTEND • REACT 19, EXPRESS.JS, REST APIS & MYSQL',
      bannerSummary:
        'A job and candidate matching web platform featuring a gesture-driven card swipe interface (SwipeDeck), live chat interfaces, and an Admin Analytics Dashboard connected to Express.js RESTful APIs and a relational MySQL database.',
      title: 'MatchWork — Job & Candidate Matching Web Platform',
      subtitle: 'Interactive Swipe UX, Live Chat Interfaces & Relational MySQL Integration',
      facts: [
        { label: 'Role', value: 'UX/UI & Frontend Dev' },
        { label: 'Frontend', value: 'React 19 + Tailwind CSS 4 + Recharts' },
        { label: 'Backend & DB', value: 'Node.js + Express.js + REST APIs + MySQL' }
      ],
      problem:
        'Job seekers and part-time applicants often struggle to tell which roles match their actual skills, while recruiters waste time screening mismatched profiles without clear skill-fit indicators.',
      archHeading: 'Interactive Swipe UX & Frontend–Backend API Integration',
      architectureIntro:
        'Designed a gesture-driven card swipe interface (SwipeDeck), live chat UI, and Admin Analytics Dashboard using Recharts, then connected React components to Express.js RESTful APIs and a relational MySQL database.',
      flowSteps: [
        {
          tag: 'STEP 01 • INTERACTIVE SWIPE UX',
          title: 'SwipeDeck & Match-Score Indicators',
          desc: 'Designed a gesture-driven card swipe interface (SwipeDeck) surfacing skill-tag match-score indicators so candidates and recruiters can evaluate fit upfront.'
        },
        {
          tag: 'STEP 02 • REAL-TIME MESSAGING UI',
          title: 'Live Chat & Mutual-Interest Flows',
          desc: 'Built live chat interfaces unlocked through mutual-interest workflows alongside role-based Candidate, Recruiter, and Admin views.'
        },
        {
          tag: 'STEP 03 • ADMIN ANALYTICS',
          title: 'Recharts Analytics Dashboard',
          desc: 'Built an Admin Analytics Dashboard using Recharts to visualize platform activity, skill-tag demand, and matching metrics.'
        },
        {
          tag: 'STEP 04 • API & DATA MODELING',
          title: 'Express.js REST APIs & MySQL',
          desc: 'Connected React components to Express.js RESTful APIs and a relational MySQL database supporting user roles, JWT authentication, and skill-tag matching.'
        }
      ],
      highlights: [
        'Designed a gesture-driven card swipe interface (SwipeDeck) with match-score indicators for intuitive job and candidate discovery.',
        'Built live chat interfaces and an Admin Analytics Dashboard using Recharts in React 19 and Tailwind CSS 4.',
        'Connected React components to Node.js / Express.js RESTful APIs with JWT authentication.',
        'Modeled and integrated a relational MySQL database supporting user roles, skill-tag matching, and mutual-interest workflows.'
      ],
      techStack: [
        'React 19',
        'Tailwind CSS 4',
        'Node.js',
        'Express.js',
        'REST APIs',
        'MySQL',
        'Recharts',
        'JWT Authentication',
        'Jest'
      ],
      demoUrl: 'https://matchwork-demo.onrender.com',
      githubUrl: 'https://github.com/Chanyut-Benja/MatchWork-Prototype'
    },

    subjectn: {
      id: 'subjectn',
      indexLabel: '03 / 03',
      year: '2026',
      roleBadge: 'Game HUD & Systems Dev',
      badgeClass: 'badge-hybrid',
      imageSrc: './assets/subjectn-menu.jpg',
      imageAlt: 'Lab Breakout — Title Screen & Main Menu',
      images: [
        {
          src: './assets/subjectn-menu.jpg',
          alt: 'Lab Breakout — Title Screen & Main Menu (Play, Skill Tree, Settings, How to Play)',
          caption: 'Main Menu & Prerequisite-Based Skill Tree UI Entry'
        },
        {
          src: './assets/subjectn-boss-brute.jpg',
          alt: 'Lab Breakout — Boss Fight with Decoupled Boss HUD Interface',
          caption: 'Event-Driven Boss HUD Interface & Combat Feedback'
        },
        {
          src: './assets/subjectn-boss-stormcaller.jpg',
          alt: 'Lab Breakout — Boss Encounter with Weapon Evolution & Progression HUD',
          caption: 'Weapon Evolution & 18-Room Progression Loop'
        }
      ],
      bannerKicker: 'GAME HUD & SYSTEMS • UNITY 6 (URP 2D), C#, OOP & FSM',
      bannerSummary:
        'A 2D action roguelite game built in Unity 6 (URP 2D) with C#. I developed decoupled Boss HUD interfaces, a Black Market upgrade shop, and a prerequisite-based skill tree UI driven by clean C# state machines and event listeners.',
      title: 'Lab Breakout — 2D Action Roguelite Game',
      subtitle: 'Event-Driven Game HUD, Finite State Machines & 18-Room Progression Loop',
      facts: [
        { label: 'Role', value: 'Game HUD & Systems Dev' },
        { label: 'Engine & Code', value: 'Unity 6 (URP 2D) + C# + OOP' },
        { label: 'Architecture', value: 'Finite State Machines & Event Listeners' }
      ],
      problem:
        'In a fast-paced 2D action roguelite, tightly coupled combat scripts and UI elements make balancing upgrades and boss encounters difficult across a cross-functional team.',
      archHeading: 'Event-Driven Game HUD & Progression Systems',
      architectureIntro:
        'Architected decoupled game HUD and progression systems in Unity 6 (URP 2D) using C#, OOP, Finite State Machines, and event listeners—enabling clean collaboration on gameplay mechanics, UI feedback, and weapon evolution.',
      flowSteps: [
        {
          tag: 'STEP 01 • EVENT-DRIVEN HUD',
          title: 'Decoupled Boss HUD Interfaces',
          desc: 'Built decoupled Boss HUD interfaces powered by C# event listeners so combat health, phase changes, and visual feedback update cleanly without tight coupling.'
        },
        {
          tag: 'STEP 02 • PROGRESSION UI',
          title: 'Black Market Shop & Skill Tree',
          desc: 'Developed a Black Market upgrade shop and a prerequisite-based skill tree UI driven by clean C# Finite State Machines.'
        },
        {
          tag: 'STEP 03 • GAMEPLAY LOOP',
          title: '18-Room Progression & Weapon Evolution',
          desc: 'Collaborated with teammates on gameplay mechanics, UI feedback, and data-driven weapon evolution systems across an 18-room progression loop.'
        },
        {
          tag: 'STEP 04 • TEAM COLLABORATION',
          title: 'Cross-Functional Unity & Git Workflow',
          desc: 'Structured modular OOP C# scripts and prefabs cleanly to support cross-functional collaboration between developers and artists via Git/GitHub.'
        }
      ],
      highlights: [
        'Built decoupled Boss HUD interfaces driven by clean C# event listeners in Unity 6 (URP 2D).',
        'Developed a Black Market upgrade shop and prerequisite-based skill tree UI powered by C# Finite State Machines.',
        'Collaborated across teammates on gameplay mechanics, UI feedback, and data-driven weapon evolution systems.',
        'Supported an 18-room progression loop using clean Object-Oriented Programming (OOP) principles.'
      ],
      techStack: [
        'Unity 6 (URP 2D)',
        'C#',
        'OOP',
        'Finite State Machines',
        'Event-Driven UI/HUD',
        'Git / GitHub'
      ],
      githubUrl: 'https://github.com/Chanyut-Benja/lab-breakout-roguelite'
    }
  };

  const PROJECT_ORDER = ['easydorm', 'matchwork', 'subjectn'];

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
