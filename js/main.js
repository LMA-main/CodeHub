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

const services = document.querySelector('.service-list');
let drag = null;

services.addEventListener('pointerdown', (event) => {
  if (event.pointerType !== 'mouse' || event.button !== 0) return;

  event.preventDefault();
  drag = { id: event.pointerId, startX: event.clientX, startScroll: services.scrollLeft };
  services.setPointerCapture(event.pointerId);
  services.classList.add('is-dragging');
});

services.addEventListener('pointermove', (event) => {
  if (drag?.id !== event.pointerId) return;

  services.scrollLeft = drag.startScroll + drag.startX - event.clientX;
});

services.addEventListener('lostpointercapture', (event) => {
  if (drag?.id !== event.pointerId) return;

  drag = null;
  services.classList.remove('is-dragging');
});
