// Ndryshimi i kategorive
const buttons = document.querySelectorAll('.category-btn');
const sections = document.querySelectorAll('.menu-section');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const target = btn.dataset.target;
    sections.forEach(sec => sec.classList.remove('active'));
    document.getElementById(target).classList.add('active');
  });
});

// Menaxhimi i porosisë
const tiles = document.querySelectorAll('.tile');
const orderList = document.getElementById('order-list');
const totalEl = document.getElementById('order-total');
const clearBtn = document.getElementById('clear-order');

let order = [];

tiles.forEach(tile => {
  tile.addEventListener('click', () => {
    const name = tile.dataset.name;
    const price = parseFloat(tile.dataset.price);
    const existing = order.find(o => o.name === name);
    if (existing) existing.qty++;
    else order.push({ name, price, qty: 1 });
    renderOrder();
  });
});

clearBtn.addEventListener('click', () => {
  order = [];
  renderOrder();
});

function renderOrder() {
  orderList.innerHTML = '';
  let total = 0;
  order.forEach((item, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${item.name} x${item.qty}</span><span>${(item.price * item.qty).toFixed(2)}€</span>`;
    li.addEventListener('click', () => {
      item.qty--;
      if (item.qty <= 0) order.splice(i, 1);
      renderOrder();
    });
    total += item.price * item.qty;
    orderList.appendChild(li);
  });
  totalEl.textContent = total.toFixed(2);
}
