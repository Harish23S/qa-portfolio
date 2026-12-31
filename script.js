const menuButton = document.querySelector('.menu-toggle');
const menu = document.getElementById('site-menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuButton.focus(); } });
window.matchMedia('(min-width: 701px)').addEventListener('change', e => { if(e.matches) setMenu(false); });
document.getElementById('year').textContent = new Date().getFullYear();
