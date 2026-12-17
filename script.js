const menuToggle = document.getElementById('mobile-menu');
const navList = document.getElementById('primary-nav');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle?.querySelector('i');
const themeLabel = themeToggle?.querySelector('span');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const currentYear = document.getElementById('current-year');

function setMenuOpen(open) {
    if (!menuToggle || !navList) return;
    navList.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
}

menuToggle?.addEventListener('click', () => {
    setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});

navList?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenuOpen(false)));
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setMenuOpen(false);
});
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) setMenuOpen(false);
});

function applyTheme(theme, save = false) {
    const dark = theme === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    themeToggle?.setAttribute('aria-pressed', String(dark));
    themeToggle?.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    if (themeIcon) themeIcon.className = `fa-solid ${dark ? 'fa-sun' : 'fa-moon'}`;
    if (themeLabel) themeLabel.textContent = dark ? 'Light theme' : 'Dark theme';
    themeColorMeta?.setAttribute('content', dark ? '#0c1727' : '#f4f7fb');
    if (save) {
        try { localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light'); } catch { /* Keep theme usable when storage is blocked. */ }
    }
}

let initialTheme = 'light';
try { initialTheme = localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light'; } catch { /* Fall back to the light theme. */ }
applyTheme(initialTheme);

themeToggle?.addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
});

if (currentYear) currentYear.textContent = String(new Date().getFullYear());

