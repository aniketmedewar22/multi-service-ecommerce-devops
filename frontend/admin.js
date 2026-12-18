const PRODUCT_API = 'http://localhost:5001';
const ORDER_API = 'http://localhost:5003';

function showToast(msg) {
    const t = document.getElementById('toast');
    t.innerText = msg;
    t.className = 'show';
    setTimeout(() => { t.className = ''; }, 3000);
}

function login() {
    const id = document.getElementById('admin-id').value.trim();
    const pass = document.getElementById('admin-pass').value.trim();
    if (id === 'NEXAMART' && pass === '1234') {
        sessionStorage.setItem('nexamart_admin', 'true');
        checkAuth();
    } else {
        document.getElementById('login-err').innerText = 'Invalid Admin ID or Password!';
    }
}

function logout() {
    sessionStorage.removeItem('nexamart_admin');
    checkAuth();
}

function checkAuth() {
    const isAuth = sessionStorage.getItem('nexamart_admin') === 'true';
    document.getElementById('login-section').classList.toggle('hidden', isAuth);
    document.getElementById('dashboard-section').classList.toggle('hidden', !isAuth);
    document.getElementById('logout-btn').classList.toggle('hidden', !isAuth);
    if (isAuth) {
        loadOrders();
        loadCatalog();
    }
}

async function loadOrders() {
    const res = await fetch(ORDER_API + '/api/orders');
    const data = await res.json();
    document.getElementById('stat-orders').innerText = data.length;
    const rev = data.reduce((sum, o) => sum + Number(o.price || 0), 0);
    document.getElementById('stat-rev').innerText = 'Rs. ' + rev.toLocaleString();

    const body = document.getElementById('admin-orders-list');
    body.innerHTML = '';
    const stages = ['Order Placed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];
    data.forEach(o => {
        const r = body.insertRow();
        r.insertCell(0).innerHTML = '<b>' + o.order_id + '</b><br><span style="color:#34d399;">Rs. ' + o.price + '</span>';
        r.insertCell(1).innerHTML = '<b>' + o.item_name + '</b><br><small style="color:#94a3b8;">To: ' + o.customer_address + '</small>';

        const delInput = document.createElement('input');
        delInput.type = 'text';
        delInput.id = 'del-' + o.order_id;
        delInput.value = o.delivery;
        delInput.style.width = '130px';
        r.insertCell(2).appendChild(delInput);

        const locInput = document.createElement('input');
        locInput.type = 'text';
        locInput.id = 'loc-' + o.order_id;
        locInput.value = o.current_location;
        locInput.style.width = '170px';
        r.insertCell(3).appendChild(locInput);

        const sel = document.createElement('select');
        sel.id = 'st-' + o.order_id;
        stages.forEach(s => {
            const opt = document.createElement('option');
            opt.value = s;
            opt.innerText = s;
            if (o.status === s) opt.selected = true;
            sel.appendChild(opt);
        });
        r.insertCell(4).appendChild(sel);

        const saveBtn = document.createElement('button');
        saveBtn.className = 'btn btn-green';
        saveBtn.innerText = 'Update';
        saveBtn.onclick = () => saveOrder(o.order_id);
        r.insertCell(5).appendChild(saveBtn);
    });
}

async function saveOrder(id) {
    const status = document.getElementById('st-' + id).value;
    const current_location = document.getElementById('loc-' + id).value;
    const delivery = document.getElementById('del-' + id).value;
    await fetch(ORDER_API + '/api/orders/' + id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, current_location, delivery })
    });
    showToast('Order ' + id + ' Tracking Updated!');
    loadOrders();
}

async function loadCatalog() {
    const res = await fetch(PRODUCT_API + '/api/products');
    const data = await res.json();
    document.getElementById('stat-prods').innerText = data.length;
    const body = document.getElementById('admin-prods-list');
    body.innerHTML = '';
    data.slice(0, 15).forEach(p => {
        const r = body.insertRow();
        r.insertCell(0).innerText = '#' + p.id;
        r.insertCell(1).innerHTML = '<b>' + p.brand + '</b>';
        r.insertCell(2).innerText = p.name;
        r.insertCell(3).innerText = p.category;
        r.insertCell(4).innerText = 'Rs. ' + p.price.toLocaleString();
        const delBtn = document.createElement('button');
        delBtn.className = 'btn btn-red';
        delBtn.style.padding = '4px 8px';
        delBtn.style.fontSize = '11px';
        delBtn.innerText = 'Delete';
        delBtn.onclick = () => delProd(p.id);
        r.insertCell(5).appendChild(delBtn);
    });
}

async function delProd(id) {
    await fetch(PRODUCT_API + '/api/products/' + id, { method: 'DELETE' });
    showToast('Product Removed!');
    loadCatalog();
}

async function adminAddProduct() {
    const brand = document.getElementById('new-brand').value;
    const name = document.getElementById('new-name').value;
    const price = document.getElementById('new-price').value;
    const category = document.getElementById('new-category').value;
    const delivery = document.getElementById('new-delivery').value || 'Tomorrow by 8 PM';
    const image = document.getElementById('new-image').value;
    if (!brand || !name || !price) return showToast('Fill Brand, Name & Price');
    await fetch(PRODUCT_API + '/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brand, name, price, category, delivery, image })
    });
    document.getElementById('new-brand').value = '';
    document.getElementById('new-name').value = '';
    document.getElementById('new-price').value = '';
    document.getElementById('new-delivery').value = '';
    document.getElementById('new-image').value = '';
    showToast('New Product Added!');
    loadCatalog();
}

checkAuth();
