// Authentication Functions
import { auth } from './firebase.js';
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';

// Current user state
export let currentUser = null;

// Auth state observer
onAuthStateChanged(auth, (user) => {
    currentUser = user;
    updateNavbar();
});

// Update navbar based on auth state
function updateNavbar() {
    const authLinks = document.getElementById('auth-links');
    if (!authLinks) return;

    if (currentUser) {
        authLinks.innerHTML = `
      <a href="create.html" class="btn-primary">Create Post</a>
      <button onclick="handleLogout()" class="btn-secondary">Logout</button>
    `;
    } else {
        authLinks.innerHTML = `
      <a href="login.html" class="nav-link">Login</a>
      <a href="register.html" class="btn-primary">Register</a>
    `;
    }
}

// Login function
export async function login(email, password) {
    try {
        await signInWithEmailAndPassword(auth, email, password);
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Register function
export async function register(email, password) {
    try {
        await createUserWithEmailAndPassword(auth, email, password);
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Logout function
async function logout() {
    try {
        await signOut(auth);
        window.location.href = 'index.html';
    } catch (error) {
        console.error('Logout error:', error);
    }
}

// Make logout available globally
window.handleLogout = logout;
