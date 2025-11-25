// Firebase Configuration
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';
import { getAnalytics, isSupported } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js';

const firebaseConfig = {
    apiKey: "AIzaSyArhnEb5Fx7kOyxHdWrVgsxQ1_tOXF6Dec",
    authDomain: "minrobo-bbb2b.firebaseapp.com",
    projectId: "minrobo-bbb2b",
    storageBucket: "minrobo-bbb2b.firebasestorage.app",
    messagingSenderId: "321356181690",
    appId: "1:321356181690:web:d31357618f94444defd283",
    measurementId: "G-P5EN6H2FE4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Initialize Analytics
isSupported().then((supported) => {
    if (supported) {
        getAnalytics(app);
    }
});
