// Initialize cart
function initCart() {
    if (!localStorage.getItem('cart')) localStorage.setItem('cart', JSON.stringify([]));
}
initCart();

// Add to cart
function addToCart(productId) {
    const products = JSON.parse(localStorage.getItem('products') || '[]');
    const product = products.find(p => p.id === productId);
    if (!product) return;

    let cart = getCart();
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showSnackbar('Added to cart!', 'success');
}

// Get cart
function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

// Load cart UI
function loadCart() {
    const cart = getCart();
    const container = document.getElementById('cartItems');
    if (cart.length === 0) {
        container.innerHTML = '<p class="text-muted">Your cart is empty.</p>';
        return;
    }
    let total = 0;
    container.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        return `
            <div class="card mb-3">
                <div class="row g-0">
                    <div class="col-md-3">
                        <img src="assets/img/products/${item.image}" class="img-fluid rounded-start" alt="${item.name}">
                    </div>
                    <div class="col-md-9">
                        <div class="card-body">
                            <h5 class="card-title">${item.name}</h5>
                            <p class="card-text">${item.description}</p>
                            <p class="card-text">$${item.price} x <input type="number" value="${item.quantity}" min="1" onchange="updateCartQuantity(${item.id}, this.value)" class="w-25"> = $${itemTotal.toFixed(2)}</p>
                            <button class="btn btn-danger btn-sm" onclick="removeFromCart(${item.id})">Remove</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    document.getElementById('cartTotal').textContent = total.toFixed(2);
}

// Update quantity
function updateCartQuantity(id, quantity) {
    let cart = getCart();
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity = parseInt(quantity);
        if (item.quantity <= 0) removeFromCart(id);
        else localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
        updateCartCount();
    }
}

// Remove from cart
function removeFromCart(id) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    updateCartCount();
    showSnackbar('Removed from cart!', 'success');
}

// Update cart count in navbar
function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const elements = document.querySelectorAll('#cartCount');
    elements.forEach(el => el.textContent = count);
}

// Checkout (placeholder)
function checkout() {
    alert('Checkout functionality: Order placed! (Demo)');
    localStorage.setItem('cart', JSON.stringify([]));
    loadCart();
    updateCartCount();
}