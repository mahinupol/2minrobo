import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";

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
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

let analytics;
if (typeof window !== "undefined") {
    isSupported().then((supported) => {
        if (supported) {
            analytics = getAnalytics(app);
        }
    });
}

export { app, db, auth, analytics };
