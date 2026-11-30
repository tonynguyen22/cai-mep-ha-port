const navigation = document.querySelector('#dieu-huong');
const menuButton = document.querySelector('.menu-toggle');
const mobile = window.matchMedia('(max-width: 640px)');

function setMenu(open) {
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.hidden = false;
document.documentElement.classList.add('js-menu');

menuButton.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
mobile.addEventListener('change', () => setMenu(false));
document.addEventListener('click', (event) => {
  if (!event.target.closest('header') || event.target.closest('nav a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});
