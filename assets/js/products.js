// Initialize products
function initProducts() {
    if (!localStorage.getItem('products')) {
        localStorage.setItem('products', JSON.stringify([
            { id: 1, name: 'Laptop', price: 999.99, description: 'High-performance laptop', image: 'product1.jpg' },
            { id: 2, name: 'Phone', price: 699.99, description: 'Latest smartphone', image: 'product2.jpg' }
        ]));
    }
}
initProducts();

// Load and render products
function loadProducts() {
    const products = getProducts();
    const container = document.getElementById('productList');
    container.innerHTML = '';
    products.forEach(product => {
        const col = document.createElement('div');
        col.className = 'col-md-4 mb-4';
        col.innerHTML = `
            <div class="card h-100">
                <img src="assets/img/products/${product.image}" class="card-img-top" alt="${product.name}" style="height: 200px; object-fit: cover;">
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">${product.description}</p>
                    <p class="card-text fw-bold text-primary">$${product.price}</p>
                    <button class="btn btn-primary me-2" onclick="addToCart(${product.id})">Add to Cart</button>
                    ${isAdmin() ? `<button class="btn btn-warning me-2" onclick="editProduct(${product.id})">Edit</button>
                    <button class="btn btn-danger" onclick="deleteProduct(${product.id})">Delete</button>` : ''}
                </div>
            </div>
        `;
        container.appendChild(col);
    });
}

// Get all products
function getProducts() {
    return JSON.parse(localStorage.getItem('products') || '[]');
}

// Add product
function addProduct(product) {
    const products = getProducts();
    products.push(product);
    localStorage.setItem('products', JSON.stringify(products));
}

// Update product
function updateProduct(updatedProduct) {
    let products = getProducts();
    products = products.map(p => p.id === updatedProduct.id ? updatedProduct : p);
    localStorage.setItem('products', JSON.stringify(products));
}

// Delete product
function deleteProduct(id) {
    if (confirm('Are you sure?')) {
        let products = getProducts();
        products = products.filter(p => p.id !== id);
        localStorage.setItem('products', JSON.stringify(products));
        loadProducts();
        showSnackbar('Product deleted!', 'success');
    }
}

// Get product by ID
function getProductById(id) {
    return getProducts().find(p => p.id === id);
}

// Edit redirect
function editProduct(id) {
    window.location.href = `edit-product.html?id=${id}`;
}