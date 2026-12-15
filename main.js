// Core Fit Women — interactive demo functionality
document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) menuButton.addEventListener('click', () => nav.classList.toggle('open'));

  // Weekly schedule
  const scheduleRoot = document.getElementById('schedule-list');
  if (scheduleRoot) {
    const schedule = {
      Monday:[['07:30','Pilates Flow','Pilates · Studio 2','Maria'],['09:00','Strength Foundations','Strength · Main Studio','Anna'],['18:00','Yoga Reset','Yoga · Studio 1','Olivia'],['19:15','Full Body Circuit','Group training · Main Studio','Anna']],
      Tuesday:[['08:00','Morning Stretch','Mobility · Studio 1','Olivia'],['10:00','Lower Body Strength','Strength · Main Studio','Anna'],['18:30','Pilates Core','Pilates · Studio 2','Maria']],
      Wednesday:[['07:30','Yoga Flow','Yoga · Studio 1','Olivia'],['09:00','Functional Training','Group training · Main Studio','Anna'],['18:00','Pilates Balance','Pilates · Studio 2','Maria'],['19:15','Stretch & Restore','Mobility · Studio 1','Olivia']],
      Thursday:[['08:00','Strength Foundations','Strength · Main Studio','Anna'],['10:00','Pilates Flow','Pilates · Studio 2','Maria'],['18:30','Power Circuit','Group training · Main Studio','Anna']],
      Friday:[['07:30','Morning Yoga','Yoga · Studio 1','Olivia'],['09:00','Full Body Strength','Strength · Main Studio','Anna'],['18:00','Pilates Core','Pilates · Studio 2','Maria']],
      Saturday:[['09:00','Weekend Flow','Yoga · Studio 1','Olivia'],['10:30','Sculpt & Strength','Group training · Main Studio','Anna'],['12:00','Deep Stretch','Mobility · Studio 2','Maria']],
      Sunday:[['10:00','Slow Sunday Yoga','Yoga · Studio 1','Olivia'],['11:30','Pilates Essentials','Pilates · Studio 2','Maria']]
    };
    const renderDay = day => {
      scheduleRoot.innerHTML = schedule[day].map(item => `<div class="schedule-row"><div class="schedule-time">${item[0]}</div><div><div class="schedule-name">${item[1]}</div><div class="schedule-meta">${item[2]} · Coach ${item[3]}</div></div><button class="schedule-book" data-class="${item[1]}" data-day="${day}" data-time="${item[0]}">Book class ↗</button></div>`).join('');
      scheduleRoot.querySelectorAll('.schedule-book').forEach(button => button.addEventListener('click', () => {
        const params = new URLSearchParams({interest: `${button.dataset.class} — ${button.dataset.day} at ${button.dataset.time}`});
        window.location.href = `contact.html?${params.toString()}#booking`;
      }));
    };
    document.querySelectorAll('.day-tab').forEach(tab => tab.addEventListener('click', () => {
      document.querySelectorAll('.day-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active'); renderDay(tab.dataset.day);
    }));
    renderDay('Monday');
  }

  // Shop cart uses browser localStorage; no real payments are processed.
  const cartKey = 'coreFitWomenCart';
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(cartKey) || '[]'); } catch(e) { cart = []; }
  const saveCart = () => localStorage.setItem(cartKey, JSON.stringify(cart));
  const renderCart = () => {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const countNode = document.getElementById('cart-count');
    if (countNode) countNode.textContent = count;
    const itemsNode = document.getElementById('cart-items');
    const totalNode = document.getElementById('cart-total');
    const checkout = document.getElementById('checkout-btn');
    if (itemsNode) {
      if (!cart.length) itemsNode.innerHTML = '<p class="empty-cart">Your bag is currently empty.</p>';
      else itemsNode.innerHTML = cart.map((item, index) => `<div class="cart-item"><span>${item.name} × ${item.qty}</span><span>₴${(item.price*item.qty).toLocaleString('en-US')} <button data-remove="${index}">Remove</button></span></div>`).join('');
      itemsNode.querySelectorAll('[data-remove]').forEach(button => button.addEventListener('click', () => { cart.splice(Number(button.dataset.remove),1); saveCart(); renderCart(); }));
    }
    const total = cart.reduce((sum,item) => sum + item.price*item.qty,0);
    if (totalNode) totalNode.textContent = `₴${total.toLocaleString('en-US')}`;
    if (checkout) checkout.disabled = !cart.length;
  };
  document.querySelectorAll('.add-to-cart').forEach(button => button.addEventListener('click', () => {
    const found = cart.find(item => item.name === button.dataset.name);
    if (found) found.qty += 1; else cart.push({name:button.dataset.name,price:Number(button.dataset.price),qty:1});
    saveCart(); renderCart(); button.textContent = 'Added ✓'; setTimeout(() => button.textContent = 'Add to bag +', 1200);
  }));
  renderCart();
  const checkout = document.getElementById('checkout-btn');
  if (checkout) checkout.addEventListener('click', () => {
    alert('Thank you! This is a demo checkout. No payment has been taken. Please contact hello@corefitwomen.com to place a real order.');
  });

  // Booking/contact form demo and preselected membership/class
  const form = document.getElementById('booking');
  if (form) {
    const params = new URLSearchParams(window.location.search);
    const interest = document.getElementById('interest');
    if (interest && params.get('plan')) interest.value = `${params.get('plan')} membership`;
    if (interest && params.get('interest')) {
      const value = params.get('interest');
      const option = Array.from(interest.options).find(o => o.value === value);
      if (option) interest.value = value;
      else {
        const custom = document.createElement('option'); custom.value = value; custom.textContent = value; custom.selected = true; interest.add(custom);
      }
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      const name = form.elements.name.value.trim();
      document.getElementById('form-success').textContent = `Thank you${name ? ', ' + name : ''}! Your request has been prepared. In this demo, it has not been sent to the studio. Please email hello@corefitwomen.com to confirm your booking.`;
      form.reset();
    });
  }
});
