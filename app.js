const form = document.getElementById('form');
const note = document.getElementById('form-note');
const submit = form.querySelector('button');
submit.disabled = true;
fetch('config.json?' + Date.now()).then(response => { if (!response.ok) throw new Error('config'); return response.json(); }).then(c => {
 const el = id => document.getElementById(id);
 if (c.price) { el('price').textContent = c.price + ' BYN'; document.querySelector('[data-price=current]').textContent = c.price + ' BYN'; }
 if (c.oldPrice) { el('old').textContent = c.oldPrice + ' BYN'; document.querySelector('[data-price=old]').textContent = c.oldPrice + ' BYN'; }
 const price = Number(String(c.price || '').replace(',', '.'));
 const oldPrice = Number(String(c.oldPrice || '').replace(',', '.'));
 if (price > 0 && oldPrice > price) { el('discount').hidden = false; el('discount').textContent = 'Скидка ' + Math.round((1-price/oldPrice)*100) + '%'; el('offer-discount').textContent = el('discount').textContent; }
 if (c.phone) { for (const id of ['call','order-call']) { el(id).href = 'tel:' + c.phone.replace(/[^+0-9]/g, ''); el(id).hidden = false; } }
 el('delivery').textContent = c.delivery || ''; el('seller').textContent = c.seller || '';
 if (Array.isArray(c.reviews) && c.reviews.length) { el('review-list').textContent = ''; c.reviews.forEach(review => { const quote = document.createElement('blockquote'); quote.textContent = review; el('review-list').appendChild(quote); }); }
 if (c.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email.trim())) { form.action = 'https://formsubmit.co/' + encodeURIComponent(c.email.trim()); submit.disabled = false; note.textContent = 'Нажимая кнопку, вы отправляете имя и телефон продавцу через сервис FormSubmit.'; }
 else { note.textContent = 'Приём заявок временно не настроен. Свяжитесь с продавцом по телефону, если он указан ниже.'; }
}).catch(() => { note.textContent = 'Не удалось загрузить настройки. Попробуйте обновить страницу.'; });

// The countdown refers to New Year in Minsk, independently of the visitor's time zone.
const offer = document.getElementById('new-year-offer');
const countdown = document.getElementById('offer-countdown');
const newYear = Date.parse('2027-01-01T00:00:00+03:00');
let closed = false;
function updateCountdown() {
  const seconds = Math.max(0, Math.floor((newYear - Date.now()) / 1000));
  if (!seconds) { offer.hidden = true; return; }
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor(seconds % 86400 / 3600);
  const minutes = Math.floor(seconds % 3600 / 60);
  const remaining = seconds % 60;
  countdown.textContent = days + ' дн. ' + String(hours).padStart(2, '0') + ':' + String(minutes).padStart(2, '0') + ':' + String(remaining).padStart(2, '0');
}
offer.querySelector('.offer-close').addEventListener('click', () => { closed = true; offer.hidden = true; });
offer.querySelector('.offer-link').addEventListener('click', () => { closed = true; offer.hidden = true; });
updateCountdown();
setInterval(updateCountdown, 1000);
setTimeout(() => { if (!closed && Date.now() < newYear) offer.hidden = false; }, 4000);
