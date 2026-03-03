// Toggle mobile menu
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
}

// Close menu when clicking outside
document.addEventListener('click', function(event) {
    const navLinks = document.getElementById("navLinks");
    const menuBtn = document.querySelector('.menu-btn');
    
    if (!navLinks.contains(event.target) && !menuBtn.contains(event.target)) {
        navLinks.classList.remove('show');
    }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});