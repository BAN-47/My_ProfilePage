
// ---- Theme toggle (dark / light) ----
function initThemeToggle() {
  const root = document.documentElement;
  const toggleButtons = document.querySelectorAll('#theme-toggle-desktop, #theme-toggle-mobile');

  const syncIcons = (theme) => {
    document.querySelectorAll('.icon-sun').forEach(el => el.classList.toggle('hidden', theme !== 'dark'));
    document.querySelectorAll('.icon-moon').forEach(el => el.classList.toggle('hidden', theme === 'dark'));
  };

  const applyTheme = (theme) => {
    root.classList.toggle('dark', theme === 'dark');
    syncIcons(theme);
    localStorage.setItem('theme', theme);
  };

  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));

  toggleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const isDark = root.classList.contains('dark');
      applyTheme(isDark ? 'light' : 'dark');
    });
  });
}

// ---- Nav link click highlight ----
function initNavClickHighlight() {
  const navLinks = document.querySelectorAll('[data-nav-link]');

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(l => {
        l.classList.remove('bg-black/5', 'dark:bg-white/5', 'text-gray-900', 'dark:text-white');
        l.classList.add('text-gray-600', 'dark:text-gray-300');
      });
      link.classList.remove('text-gray-600', 'dark:text-gray-300');
      link.classList.add('bg-black/5', 'dark:bg-white/5', 'text-gray-900', 'dark:text-white');
    });
  });
}

function initializePage() {
  initThemeToggle();
  initNavClickHighlight();
  document.querySelectorAll('.skills-stack-track').forEach(track => {
    [...track.children].forEach(card => {
      const clone = card.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.classList.add('skills-stack-copy');
      track.appendChild(clone);
    });
  });

  initScrollReveal();
  initHeroRoleRotation();
  initContactForm();
  initAboutTabs();
  initSkillsTrainToggle();
  initProjectGallery();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializePage, { once: true });
} else {
  initializePage();
}

function initProjectGallery() {
  const projects = {
    'skedyul-web': {
      role: 'Backend & Frontend Developer', title: 'Skedyul — CTU Faculty Scheduling', date: '2025–Present', category: 'Full-Stack',
      summary: 'Faculty scheduling platform for subject plotting, faculty workload computation, schedule management, conflict detection, and data-informed schedule suggestions.',
      highlights: ['Designed relational data structures for faculty, subjects, rooms, sections, and scheduling records.', 'Implemented schedule management and automated checks for overlapping faculty, rooms, and sections.', 'Collaborated on data-mining approaches for schedule suggestions based on scheduling rules and academic data.'],
      tags: ['Laravel', 'PHP', 'Tailwind CSS', 'Supabase / PostgreSQL', 'REST APIs', 'Laravel Cloud'],
      shots: [
        { src: './images/projects/skedyulweb/LoginPage.png', caption: 'Log In page' },
        { src: './images/projects/skedyulweb/RegisterPage.png', caption: 'Register Page' },
        { src: './images/projects/skedyulweb/adminDashboard.png', caption: 'Admin Side Dashboard' },
        { src: './images/projects/skedyulweb/adminUserAccounts.png', caption: 'Admin UserAccounts' },
        { src: './images/projects/skedyulweb/PBS.png', caption: 'PBS' },
        { src: './images/projects/skedyulweb/PBT.png', caption: 'PBT' },
        { src: './images/projects/skedyulweb/DepartmentsDean.png', caption: 'Department Dean' },
        { src: './images/projects/skedyulweb/DeanViewSchedule.png', caption: 'Dean View Schedule' },
        { src: './images/projects/skedyulweb/Passkey.png', caption: 'Passkey' }

      ], demo: 'https://skedyul-production-jblkxy.laravel.cloud/', repo: 'https://github.com/BAN-47/Skedyul', apk: ''
    },
    'obeso-clinic': {
      role: 'Full-Stack Developer', title: 'Obeso Medical Clinic Management System', date: '2025–2026', category: 'Full-Stack',
      summary: 'Clinic operations system for patient records, consultations, staff activities, billing, inventory, queues, and user account administration.',
      highlights: ['Built a web application with Python Flask, PHP, Bootstrap, JavaScript, and MySQL.', 'Applied Pandas and scikit-learn Decision Tree and Random Forest models for analysis and decision support.', 'Implemented role-based access controls and secure authentication.'],
      tags: ['Python / Flask', 'PHP', 'Bootstrap 5', 'MySQL', 'Pandas', 'scikit-learn'],
      shots: [
        { src: './images/projects/obeso-clinic-1.jpg', caption: 'Clinic dashboard — replace with your screenshot' },
        { src: './images/projects/obeso-clinic-2.jpg', caption: 'Clinic workflow — replace with your screenshot' }
      ], demo: '', repo: 'https://github.com/BAN-47/Obeso-Medical-Clinic-Management-System', apk: ''
    },
    'skedyul-mobile': {
      role: 'Mobile Application Developer', title: 'Skedyul — Mobile Application', date: '2025–Present', category: 'Mobile',
      summary: 'Android companion app extending Skedyul faculty scheduling features with responsive mobile screens and Laravel API integration.',
      highlights: ['Built schedule and faculty information screens with React Native and TypeScript.', 'Coordinated navigation and mobile features with Laravel REST APIs.', 'Tested and troubleshot the app on Android devices using Expo and ADB.'],
      tags: ['React Native', 'TypeScript', 'Expo / Expo Go', 'Expo Router', 'Laravel REST APIs', 'Android SDK / ADB'],
      shots: [
        { src: './images/projects/SkedyulMobile/MySchedule.jpg', caption: 'MySchedule' },
        { src: './images/projects/SkedyulMobile/MySchedule2.jpg', caption: 'MySchedule2' },
        { src: './images/projects/SkedyulMobile/MySubjects.jpg', caption: 'MySubjects' },
        { src: './images/projects/SkedyulMobile/ProfileSettings.jpg', caption: 'ProfileSettings' },
        { src: './images/projects/SkedyulMobile/Security.jpg', caption: 'Security' },

      ], demo: '', repo: 'https://github.com/BAN-47/Skedyul-Mobile-App', apk: './downloads/skedyul-mobile.apk'
    },

    'portfolio-site': {
      role: 'Frontend Developer', title: 'Personal Portfolio Website', date: '2026', category: 'Frontend',
      summary: 'Responsive portfolio presenting development projects, skills, and education with interactive navigation and theme support.',
      highlights: ['Designed and built the profile website with responsive layouts.', 'Added a theme toggle, smooth in-page navigation, and interactive project details.', 'Configured Tailwind CSS using a Node.js and npm build workflow.'],
      tags: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Node.js'],
      shots: [
        { src: './images/projects/My_ProfilePage/Techstack.png', caption: 'Portfolio Techstack' },
        { src: './images/projects/My_ProfilePage/Projects.png', caption: 'Portfolio Projects' }
      ], demo: 'https://cd-profile-page.vercel.app/', repo: 'https://github.com/BAN-47/My_ProfilePage', apk: ''
    }
  };
  const projectModal = document.getElementById('project-modal');
  const imageModal = document.getElementById('image-modal');
  let activeProject = null;
  let activeShot = 0;

  const placeholder = (alt) => `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="600" viewBox="0 0 1000 600"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#111827"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient></defs><rect width="1000" height="600" fill="url(#g)"/><rect x="24" y="24" width="952" height="552" rx="24" fill="none" stroke="#60a5fa" stroke-opacity=".65" stroke-width="3"/><text x="500" y="275" fill="#bfdbfe" font-family="Arial,sans-serif" font-size="34" text-anchor="middle">ADD YOUR SCREENSHOT HERE</text><text x="500" y="330" fill="#93c5fd" font-family="Arial,sans-serif" font-size="20" text-anchor="middle">${alt}</text></svg>`)}`;

  document.querySelectorAll('.project-cover').forEach(img => img.addEventListener('error', () => {
    img.src = placeholder(img.dataset.imageFallback || 'Project screenshot');
  }, { once: true }));

  document.querySelectorAll('[data-project-filter]').forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.projectFilter;
    document.querySelectorAll('[data-project-filter]').forEach(b => b.classList.toggle('is-active', b === button));
    document.querySelectorAll('[data-project-id]').forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.projectCategory.toLowerCase() !== filter;
    });
  }));

  function showShot() {
    const shot = activeProject.shots[activeShot];
    const main = document.getElementById('gallery-image');
    main.src = shot.src;
    main.alt = shot.caption;
    main.onerror = () => { main.onerror = null; main.src = placeholder(shot.caption); };
    document.getElementById('gallery-caption').textContent = shot.caption;
    document.getElementById('gallery-count').textContent = `${activeShot + 1} / ${activeProject.shots.length}`;
    document.getElementById('image-modal-picture').src = main.src;
    document.getElementById('image-modal-caption').textContent = shot.caption;
    const thumbnails = document.getElementById('gallery-thumbnails');
    [...thumbnails.children].forEach((thumb, i) => thumb.classList.toggle('is-active', i === activeShot));
    const selected = thumbnails.children[activeShot];
    if (selected && thumbnails.clientWidth) {
      const offset = selected.offsetLeft - thumbnails.offsetLeft;
      if (offset < thumbnails.scrollLeft || offset + selected.offsetWidth > thumbnails.scrollLeft + thumbnails.clientWidth) {
        thumbnails.scrollTo({ left: offset, behavior: 'smooth' });
      }
    }
  }
  function stepShot(direction) {
    activeShot = (activeShot + direction + activeProject.shots.length) % activeProject.shots.length;
    showShot();
  }
  document.querySelectorAll('[data-open-project]').forEach(button => button.addEventListener('click', () => {
    activeProject = projects[button.dataset.openProject];
    activeShot = 0;
    if (!activeProject) return;
    document.getElementById('project-modal-role').textContent = activeProject.role;
    document.getElementById('project-modal-title').textContent = activeProject.title;
    document.getElementById('project-modal-summary').textContent = activeProject.summary;
    document.getElementById('project-modal-date').textContent = activeProject.date;
    const highlights = document.getElementById('project-modal-highlights');
    highlights.replaceChildren(...activeProject.highlights.map(text => { const li = document.createElement('li'); li.textContent = text; return li; }));
    const tags = document.getElementById('project-modal-tags');
    tags.replaceChildren(...activeProject.tags.map(text => { const span = document.createElement('span'); span.textContent = text; return span; }));
    const demo = document.getElementById('project-demo-link');
    demo.hidden = activeProject.category === 'Mobile';
    demo.classList.toggle('project-link-placeholder', !activeProject.demo);
    demo.textContent = activeProject.demo ? '↗ Live Demo' : '＋ Add Live Demo URL';
    demo.href = activeProject.demo || '#add-live-demo-url-in-src-javascript-js';
    demo.setAttribute('aria-disabled', String(!activeProject.demo));
    demo.onclick = activeProject.demo ? null : event => event.preventDefault();
    const apk = document.getElementById('project-apk-link');
    apk.hidden = !activeProject.apk;
    apk.href = activeProject.apk || './downloads/skedyul-mobile.apk';
    apk.setAttribute('download', 'skedyul-mobile.apk');
    document.getElementById('project-repo-link').href = activeProject.repo;
    const thumbs = document.getElementById('gallery-thumbnails');
    thumbs.replaceChildren(...activeProject.shots.map((shot, i) => {
      const img = document.createElement('img'); img.className = 'gallery-thumb'; img.src = shot.src; img.alt = `Screenshot ${i + 1}: ${shot.caption}`;
      img.onerror = () => { img.onerror = null; img.src = placeholder(`Screenshot ${i + 1}`); };
      img.addEventListener('click', () => { activeShot = i; showShot(); }); return img;
    }));
    showShot();
    projectModal.showModal();
  }));
  document.getElementById('gallery-prev').addEventListener('click', () => stepShot(-1));
  document.getElementById('gallery-next').addEventListener('click', () => stepShot(1));
  document.getElementById('gallery-image').addEventListener('click', () => imageModal.showModal());
  document.getElementById('image-prev').addEventListener('click', () => stepShot(-1));
  document.getElementById('image-next').addEventListener('click', () => stepShot(1));
  document.querySelectorAll('[data-close-modal]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
  [projectModal, imageModal].forEach(dialog => dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); }));
}

function initSkillsTrainToggle() {
  const button = document.getElementById('toggle-skills-train');
  const train = document.getElementById('skills-stack-train');
  const label = document.getElementById('skills-train-toggle-label');
  const icon = document.getElementById('skills-train-toggle-icon');
  if (!button || !train) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const setPaused = (paused) => {
    train.classList.toggle('is-paused', paused);
    train.classList.toggle('motion-enabled', !paused);
    button.setAttribute('aria-pressed', String(paused));
    label.textContent = paused ? 'Resume Train' : 'Pause Train';
    icon.innerHTML = paused
      ? '<circle cx="10" cy="10" r="7"/><path d="m8.5 6.8 4.2 3.2-4.2 3.2z" fill="currentColor" stroke="none"/>'
      : '<circle cx="10" cy="10" r="7"/><path d="M8 7v6m4-6v6" stroke-linecap="round"/>';
  };
  setPaused(reducedMotion.matches);
  button.addEventListener('click', () => setPaused(!train.classList.contains('is-paused')));
  reducedMotion.addEventListener('change', event => setPaused(event.matches));
}

function initAboutTabs() {
  const chapters = [
    {
      title: 'From Fixing PCs to Writing Software',
      copy: "I've always been curious about how computers work. During high school in Computer Systems Servicing, I enjoyed fixing hardware, setting up networks, and helping others troubleshoot technical problems—which sparked my leap into software engineering.",
      label: 'Hardware Roots',
      icon: '<path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 10h4v4h-4z"/>'
    },
    {
      title: 'Expanding into Full-Stack & Mobile Development',
      copy: 'As a BSIS student at Cebu Technological University, I have expanded from system maintenance into web development, database management, REST APIs, and mobile apps using Laravel, Python (Flask), React Native, and modern frontend tools.',
      label: 'College & Code',
      icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m8 10-2 2 2 2m4 0h4"/>'
    },
    {
      title: 'Building Useful, Reliable Applications',
      copy: "I enjoy collaborating on practical software, researching technical solutions, and learning new tools. I'm eager to gain real-world experience, contribute to a team, and build applications people can rely on.",
      label: 'What Drives Me',
      icon: '<path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/>'
    }
  ];
  const tabs = document.querySelectorAll('[data-about-tab]');
  const title = document.getElementById('about-story-title');
  const copy = document.getElementById('about-story-copy');
  const chapter = document.getElementById('about-story-chapter');
  const icon = document.getElementById('about-story-icon');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    const index = Number(tab.dataset.aboutTab);
    const item = chapters[index];
    if (!item) return;
    tabs.forEach((button, buttonIndex) => {
      const active = buttonIndex === index;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
    });
    title.textContent = item.title;
    copy.textContent = item.copy;
    chapter.textContent = `Chapter ${index + 1} of 3 · ${item.label}`;
    icon.innerHTML = item.icon;
    document.getElementById('about-panel').setAttribute('aria-labelledby', tab.id);
  }));
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const sender = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${sender}`);
    window.location.href = `mailto:christopherdignos90@gmail.com?subject=${subject}&body=${body}`;
  });
}

function initHeroRoleRotation() {
  const role = document.getElementById('hero-role');
  if (!role || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const roles = [
    'Full-Stack Web Applications',
    'Android Companion Apps',
    'Hardware & Software Troubleshooting',
    'PC Maintenance & Network Setup',
    'IT Support & System Maintenance',
    'Clean, Fast Interfaces'
  ];
  let index = 0;
  window.setInterval(() => {
    index = (index + 1) % roles.length;
    role.classList.add('hero-role-changing');
    window.setTimeout(() => {
      role.textContent = roles[index];
      role.classList.remove('hero-role-changing');
    }, 180);
  }, 2400);
}

function initScrollReveal() {
  const targets = document.querySelectorAll(
    'main > section:not(#home), main > section:not(#home) h2, main > section:not(#home) .rounded-2xl, main > section:not(#home) .rounded-xl'
  );
  targets.forEach((el, index) => {
    el.classList.add('scroll-reveal', `scroll-reveal-delay-${index % 4}`);
  });

  if (!('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
}
