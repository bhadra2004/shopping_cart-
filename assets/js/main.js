// ==================== MAIN.JS - FINAL WITH ALL FIXES ====================

function initApp() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([
            { id: 1, name: "Admin", email: "admin@gmail.com", password: "admin123", isAdmin: true }
        ]));
    }
    if (!localStorage.getItem('products')) {
        localStorage.setItem('products', JSON.stringify([
            { id: 1, name: "Sample Product", price: 99.99, description: "Demo item", image: "https://via.placeholder.com/300" }
        ]));
    }
    if (!localStorage.getItem('cart')) localStorage.setItem('cart', JSON.stringify([]));
    if (!localStorage.getItem('loggedInUser')) localStorage.setItem('loggedInUser', 'null');
}
initApp();

// Auth
function getCurrentUser() {
    const email = localStorage.getItem('loggedInUser');
    if (!email || email === 'null') return null;
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.find(u => u.email === email);
}
function isAdmin() { return getCurrentUser()?.isAdmin === true; }

function checkAuth() {
    const user = getCurrentUser();
    const publicPages = ['login.html', 'register.html'];
    const current = location.pathname.split('/').pop();

    if (!user && !publicPages.includes(current)) location.href = 'login.html';
    if (user && publicPages.includes(current)) location.href = 'index.html';

    // SHOW ADMIN CONTROLS
    const adminLink = document.getElementById('adminLink');
    const fab = document.getElementById('fab');
    if (isAdmin()) {
        if (adminLink) adminLink.style.display = 'block';
        if (fab) fab.style.display = 'flex';
    }
}

function registerUser(name, email, pass) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.email === email)) return false;
    users.push({ id: Date.now(), name, email, password: pass, isAdmin: false });
    localStorage.setItem('users', JSON.stringify(users));
    return true;
}

function loginUser(email, pass) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === pass);
    if (user) {
        localStorage.setItem('loggedInUser', email);
        return true;
    }
    return false;
}

function logout() {
    localStorage.setItem('loggedInUser', 'null');
    location.href = 'login.html';
}

// Products
function getProducts() { return JSON.parse(localStorage.getItem('products') || '[]'); }
function getProductById(id) { return getProducts().find(p => p.id === parseInt(id)); }
function addProduct(p) { const products = getProducts(); products.push(p); localStorage.setItem('products', JSON.stringify(products)); }
function updateProduct(p) { 
    let products = getProducts(); 
    products = products.map(item => item.id === p.id ? p : item); 
    localStorage.setItem('products', JSON.stringify(products)); 
}
function deleteProduct(id) {
    if (confirm("Delete this product permanently?")) {
        let products = getProducts().filter(p => p.id !== id);
        localStorage.setItem('products', JSON.stringify(products));
        loadProducts();
        showSnackbar("Product deleted!", "success");
    }
}

function loadProducts() {
    const products = getProducts();
    const container = document.getElementById('productList');
    if (!container) return;
    container.innerHTML = '';
    products.forEach(p => {
        const col = document.createElement('div');
        col.className = 'col-md-4 mb-4';
        col.innerHTML = `
            <div class="card h-100 shadow">
                <img src="${p.image}" class="card-img-top" style="height:220px; object-fit:cover;">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${p.name}</h5>
                    <p class="card-text flex-grow-1">${p.description}</p>
                    <p class="card-text fw-bold text-primary fs-3">$${p.price}</p>
                    <button class="btn btn-primary mt-auto" onclick="addToCart(${p.id})">Add to Cart</button>
                    ${isAdmin() ? `<div class="mt-3">
                        <a href="edit-product.html?id=${p.id}" class="btn btn-warning btn-sm">Edit</a>
                        <button class="btn btn-danger btn-sm ms-2" onclick="deleteProduct(${p.id})">Delete</button>
                    </div>` : ''}
                </div>
            </div>`;
        container.appendChild(col);
    });
}

// Cart functions (same as before - shortened for space)
function addToCart(id) { /* ... same code ... */ }
function loadCart() { /* ... same code ... */ }
function updateCartCount() { /* ... same code ... */ }

// Snackbar
function showSnackbar(msg, type = "success") {
    let snack = document.getElementById('snackbar') || document.createElement('div');
    snack.id = 'snackbar'; snack.textContent = msg;
    snack.className = `snackbar ${type} show`;
    document.body.appendChild(snack);
    setTimeout(() => snack.className = 'snackbar', 3000);
}

// Run on load
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    updateCartCount();
    if (document.getElementById('productList')) loadProducts();
    if (document.getElementById('cartItems')) loadCart();
});