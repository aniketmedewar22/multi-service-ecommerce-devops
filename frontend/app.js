const PRODUCT_API = 'http://localhost:5001';
const BOOKING_API = 'http://localhost:5002';
const ORDER_API = 'http://localhost:5003';

let allProducts = [];
let wishlist = JSON.parse(localStorage.getItem('nexamart_wish') || '[]');
let pendingCheckout = null;

document.getElementById('btn-store').onclick = () => showTab('store');
document.getElementById('btn-wishlist').onclick = () => showTab('wishlist');
document.getElementById('btn-orders').onclick = () => showTab('orders');
document.getElementById('search-input').onkeyup = applyFilters;
document.getElementById('category-filter').onchange = applyFilters;
document.getElementById('brand-filter').onchange = applyFilters;
document.getElementById('delivery-filter').onchange = applyFilters;
document.getElementById('sort-filter').onchange = applyFilters;
document.getElementById('btn-cancel-modal').onclick = closeModal;
document.getElementById('btn-confirm-modal').onclick = confirmCheckout;

function showTab(tab) {
    ['store', 'wishlist', 'orders'].forEach(t => {
        document.getElementById('tab-' + t).classList.toggle('hidden', t !== tab);
        document.getElementById('btn-' + t).classList.toggle('active', t === tab);
    });
    if (tab === 'wishlist') renderWishlist();
    if (tab === 'orders') loadOrders();
}

function showToast(msg) {
    const t = document.getElementById('toast');
    t.innerText = msg;
    t.className = 'show';
    setTimeout(() => { t.className = ''; }, 3000);
}

async function checkHealth(url, id) {
    try {
        const res = await fetch(url + '/health');
        if (res.ok) document.getElementById(id).classList.add('online');
    } catch (e) {}
}

async function loadProducts() {
    try {
        const res = await fetch(PRODUCT_API + '/api/products');
        allProducts = await res.json();
        const brands = [...new Set(allProducts.map(p => p.brand))].sort();
        const bSelect = document.getElementById('brand-filter');
        bSelect.innerHTML = '<option value="All">All Brands (' + brands.length + ')</option>';
        brands.forEach(b => {
            const opt = document.createElement('option');
            opt.value = b;
            opt.innerText = b;
            bSelect.appendChild(opt);
        });
        updateWishCount();
        applyFilters();
    } catch (e) {
        document.getElementById('products-list').innerText = 'Product Service Offline';
    }
}

function toggleWish(id) {
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(w => w !== id);
        showToast('Removed from Wishlist');
    } else {
        wishlist.push(id);
        showToast('Added to Wishlist!');
    }
    localStorage.setItem('nexamart_wish', JSON.stringify(wishlist));
    updateWishCount();
    applyFilters();
    renderWishlist();
}

function updateWishCount() {
    document.getElementById('wish-count').innerText = wishlist.length;
}
function createProductCard(p) {
    const isLiked = wishlist.includes(p.id);
    const div = document.createElement('div');
    div.className = 'card';

    const wBtn = document.createElement('button');
    wBtn.className = 'wish-btn' + (isLiked ? ' liked' : '');
    wBtn.innerText = isLiked ? '♥' : '♡';
    wBtn.onclick = () => toggleWish(p.id);
    div.appendChild(wBtn);

    const img = document.createElement('img');
    img.className = 'card-img';
    img.src = p.image;
    img.alt = p.name;
    div.appendChild(img);

    const body = document.createElement('div');
    body.className = 'card-body';

    const bTag = document.createElement('div');
    bTag.className = 'brand-tag';
    bTag.innerText = p.brand + ' • ' + p.category;
    body.appendChild(bTag);

    const title = document.createElement('h3');
    title.innerText = p.name;
    body.appendChild(title);

    const deliv = document.createElement('div');
    deliv.className = 'delivery-est';
    deliv.innerText = 'Est. Delivery: ' + p.delivery;
    body.appendChild(deliv);

    const bottom = document.createElement('div');
    bottom.className = 'bottom';

    const price = document.createElement('span');
    price.className = 'price';
    price.innerText = 'Rs. ' + p.price.toLocaleString();
    bottom.appendChild(price);

    const buyBtn = document.createElement('button');
    buyBtn.className = 'btn';
    buyBtn.innerText = 'Buy Now';
    buyBtn.onclick = () => openCheckout('product', p.brand + ' ' + p.name, p.price, p.delivery);
    bottom.appendChild(buyBtn);

    body.appendChild(bottom);
    div.appendChild(body);
    return div;
}

function applyFilters() {
    const q = document.getElementById('search-input').value.toLowerCase();
    const cat = document.getElementById('category-filter').value;
    const brand = document.getElementById('brand-filter').value;
    const deliv = document.getElementById('delivery-filter').value;
    const sort = document.getElementById('sort-filter').value;

    let list = allProducts.filter(p => {
        const matchQ = p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
        const matchCat = cat === 'All' || p.category === cat;
        const matchBrand = brand === 'All' || p.brand === brand;
        const matchDeliv = deliv === 'All' || p.delivery.includes(deliv);
        return matchQ && matchCat && matchBrand && matchDeliv;
    });

    if (sort === 'low-high') list.sort((a, b) => a.price - b.price);
    if (sort === 'high-low') list.sort((a, b) => b.price - a.price);

    document.getElementById('prod-count').innerText = list.length;
    const container = document.getElementById('products-list');
    container.innerHTML = '';
    list.forEach(p => container.appendChild(createProductCard(p)));
}

function renderWishlist() {
    const container = document.getElementById('wishlist-grid');
    const saved = allProducts.filter(p => wishlist.includes(p.id));
    if (saved.length === 0) {
        container.innerHTML = '<p style="color:#94a3b8;">Your wishlist is empty.</p>';
        return;
    }
    container.innerHTML = '';
    saved.forEach(p => container.appendChild(createProductCard(p)));
}
async function loadServices() {
    try {
        const res = await fetch(BOOKING_API + '/api/services');
        const data = await res.json();
        const container = document.getElementById('services-list');
        container.innerHTML = '';
        data.forEach(s => {
            const div = document.createElement('div');
            div.className = 'card';
            const body = document.createElement('div');
            body.className = 'card-body';

            const tag = document.createElement('div');
            tag.className = 'brand-tag';
            tag.innerText = s.provider;
            body.appendChild(tag);

            const title = document.createElement('h3');
            title.innerText = s.name;
            body.appendChild(title);

            const eta = document.createElement('div');
            eta.className = 'delivery-est';
            eta.innerText = 'ETA: ' + s.eta;
            body.appendChild(eta);

            const bottom = document.createElement('div');
            bottom.className = 'bottom';

            const price = document.createElement('span');
            price.className = 'price';
            price.innerText = 'Rs. ' + s.price;
            bottom.appendChild(price);

            const btn = document.createElement('button');
            btn.className = 'btn btn-blue';
            btn.innerText = 'Book Now';
            btn.onclick = () => openCheckout('service', s.name, s.price, s.eta);
            bottom.appendChild(btn);

            body.appendChild(bottom);
            div.appendChild(body);
            container.appendChild(div);
        });
    } catch (e) {}
}

function openCheckout(type, name, price, delivery) {
    pendingCheckout = { type, name, price, delivery };
    document.getElementById('modal-item-desc').innerText = name + ' - Total: Rs. ' + price.toLocaleString();
    document.getElementById('payment-modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('payment-modal').style.display = 'none';
    pendingCheckout = null;
}

async function confirmCheckout() {
    if (!pendingCheckout) return;
    const method = document.querySelector('input[name="pay_method"]:checked').value;
    const address = document.getElementById('cust-address').value || 'MHADA Colony, Nanded, Maharashtra';
    const item = pendingCheckout;
    closeModal();

    try {
        if (item.type === 'service') {
            await fetch(BOOKING_API + '/api/book', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ service_name: item.name, price: item.price, payment_method: method })
            });
        }
        const res = await fetch(ORDER_API + '/api/order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                item_name: item.name,
                price: item.price,
                payment_method: method,
                delivery: item.delivery,
                customer_address: address
            })
        });
        const data = await res.json();
        showToast('Order Placed (' + data.order.order_id + ')! Check My Orders tab.');
        loadOrders();
    } catch (e) {
        showToast('Error placing order');
    }
}

async function loadOrders() {
    try {
        const res = await fetch(ORDER_API + '/api/orders');
        const data = await res.json();
        document.getElementById('order-count').innerText = data.length;
        const container = document.getElementById('orders-tracker-list');
        if (data.length === 0) return;

        const stages = ['Order Placed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];
        container.innerHTML = '';
        data.forEach(o => {
            const curIdx = stages.indexOf(o.status);
            const card = document.createElement('div');
            card.className = 'track-card';

            const top = document.createElement('div');
            top.className = 'track-top';

            const leftInfo = document.createElement('div');
            const titleP = document.createElement('strong');
            titleP.innerText = o.order_id + ' - ' + o.item_name;
            const addrP = document.createElement('p');
            addrP.style.color = '#94a3b8';
            addrP.style.fontSize = '13px';
            addrP.style.margin = '4px 0 0';
            addrP.innerText = 'Deliver to: ' + o.customer_address + ' | Paid via: ' + o.payment_method;
            leftInfo.appendChild(titleP);
            leftInfo.appendChild(addrP);

            const rightInfo = document.createElement('div');
            rightInfo.style.textAlign = 'right';
            const priceP = document.createElement('strong');
            priceP.innerText = 'Rs. ' + o.price.toLocaleString();
            const delP = document.createElement('p');
            delP.style.color = '#34d399';
            delP.style.fontSize = '12px';
            delP.style.margin = '4px 0 0';
            delP.innerText = 'Est. Delivery: ' + o.delivery;
            rightInfo.appendChild(priceP);
            rightInfo.appendChild(delP);

            top.appendChild(leftInfo);
            top.appendChild(rightInfo);
            card.appendChild(top);

            const stepsDiv = document.createElement('div');
            stepsDiv.className = 'track-steps';
            stages.forEach((st, idx) => {
                const sp = document.createElement('span');
                sp.className = 'step' + (idx <= curIdx ? ' done' : '');
                sp.innerText = (idx <= curIdx ? '[Done] ' : ' ') + st;
                stepsDiv.appendChild(sp);
            });
            card.appendChild(stepsDiv);

            const loc = document.createElement('div');
            loc.className = 'loc-badge';
            loc.innerText = 'Live Location: ' + o.current_location;
            card.appendChild(loc);

            container.appendChild(card);
        });
    } catch (e) {}
}

checkHealth(PRODUCT_API, 'dot-product');
checkHealth(BOOKING_API, 'dot-booking');
checkHealth(ORDER_API, 'dot-order');
loadProducts();
loadServices();
loadOrders();
