function sendMessage() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validation
    if (!name || !email || !message) {
        alert("Please fill in all fields 💕");
        return;
    }
    
    if (!isValidEmail(email)) {
        alert("Please enter a valid email address");
        return;
    }
    
    // Here you would typically send this to a server
    // For now, we'll just show a success message
    alert("Message sent successfully! 💕 We'll reply within 24 hours.");
    
    // Clear form
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('message').value = '';
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Add enter key support
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
        sendMessage();
    }
});