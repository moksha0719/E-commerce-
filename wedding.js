function orderNow(itemName, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    
    cart.push({
        name: itemName,
        price: price,
        type: 'wedding',
        id: Date.now()
    });
    
    localStorage.setItem("cart", JSON.stringify(cart));
    
    // Show notification
    showNotification("Added to cart 💕");
    
    // Update cart count
    updateCartCount();
}

function showNotification(message) {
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
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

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

// Initialize on page load
document.addEventListener('DOMContentLoaded', updateCartCount);