// Add to cart function
function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    
    // Add new item
    cart.push({
        name: name,
        price: price,
        id: Date.now() // unique ID for each item
    });
    
    // Save to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));
    
    // Show notification
    showNotification("Added to cart 💕");
    
    // Update cart count in navigation
    updateCartCount();
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #D4AF37;
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 1001;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 2 seconds
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// Update cart count in navigation
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartLink = document.querySelector('a[href="cart.html"]');
    
    if (cartLink) {
        if (cart.length > 0) {
            cartLink.innerHTML = `🛒 (${cart.length})`;
        } else {
            cartLink.innerHTML = '🛒';
        }
    }
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', updateCartCount);