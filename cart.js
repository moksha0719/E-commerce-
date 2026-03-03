// Load cart items
function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartDiv = document.getElementById("cartItems");
    let total = 0;
    
    if (cart.length === 0) {
        cartDiv.innerHTML = '<div class="empty-cart">Your cart is empty 💕</div>';
        document.getElementById("total").innerText = "";
        return;
    }
    
    cartDiv.innerHTML = "";
    
    cart.forEach((item, index) => {
        cartDiv.innerHTML += `
            <div class="item">
                <span>${item.name} - LKR ${item.price}</span>
                <button onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
        total += item.price;
    });
    
    document.getElementById("total").innerText = "Total: LKR " + total;
}

// Remove item from cart
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

// Clear entire cart
function clearCart() {
    if (confirm("Are you sure you want to clear your cart?")) {
        localStorage.removeItem("cart");
        loadCart();
        updateCartCount();
        showNotification("Cart cleared");
    }
}

// Checkout via WhatsApp
function checkout() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    
    if (cart.length === 0) {
        alert("Your cart is empty! 💕");
        return;
    }
    
    // Create order message
    let message = "Hi Printlerry! I want to order:\n\n";
    let total = 0;
    
    cart.forEach(item => {
        message += `• ${item.name} - LKR ${item.price}\n`;
        total += item.price;
    });
    
    message += `\nTotal: LKR ${total}\n\nThank you! 💗`;
    
    // Encode message for URL
    let encodedMessage = encodeURIComponent(message);
    
    // WhatsApp link (replace with your number)
    window.location.href = `https://wa.me/947XXXXXXXX?text=${encodedMessage}`;
}

// Show notification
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

// Update cart count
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

// Load cart on page load
document.addEventListener('DOMContentLoaded', loadCart);