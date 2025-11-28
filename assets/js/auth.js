// Initialize LocalStorage if empty
function initStorage() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([
            { id: 1, name: 'Admin', email: 'admin@gmail.com', password: 'admin123', isAdmin: true }
        ]));
    }
    if (!localStorage.getItem('loggedInUser')) localStorage.setItem('loggedInUser', null);
}
initStorage();

// Check if logged in
function checkAuth() {
    const userEmail = localStorage.getItem('loggedInUser');
    if (!userEmail) window.location.href = 'login.html';
}

// Get current user
function getCurrentUser() {
    const email = localStorage.getItem('loggedInUser');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.find(u => u.email === email);
}

// Check if admin
function isAdmin() {
    const user = getCurrentUser();
    return user && user.isAdmin;
}

// Register user
function registerUser(name, email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.email === email)) return false;
    users.push({ id: users.length + 1, name, email, password, isAdmin: false });
    localStorage.setItem('users', JSON.stringify(users));
    return true;
}

// Login
function loginUser(email, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem('loggedInUser', email);
        return true;
    }
    return false;
}

// Logout
function logout() {
    localStorage.setItem('loggedInUser', null);
    window.location.href = 'login.html';
}

// Snackbar
function showSnackbar(message, type = 'info') {
    const snackbar = document.getElementById('snackbar');
    snackbar.textContent = message;
    snackbar.className = `snackbar ${type} show`;
    setTimeout(() => snackbar.classList.remove('show'), 3000);
}