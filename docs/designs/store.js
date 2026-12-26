'use strict';
const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const products = all('article');
const search = one('#search');
let category = 'Усі';

function filter(value) {
  category = value;
  for (const b of all('[data-filter]')) b.setAttribute('aria-pressed', b.dataset.filter === value);
  const query = search?.value.trim().toLocaleLowerCase('uk') || '';
  for (const card of products) {
    card.hidden = (category !== 'Усі' && category !== card.dataset.type)
      || !card.textContent.toLocaleLowerCase('uk').includes(query);
  }
  one('#empty').hidden = products.some(card => !card.hidden);
}
all('[data-filter]').forEach(b => b.onclick = () => filter(b.dataset.filter));
all('[data-category]').forEach(a => a.onclick = () => {
  search.value = '';
  filter(a.dataset.category);
});
search?.addEventListener('input', () => filter(category));
one('#reset').onclick = () => {
  if (search) search.value = '';
  filter('Усі');
};

const slides = all('.slide');
let position = 0;
all('[data-step]').forEach(b => b.onclick = () => {
  position = (position + Number(b.dataset.step) + slides.length) % slides.length;
  slides.forEach((slide,i) => slide.hidden = i !== position);
});

const modal = one('dialog');
const day = one('#day'), guests = one('#guests'), notes = one('#notes');
let nameOfCake, previous;
function showReview(review) {
  one('#edit').hidden = review;
  one('#final').hidden = !review;
  one('#title').textContent = review ? 'Ваша чернетка' : nameOfCake;
  modal.scrollTop = 0;
  if (modal.open) one(review ? '#change' : '#day').focus({preventScroll:true});
}
function openCake(key, eventName) {
  const card = products.find(p => p.dataset.key === key);
  nameOfCake = card?.querySelector('h3').textContent || 'Свій торт';
  one('#detail').hidden = !card;
  if (card) {
    one('#detail img').src = card.querySelector('img').src;
    one('#detail p').textContent = card.querySelector('p').textContent;
  }
  if (previous !== key) notes.value = '';
  if (eventName) notes.value = eventName + ' — ';
  previous = key;
  const now = new Date();
  day.min = new Date(now - now.getTimezoneOffset()*60000).toISOString().slice(0,10);
  showReview(false);
  modal.showModal();
}
all('[data-order]').forEach(b => b.onclick = () => openCake(b.dataset.order));
all('[data-event]').forEach(b => b.onclick = () => openCake('custom', b.dataset.event));
one('#review').onclick = () => {
  if (!day.reportValidity() || !guests.reportValidity()) return;
  one('#summary').textContent = [nameOfCake,day.value.split('-').reverse().join('.'),
    'Гостей — ' + guests.value, notes.value.trim()].join('\n');
  showReview(true);
};
one('#change').onclick = () => showReview(false);
one('#close').onclick = one('#done').onclick = () => modal.close();
