const productDatabase = {
  "1": { title: "Warehouse KPI Dashboard", format: "Google Sheets + Excel", price: 49, img: "assets/prod1.jpg", desc: "Throughput, accuracy, on-time shipping and labor cost per unit on one screen your regional manager will respect. Plug in your numbers — the dashboard calculates the rest. Built by a 20-year warehouse supervisor." },
  "2": { title: "Construction Project Management", format: "Excel", price: 29, img: "assets/prod2.jpg", desc: "Estimating, Gantt scheduling and draw requests in one Excel file built for small builders and GCs who run real jobs — not a software trial in disguise." },
  "3": { title: "Small Business Bookkeeping", format: "Google Sheets", price: 49, img: "assets/prod3.jpg", desc: "Income, expenses and a clean P&L without the shoebox. Built for small business owners who'd rather not pay monthly for accounting software." },
  "4": { title: "How to Master KPIs", format: "eBook (PDF)", price: 29, img: "assets/prod4.jpg", desc: "The operator's guide to the metrics that actually matter, from someone who's tracked them on a real floor. Pairs perfectly with the Warehouse KPI Dashboard." },
  "5": { title: "Service Business Operations", format: "Google Sheets", price: 19, img: "assets/prod5.jpg", desc: "Clients, jobs, invoices and profit tracked in one sheet — the operations backbone for any service business." },
  "6": { title: "Freelance Finance Tracker OS", format: "Notion", price: 19, img: "assets/prod6.jpg", desc: "Income, expenses and quarterly tax set-aside in one Notion hub built for freelancers who run lean. Duplicates into your workspace in one click." },
  "7": { title: "Quarterly Tax Estimator", format: "Google Sheets", price: 17, img: "assets/prod7.jpg", desc: "Estimate and set aside quarterly taxes so April never blindsides you again. Enter your numbers; it does the math." },
  "8": { title: "Operator Prompt Stack", format: "Notion", price: 27, img: "assets/prod8.jpg", desc: "50 tested ChatGPT prompts for operators — reporting, SOPs, hiring and the busywork you'd rather automate." }
};

let currentCart = [];

function imgFor(key) {
  return (productDatabase[key] && productDatabase[key].img) || "assets/prod1.jpg";
}

function toggleCart() {
  document.getElementById('cartDrawer').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
}
document.getElementById('cartTrigger').addEventListener('click', toggleCart);
document.getElementById('cartTrigger').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleCart(); } });

function addToCart(id, title, price, imgKey) {
  const img = imgFor(imgKey);
  const i = currentCart.findIndex(x => x.id === id);
  if (i > -1) currentCart[i].qty += 1; else currentCart.push({ id, title, price, img, qty: 1 });
  renderCart();
  if (!document.getElementById('cartDrawer').classList.contains('open')) toggleCart();
}
function removeCartItem(id) { currentCart = currentCart.filter(x => x.id !== id); renderCart(); }

function renderCart() {
  const c = document.getElementById('cartItems');
  let total = 0, count = 0;
  c.innerHTML = "";
  if (currentCart.length === 0) {
    c.innerHTML = `<p class="empty-cart-text">Your toolkit is currently empty.</p>`;
  } else {
    currentCart.forEach(item => {
      total += item.price * item.qty; count += item.qty;
      const row = document.createElement('div');
      row.className = "cart-item";
      row.innerHTML = `<img class="cart-item-thumb" src="${item.img}" alt="">
        <div class="cart-item-details"><h5>${item.title} (x${item.qty})</h5><span>$${item.price * item.qty}</span></div>
        <button class="cart-item-remove" onclick="removeCartItem(${item.id})">Remove</button>`;
      c.appendChild(row);
    });
  }
  document.getElementById('cartCount').innerText = count;
  document.getElementById('cartSubtotal').innerText = `$${total.toFixed(2)}`;
}

function filterCatalog(el) {
  document.querySelectorAll('.coll').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  const f = el.getAttribute('data-filter');
  document.querySelectorAll('#productGrid .card').forEach(card => {
    const cf = card.getAttribute('data-format');
    card.classList.toggle('hidden', !(f === 'all' || cf === f));
  });
}

function openProductModal(id) {
  const d = productDatabase[id];
  if (!d) return;
  document.getElementById('modalImg').src = d.img;
  document.getElementById('modalImg').alt = d.title + ' preview';
  document.getElementById('modalFormat').innerText = d.format;
  document.getElementById('modalTitle').innerText = d.title;
  document.getElementById('modalDescription').innerText = d.desc;
  const b = document.getElementById('modalActionBtn');
  b.innerText = `Add for $${d.price}`;
  b.onclick = function () { addToCart(parseInt(id), d.title, d.price, id); closeProductModal(); };
  document.getElementById('productModal').classList.add('open');
}
function closeProductModal() { document.getElementById('productModal').classList.remove('open'); }
function closeProductModalOutside(e) { if (e.target === document.getElementById('productModal')) closeProductModal(); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeProductModal(); });

function toggleMobileNav() { document.getElementById('mobileNav').classList.toggle('open'); }
const burger = document.getElementById('burgerMenu');
burger.addEventListener('click', toggleMobileNav);
burger.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleMobileNav(); } });

document.querySelectorAll('.qa button').forEach(b => b.addEventListener('click', () => {
  const qa = b.parentElement, ans = qa.querySelector('.ans'), open = qa.classList.contains('open');
  document.querySelectorAll('.qa').forEach(x => { x.classList.remove('open'); x.querySelector('.ans').style.maxHeight = null; });
  if (!open) { qa.classList.add('open'); ans.style.maxHeight = ans.scrollHeight + 'px'; }
}));
document.querySelectorAll('.qa.open .ans').forEach(a => a.style.maxHeight = a.scrollHeight + 'px');

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));

const hdr = document.querySelector('header');
window.addEventListener('scroll', () => { hdr.classList.toggle('scrolled', window.scrollY > 10); }, { passive: true });

renderCart();
