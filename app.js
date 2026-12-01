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
 if (price > 0 && oldPrice > price) { el('discount').hidden = false; el('discount').textContent = 'Скидка ' + Math.round((1-price/oldPrice)*100) + '%'; }
 if (c.phone) { for (const id of ['call','order-call']) { el(id).href = 'tel:' + c.phone.replace(/[^+0-9]/g, ''); el(id).hidden = false; } }
 el('delivery').textContent = c.delivery || ''; el('seller').textContent = c.seller || '';
 if (Array.isArray(c.reviews) && c.reviews.length) { el('review-list').textContent = ''; c.reviews.forEach(review => { const quote = document.createElement('blockquote'); quote.textContent = review; el('review-list').appendChild(quote); }); }
 if (c.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email.trim())) { form.action = 'https://formsubmit.co/' + encodeURIComponent(c.email.trim()); submit.disabled = false; note.textContent = 'Нажимая кнопку, вы отправляете имя и телефон продавцу через сервис FormSubmit.'; }
 else { note.textContent = 'Приём заявок временно не настроен. Свяжитесь с продавцом по телефону, если он указан ниже.'; }
}).catch(() => { note.textContent = 'Не удалось загрузить настройки. Попробуйте обновить страницу.'; });
