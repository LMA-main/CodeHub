const menu = document.querySelector('.mobile-nav');
const menuToggle = menu.querySelector('summary');

menu.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menuToggle.focus();
  }
});

for (const link of menu.querySelectorAll('nav a')) {
  link.addEventListener('click', () => {
    menu.open = false;

    const section = document.getElementById(link.hash.slice(1));
    section.setAttribute('tabindex', '-1');
    section.focus({ preventScroll: true });
  });
}
