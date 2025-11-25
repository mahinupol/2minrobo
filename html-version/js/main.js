// Main Application Logic
import { db } from './firebase.js';
import { currentUser } from './auth.js';
import {
    collection,
    getDocs,
    getDoc,
    doc,
    addDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    serverTimestamp,
    getCountFromServer
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Fetch all posts
export async function fetchPosts() {
    try {
        const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error fetching posts:', error);
        return [];
    }
}

// Fetch single post by slug
export async function fetchPostBySlug(slug) {
    try {
        const q = query(collection(db, 'posts'), where('slug', '==', slug));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
            return {
                id: querySnapshot.docs[0].id,
                ...querySnapshot.docs[0].data()
            };
        }
        return null;
    } catch (error) {
        console.error('Error fetching post:', error);
        return null;
    }
}

// Create a new post
export async function createPost(postData) {
    try {
        const docRef = await addDoc(collection(db, 'posts'), {
            ...postData,
            createdAt: serverTimestamp()
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        console.error('Error creating post:', error);
        return { success: false, error: error.message };
    }
}

// Delete a post
export async function deletePost(postId) {
    try {
        await deleteDoc(doc(db, 'posts', postId));
        return { success: true };
    } catch (error) {
        console.error('Error deleting post:', error);
        return { success: false, error: error.message };
    }
}

// Check if user can register (max 2 admins)
export async function canRegister() {
    try {
        const coll = collection(db, 'users');
        const snapshot = await getCountFromServer(coll);
        return snapshot.data().count < 2;
    } catch (error) {
        console.error('Error checking registration:', error);
        return false;
    }
}

// Save user to Firestore
export async function saveUser(uid, email) {
    try {
        await addDoc(collection(db, 'users'), {
            uid: uid,
            email: email,
            role: 'admin',
            createdAt: serverTimestamp()
        });
        return { success: true };
    } catch (error) {
        console.error('Error saving user:', error);
        return { success: false, error: error.message };
    }
}

// Generate slug from title
export function generateSlug(title) {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}

// Format post excerpt
export function formatExcerpt(text, maxLength = 150) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
}
