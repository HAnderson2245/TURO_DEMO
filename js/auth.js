// Authentication Functions

// Handle Login
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe')?.checked;
    
    // Simple validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Simulate authentication
    const user = {
        id: Date.now(),
        email: email,
        name: email.split('@')[0],
        role: 'guest',
        joinDate: new Date().toISOString()
    };
    
    // Store user data
    localStorage.setItem('currentUser', JSON.stringify(user));
    if (rememberMe) {
        localStorage.setItem('rememberMe', 'true');
    }
    
    showNotification('Login successful!', 'success');
    
    // Redirect after short delay
    setTimeout(() => {
        window.location.href = 'guest-dashboard.html';
    }, 1000);
}

// Handle Signup
function handleSignup(event) {
    event.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('signupEmail').value;
    const phone = document.getElementById('phone').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const role = document.getElementById('userRole').value;
    const agreeTerms = document.getElementById('agreeTerms')?.checked;
    
    // Validation
    if (!firstName || !lastName || !email || !phone || !password || !confirmPassword) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    if (password.length < 8) {
        showNotification('Password must be at least 8 characters', 'error');
        return;
    }
    
    if (!agreeTerms) {
        showNotification('Please agree to the terms and conditions', 'error');
        return;
    }
    
    // Create user
    const user = {
        id: Date.now(),
        firstName: firstName,
        lastName: lastName,
        name: `${firstName} ${lastName}`,
        email: email,
        phone: phone,
        role: role,
        joinDate: new Date().toISOString(),
        verified: false
    };
    
    // Store user data
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    showNotification('Account created successfully!', 'success');
    
    // Redirect based on role
    setTimeout(() => {
        if (role === 'host' || role === 'both') {
            window.location.href = 'host-dashboard.html';
        } else {
            window.location.href = 'guest-dashboard.html';
        }
    }, 1000);
}

// Social Login
function socialLogin(provider) {
    showNotification(`${provider} login coming soon!`, 'info');
    
    // Simulate social login
    const user = {
        id: Date.now(),
        email: `user@${provider}.com`,
        name: `${provider} User`,
        role: 'guest',
        provider: provider,
        joinDate: new Date().toISOString()
    };
    
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    setTimeout(() => {
        window.location.href = 'guest-dashboard.html';
    }, 1500);
}

// Logout
function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('rememberMe');
    showNotification('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Setup logout button
document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
});

// Check if user is authenticated (for protected pages)
function requireAuth() {
    const user = localStorage.getItem('currentUser');
    if (!user) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}

// Check if user has specific role
function requireRole(role) {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user || (user.role !== role && user.role !== 'both' && user.role !== 'admin')) {
        showNotification('Access denied', 'error');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
        return false;
    }
    return true;
}

// Export functions
window.handleLogin = handleLogin;
window.handleSignup = handleSignup;
window.socialLogin = socialLogin;
window.logout = logout;
window.requireAuth = requireAuth;
window.requireRole = requireRole;