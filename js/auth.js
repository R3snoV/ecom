// Authentication functionality using localStorage

// Get all users from localStorage
function getUsers() {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
}

// Save users to localStorage
function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

// Check if user exists
function userExists(email) {
    const users = getUsers();
    return users.some(user => user.email.toLowerCase() === email.toLowerCase());
}

// Register a new user
function registerUser(name, email, phone, password) {
    const users = getUsers();
    
    // Check if email already exists
    if (userExists(email)) {
        return false;
    }
    
    // Create new user object
    const newUser = {
        id: Date.now().toString(),
        name: name,
        email: email.toLowerCase(),
        phone: phone || '',
        password: password, // In a real app, this would be hashed
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    saveUsers(users);
    return true;
}

// Login user
function loginUser(email, password) {
    const users = getUsers();
    const user = users.find(u => 
        u.email.toLowerCase() === email.toLowerCase() && 
        u.password === password
    );
    
    if (user) {
        // Store current user session
        const sessionUser = {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone
        };
        localStorage.setItem('currentUser', JSON.stringify(sessionUser));
        return sessionUser;
    }
    
    return null;
}

// Logout user
function logoutUser() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('rememberUser');
}

// Check if user is logged in
function isLoggedIn() {
    return localStorage.getItem('currentUser') !== null;
}

// Get current user
function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

// Update user profile
function updateUserProfile(userId, updates) {
    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...updates };
        saveUsers(users);
        
        // Update current session if it's the same user
        const currentUser = getCurrentUser();
        if (currentUser && currentUser.id === userId) {
            const updatedSession = {
                ...currentUser,
                ...updates
            };
            delete updatedSession.password; // Don't store password in session
            localStorage.setItem('currentUser', JSON.stringify(updatedSession));
        }
        
        return true;
    }
    
    return false;
}

// Change user password
function changePassword(userId, oldPassword, newPassword) {
    const users = getUsers();
    const user = users.find(u => u.id === userId);
    
    if (user && user.password === oldPassword) {
        user.password = newPassword;
        saveUsers(users);
        return true;
    }
    
    return false;
}


