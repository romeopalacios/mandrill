const menu = document.querySelector('#menu');
const nav = document.querySelector('nav');
matchMedia('(max-width: 1100px)').addEventListener('change', () => setMenu(false));
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close ×' : 'Menu ☰';
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

const sections = [...document.querySelectorAll('section')];
function highlight() {
  const current = sections.filter(section => section.getBoundingClientRect().top <= innerHeight * .35).pop();
  for (const link of nav.links || nav.querySelectorAll('a')) {
    if (current && link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll', highlight, { passive: true });
highlight();

const bookingForm = document.querySelector('#booking-form');
const bookingStatus = document.querySelector('#booking-status');

bookingForm.addEventListener('submit', event => {
  event.preventDefault();

  const fields = new FormData(bookingForm);
  const body = [
    'Hello, I would like to inquire about booking Mandrill.',
    '',
    'Name: ' + fields.get('name'),
    'Email: ' + fields.get('email'),
    'Proposed date: ' + (fields.get('date') || 'To be determined'),
    'Event location: ' + fields.get('location'),
    '',
    'Event details:',
    fields.get('details'),
  ].join('\r\n');

  bookingStatus.textContent = 'Review and send the draft in your email app. If it does not open, email agents@bookingentertainment.com.';
  window.location.href = 'mailto:agents@bookingentertainment.com?subject=Mandrill%20booking%20inquiry&body=' + encodeURIComponent(body);
});

bookingForm.hidden = false;
