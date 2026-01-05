// Akla Website - Enhanced JavaScript

// Smooth scroll for navigation links
document.querySelectorAll('.headerLinks a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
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

// Search functionality
const searchBtn = document.querySelector('.searchBtn');
const searchInput = document.querySelector('.searchBar input');

if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', performSearch);
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

function performSearch() {
    const searchValue = searchInput.value.trim();
    if (searchValue) {
        showNotification(`🔍 Searching for: ${searchValue}`, 'info');
        searchInput.value = '';
    } else {
        showNotification('⚠️ Please enter something to search', 'warning');
    }
}

// Add to cart functionality
const cartIcons = document.querySelectorAll('.trendingCard .icon');
let cartCount = 0;

cartIcons.forEach(icon => {
    icon.addEventListener('click', function(e) {
        e.preventDefault();
        const card = this.closest('.card');
        const itemName = card.querySelector('.cardName p').textContent;
        const itemPrice = card.querySelector('.cardName h3').textContent;
        
        addToCart(itemName, itemPrice);
        animateCart(this);
    });
});

function addToCart(itemName, itemPrice) {
    cartCount++;
    showNotification(`✓ ${itemName} added to cart!`, 'success');
    updateCartBadge();
}

function updateCartBadge() {
    console.log(`Cart items: ${cartCount}`);
    // Add cart badge update here if you have one
}

function animateCart(element) {
    element.style.transform = 'scale(1.5)';
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 300);
}

// Order now buttons
const orderButtons = document.querySelectorAll('.mostCards .btn');
orderButtons.forEach(button => {
    button.addEventListener('click', function() {
        const card = this.closest('.card');
        const itemName = card.querySelector('.genre').textContent;
        const itemPrice = card.querySelector('.cardName').textContent;
        
        // Check if user is logged in
        const user = localStorage.getItem('aklaUser');
        if (!user) {
            showNotification('⚠️ Please login to place an order', 'warning');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
            return;
        }
        
        placeOrder(itemName, itemPrice);
    });
});

function placeOrder(itemName, itemPrice) {
    showNotification(`✓ Order placed: ${itemName} - ${itemPrice}`, 'success');
    // Add actual order functionality here
}

// Quick view buttons
const quickViewButtons = document.querySelectorAll('.btn-quick');
quickViewButtons.forEach(button => {
    button.addEventListener('click', function() {
        const card = this.closest('.card');
        const itemName = card.querySelector('.genre').textContent;
        showNotification(`👀 Quick view: ${itemName}`, 'info');
        // Add modal or quick view functionality here
    });
});

// View all buttons
const viewAllButtons = document.querySelectorAll('.section-header .btn');
viewAllButtons.forEach(button => {
    button.addEventListener('click', function() {
        showNotification('📋 Loading all items...', 'info');
    });
});

// Category cards
const categoryCards = document.querySelectorAll('.categoryCards .card');
categoryCards.forEach(card => {
    card.addEventListener('click', function() {
        const genre = this.querySelector('.genre').textContent;
        showNotification(`📂 Selected: ${genre}`, 'success');
    });
});

// Check user login status
function checkLoginStatus() {
    const user = localStorage.getItem('aklaUser');
    if (user) {
        const userData = JSON.parse(user);
        console.log('Logged in as:', userData.email || userData.firstName);
        // Update UI to show user is logged in
    }
}

// Custom notification system
function showNotification(message, type = 'info') {
    const existingNotif = document.querySelector('.custom-notification');
    if (existingNotif) {
        existingNotif.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `custom-notification ${type}`;
    notification.textContent = message;
    
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '30px',
        padding: '15px 25px',
        borderRadius: '25px',
        color: '#fff',
        fontSize: '14px',
        fontWeight: '600',
        zIndex: '10000',
        animation: 'slideIn 0.3s ease',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        maxWidth: '350px'
    });
    
    const colors = {
        success: '#27ae60',
        error: '#e74c3c',
        warning: '#f39c12',
        info: '#667eea'
    };
    notification.style.background = colors[type] || colors.info;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .custom-notification {
        font-family: 'Poppins', sans-serif;
    }
`;
document.head.appendChild(style);

// Scroll reveal animation
function revealOnScroll() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const cardBottom = card.getBoundingClientRect().bottom;
        
        if (cardTop < window.innerHeight - 100 && cardBottom > 0) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
}

// Initialize scroll reveal
document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

// Parallax effect for landing page
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const landingPage = document.querySelector('.landingPage');
    
    if (landingPage && scrolled < 800) {
        landingPage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Initialize
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', function() {
    revealOnScroll();
    checkLoginStatus();
});

// Loading complete
console.log('✓ Akla website loaded successfully!');
showNotification('🍽️ Welcome to Akla!', 'success');