
    document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

function initNavClickHighlight() {
  const navLinks = document.querySelectorAll('[data-nav-link]');

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(l => {
        l.classList.remove('bg-gray-950/50', 'text-white');
        l.classList.add('text-gray-300');
      });
      link.classList.remove('text-gray-300');
      link.classList.add('bg-gray-950/50', 'text-white');
    });
  });
}

document.addEventListener('DOMContentLoaded', initNavClickHighlight);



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

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavClickHighlight();
});