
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