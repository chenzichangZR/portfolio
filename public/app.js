'use strict';
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  let count = 0;
  document.querySelectorAll('[data-category]').forEach(card => {
    const visible = category === 'all' || card.dataset.category === category;
    card.hidden = !visible;
    if (visible) count++;
  });
  filters.forEach(item => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  document.getElementById('filter-status').textContent = `${count} ${count === 1 ? 'project' : 'projects'} shown`;
}));
const lightbox = document.querySelector('.lightbox');
let previousFocus;
document.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click', () => {
  previousFocus = button;
  lightbox.querySelector('img').src = button.dataset.zoom;
  lightbox.querySelector('img').alt = button.querySelector('img').alt;
  lightbox.querySelector('p').textContent = button.dataset.caption;
  lightbox.querySelector('.full-image-link').href = button.dataset.zoom;
  lightbox.showModal();
  document.body.style.overflow = 'hidden';
}));
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) {
    const rect = lightbox.getBoundingClientRect();
    if(event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) lightbox.close();
  }
});
lightbox.addEventListener('close', () => {
  document.body.style.overflow = '';
  if(previousFocus) previousFocus.focus();
});
