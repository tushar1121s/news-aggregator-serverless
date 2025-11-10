const themes = ['light', 'dark'];

// Apply theme and save
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('ns_theme', theme);
  updateToggleIcon(theme);
}

// Update toggle button icon visibility
function updateToggleIcon(theme) {
  const btn = document.getElementById('themeToggleBtn');
  if (!btn) return;
  btn.querySelector('.icon-sun').style.display = theme === 'light' ? 'block' : 'none';
  btn.querySelector('.icon-moon').style.display = theme === 'dark' ? 'block' : 'none';
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  let savedTheme = localStorage.getItem('ns_theme') || 'light';
  if(!themes.includes(savedTheme)) savedTheme = 'light';
  applyTheme(savedTheme);

  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    const currentIndex = themes.indexOf(localStorage.getItem('ns_theme') || 'light');
    const nextIndex = (currentIndex + 1) % themes.length;
    applyTheme(themes[nextIndex]);
  });

  document.getElementById('goToNewsBtn').addEventListener('click', () => {
    window.location.href = 'news.html';
  });
});
