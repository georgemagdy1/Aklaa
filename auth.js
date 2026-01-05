// Authentication JavaScript

// Login Form Handler
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const remember = document.getElementById('remember').checked;
        
        // Validate inputs
        if (!email || !password) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        // Simulate login (replace with actual API call)
        showNotification('Logging in...', 'info');
        
        setTimeout(() => {
            // Store user info (in real app, this would come from API)
            if (remember) {
                localStorage.setItem('aklaUser', JSON.stringify({ email }));
            }
            
            showNotification('Login successful! ✓', 'success');
            
            // Redirect to home page
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        }, 1500);
    });
}

// Register Form Handler
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const terms = document.getElementById('terms').checked;
        
        // Validate inputs
        if (!firstName || !lastName || !email || !phone || !password || !confirmPassword) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        if (password.length < 8) {
            showNotification('Password must be at least 8 characters', 'error');
            return;
        }
        
        if (password !== confirmPassword) {
            showNotification('Passwords do not match', 'error');
            return;
        }
        
        if (!terms) {
            showNotification('Please accept the terms and conditions', 'error');
            return;
        }
        
        // Simulate registration (replace with actual API call)
        showNotification('Creating your account...', 'info');
        
        setTimeout(() => {
            // Store user info
            const user = {
                firstName,
                lastName,
                email,
                phone
            };
            
            localStorage.setItem('aklaUser', JSON.stringify(user));
            
            showNotification('Account created successfully! ✓', 'success');
            
            // Redirect to login page
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1000);
        }, 1500);
    });
}

// Social Login Handlers
const googleBtn = document.querySelector('.btn-google');
const facebookBtn = document.querySelector('.btn-facebook');

if (googleBtn) {
    googleBtn.addEventListener('click', function() {
        showNotification('Google login coming soon!', 'info');
    });
}

if (facebookBtn) {
    facebookBtn.addEventListener('click', function() {
        showNotification('Facebook login coming soon!', 'info');
    });
}

// Password visibility toggle (optional enhancement)
function togglePasswordVisibility(inputId) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
    } else {
        input.type = 'password';
    }
}

// Form validation helpers
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    return re.test(phone);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotif = document.querySelector('.auth-notification');
    if (existingNotif) {
        existingNotif.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `auth-notification ${type}`;
    notification.textContent = message;
    
    // Style notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 25px',
        borderRadius: '12px',
        color: '#fff',
        fontSize: '14px',
        fontWeight: '600',
        zIndex: '10000',
        animation: 'slideIn 0.3s ease',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        maxWidth: '400px'
    });
    
    // Set color based on type
    const colors = {
        success: '#27ae60',
        error: '#e74c3c',
        warning: '#f39c12',
        info: '#667eea'
    };
    notification.style.background = colors[type] || colors.info;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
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
    
    .auth-notification {
        font-family: 'Poppins', sans-serif;
    }
`;
document.head.appendChild(style);

// Check if user is already logged in
window.addEventListener('load', function() {
    const user = localStorage.getItem('aklaUser');
    if (user && window.location.pathname.includes('login.html')) {
        // User is already logged in, could redirect to home
        console.log('User already logged in:', JSON.parse(user));
    }
});

console.log('✓ Authentication system loaded successfully!');