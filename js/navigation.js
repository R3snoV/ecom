// Navigation helper to update header based on auth status

function updateNavigation() {
    const isLoggedIn = localStorage.getItem('currentUser') !== null;
    const navLinks = document.querySelectorAll('.nav');
    
    navLinks.forEach(nav => {
        // Remove existing auth links
        const existingAuthLinks = nav.querySelectorAll('.auth-link');
        existingAuthLinks.forEach(link => link.remove());
        
        if (isLoggedIn) {
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            const profileLink = document.createElement('a');
            profileLink.href = 'profile.html';
            profileLink.className = 'auth-link';
            profileLink.textContent = currentUser.name || 'Profile';
            
            const logoutLink = document.createElement('a');
            logoutLink.href = '#';
            logoutLink.className = 'auth-link';
            logoutLink.textContent = 'Logout';
            logoutLink.onclick = function(e) {
                e.preventDefault();
                if (confirm('Are you sure you want to logout?')) {
                    logoutUser();
                    window.location.href = 'index.html';
                }
            };
            
            nav.appendChild(profileLink);
            nav.appendChild(logoutLink);
        } else {
            const loginLink = document.createElement('a');
            loginLink.href = 'login.html';
            loginLink.className = 'auth-link';
            loginLink.textContent = 'Login';
            
            const registerLink = document.createElement('a');
            registerLink.href = 'register.html';
            registerLink.className = 'auth-link';
            registerLink.textContent = 'Register';
            
            nav.appendChild(loginLink);
            nav.appendChild(registerLink);
        }
    });
}

// Update navigation on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateNavigation);
} else {
    updateNavigation();
}

