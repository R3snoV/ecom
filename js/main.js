// Main JavaScript for navigation, search, and filters

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Update cart count
    updateCartCount();
    
    // Handle search functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    // Handle category filter
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', handleCategoryFilter);
        
        // Check URL params for category filter
        const urlParams = new URLSearchParams(window.location.search);
        const categoryParam = urlParams.get('category');
        if (categoryParam) {
            categoryFilter.value = categoryParam;
            filterProducts('', categoryParam);
        }
    }
    
    // Load product details if on product page
    if (window.location.pathname.includes('product.html')) {
        loadProductDetails();
    }
    
    // Initialize cart page
    if (window.location.pathname.includes('cart.html')) {
        loadCart();
    }
    
    // Handle checkout form
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        // Check if cart is empty
        const cart = getCart();
        if (cart.length === 0) {
            window.location.href = 'cart.html';
            return;
        }
        checkoutForm.addEventListener('submit', handleCheckout);
    }
    
    // Load order success details
    if (window.location.pathname.includes('order-success.html')) {
        loadOrderSuccess();
    }
});

// Search functionality
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const categoryFilter = document.getElementById('category-filter');
    const selectedCategory = categoryFilter ? categoryFilter.value : 'all';
    
    filterProducts(searchTerm, selectedCategory);
}

// Category filter
function handleCategoryFilter(e) {
    const category = e.target.value;
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    
    filterProducts(searchTerm, category);
}

// Filter and display products
function filterProducts(searchTerm = '', category = 'all') {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    let filteredProducts = products;
    
    // Filter by category
    if (category !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === category);
    }
    
    // Filter by search term
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm)
        );
    }
    
    // Display filtered products
    displayProducts(filteredProducts);
}

// Display products in grid
function displayProducts(productsToShow) {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = '<p class="no-products">No products found. Try adjusting your search or filter.</p>';
        return;
    }
    
    productsGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card">
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" 
                     onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'300\' height=\'300\'%3E%3Crect fill=\'%23f0f0f0\' width=\'300\' height=\'300\'/%3E%3Ctext fill=\'%23999\' font-family=\'sans-serif\' font-size=\'18\' x=\'50%25\' y=\'50%25\' text-anchor=\'middle\' dy=\'.3em\'%3EProduct Image%3C/text%3E%3C/svg%3E'">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <span class="product-category">${product.category === 'hoodie' ? 'Hoodie' : 'T-Shirt'}</span>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
                <a href="product.html?id=${product.id}" class="btn btn-secondary">View Details</a>
            </div>
        </div>
    `).join('');
}

// Load product details page
function loadProductDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (!productId) {
        window.location.href = 'index.html';
        return;
    }
    
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        window.location.href = 'index.html';
        return;
    }
    
    // Update page title
    document.title = `${product.name} - E-Commerce Store`;
    
    // Display product details
    const productContainer = document.getElementById('product-details');
    if (productContainer) {
        productContainer.innerHTML = `
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}" 
                     onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'500\' height=\'500\'%3E%3Crect fill=\'%23f0f0f0\' width=\'500\' height=\'500\'/%3E%3Ctext fill=\'%23999\' font-family=\'sans-serif\' font-size=\'24\' x=\'50%25\' y=\'50%25\' text-anchor=\'middle\' dy=\'.3em\'%3EProduct Image%3C/text%3E%3C/svg%3E'">
            </div>
            <div class="product-detail-info">
                <h1>${product.name}</h1>
                <span class="product-category">${product.category === 'hoodie' ? 'Hoodie' : 'T-Shirt'}</span>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <p class="product-description">${product.description}</p>
                <div class="quantity-selector">
                    <label for="quantity">Quantity:</label>
                    <input type="number" id="quantity" name="quantity" value="1" min="1" max="10">
                </div>
                <button class="btn btn-primary btn-large" onclick="addProductToCart(${product.id})">Add to Cart</button>
            </div>
        `;
    }
}

// Add product to cart from product page
function addProductToCart(productId) {
    const quantityInput = document.getElementById('quantity');
    const quantity = quantityInput ? parseInt(quantityInput.value) : 1;
    
    if (addToCart(productId, quantity)) {
        // Show success message
        showMessage('Product added to cart!', 'success');
        
        // Update cart count
        updateCartCount();
    } else {
        showMessage('Failed to add product to cart.', 'error');
    }
}

// Load cart page
function loadCart() {
    const cart = getCart();
    const cartContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <p>Your cart is empty.</p>
                <a href="index.html" class="btn btn-primary">Continue Shopping</a>
            </div>
        `;
        if (cartTotal) {
            cartTotal.textContent = '$0.00';
        }
        return;
    }
    
    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" 
                     onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\'%3E%3Crect fill=\'%23f0f0f0\' width=\'100\' height=\'100\'/%3E%3C/svg%3E'">
            </div>
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-quantity">
                <label>Quantity:</label>
                <input type="number" value="${item.quantity}" min="1" max="10" 
                       onchange="updateCartItemQuantity(${item.id}, this.value)">
            </div>
            <div class="cart-item-subtotal">
                $${(item.price * item.quantity).toFixed(2)}
            </div>
            <div class="cart-item-actions">
                <button class="btn btn-danger" onclick="removeCartItem(${item.id})">Remove</button>
            </div>
        </div>
    `).join('');
    
    if (cartTotal) {
        cartTotal.textContent = `$${getCartTotal().toFixed(2)}`;
    }
}

// Update cart item quantity
function updateCartItemQuantity(productId, quantity) {
    updateCartQuantity(productId, parseInt(quantity));
    loadCart();
}

// Remove cart item
function removeCartItem(productId) {
    if (confirm('Are you sure you want to remove this item from your cart?')) {
        removeFromCart(productId);
        loadCart();
    }
}

// Handle checkout form submission
function handleCheckout(e) {
    e.preventDefault();
    
    const cart = getCart();
    if (cart.length === 0) {
        alert('Your cart is empty. Please add items to your cart first.');
        window.location.href = 'index.html';
        return;
    }
    
    const formData = new FormData(e.target);
    const orderData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        items: cart,
        total: getCartTotal(),
        date: new Date().toISOString()
    };
    
    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(orderData);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Save order ID for success page
    const orderId = orders.length;
    localStorage.setItem('lastOrderId', orderId);
    
    // Clear cart
    clearCart();
    
    // Redirect to success page
    window.location.href = 'order-success.html';
}

// Load order success page
function loadOrderSuccess() {
    const orderId = localStorage.getItem('lastOrderId');
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const order = orders[orderId - 1];
    
    if (!order) {
        window.location.href = 'index.html';
        return;
    }
    
    const orderContainer = document.getElementById('order-details');
    if (orderContainer) {
        orderContainer.innerHTML = `
            <div class="order-summary">
                <h2>Order Confirmed!</h2>
                <p class="order-number">Order #${orderId}</p>
                <p>Thank you for your purchase, ${order.name}!</p>
                
                <div class="order-info">
                    <h3>Order Details</h3>
                    <p><strong>Email:</strong> ${order.email}</p>
                    <p><strong>Phone:</strong> ${order.phone}</p>
                    <p><strong>Shipping Address:</strong><br>${order.address.replace(/\n/g, '<br>')}</p>
                </div>
                
                <div class="order-items">
                    <h3>Items Ordered</h3>
                    ${order.items.map(item => `
                        <div class="order-item">
                            <span>${item.name} x${item.quantity}</span>
                            <span>$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    `).join('')}
                    <div class="order-total">
                        <strong>Total: $${order.total.toFixed(2)}</strong>
                    </div>
                </div>
                
                <a href="index.html" class="btn btn-primary">Continue Shopping</a>
            </div>
        `;
    }
}

// Show message notification
function showMessage(message, type = 'success') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message message-${type}`;
    messageDiv.textContent = message;
    document.body.appendChild(messageDiv);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// Initialize products display on homepage
if (window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/')) {
    document.addEventListener('DOMContentLoaded', function() {
        displayProducts(products);
    });
}

