const body = document.body;
const themeButton = document.querySelector('#theme-toggle');
const themeIcon = themeButton?.querySelector('i');
const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#nav-links');

function applyTheme(theme) {
  body.classList.toggle('light', theme === 'light');
  if (themeIcon) {
    themeIcon.classList.toggle('fa-sun', theme === 'light');
    themeIcon.classList.toggle('fa-moon', theme !== 'light');
  }
  themeButton?.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
}

const savedTheme = localStorage.getItem('portfolio-theme');
const preferredTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
applyTheme(savedTheme || preferredTheme);
themeButton?.addEventListener('click', () => {
  const next = body.classList.contains('light') ? 'dark' : 'light';
  localStorage.setItem('portfolio-theme', next);
  applyTheme(next);
});

menuButton?.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuButton.querySelector('i').className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
});
menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menu.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  if (menuButton) menuButton.querySelector('i').className = 'fa-solid fa-bars';
}));

document.querySelector('#year').textContent = new Date().getFullYear();
