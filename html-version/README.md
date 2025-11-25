# 2 Minutes Robotics - HTML Version

This is the vanilla HTML/CSS/JavaScript version of the 2 Minutes Robotics blog.

## Features
- ✅ Firebase Authentication (Email/Password)
- ✅ Firestore Database
- ✅ Admin Registration (limited to 2 users)
- ✅ Blog Post Editor
- ✅ Social Media Embeds (YouTube, Facebook)
- ✅ Admin Delete Posts
- ✅ Neobrutalism Design

## Deployment to Netlify

### Option 1: Drag and Drop
1. Drag the entire `html-version` folder to Netlify's drop zone
2. Your site will be live!

### Option 2: Git Repository
1. Push this folder to a Git repository
2. Connect the repository to Netlify
3. Set the **Publish directory** to `html-version`
4. Deploy!

## Firebase Configuration
The Firebase configuration is already set in `js/firebase.js`. Make sure:
1. Email/Password authentication is enabled in Firebase Console
2. Firestore database is created
3. Security rules allow read/write access (for testing)

## Local Testing
Simply open `index.html` in your browser. Make sure to use a local server (like Live Server in VS Code) for proper module loading.

## File Structure
```
html-version/
├── index.html          # Home page
├── login.html          # Login page
├── register.html       # Register page
├── create.html         # Create post page
├── blog.html           # Single post view
├── css/
│   └── styles.css      # Neobrutalism styles
├── js/
│   ├── firebase.js     # Firebase config
│   ├── auth.js         # Authentication logic
│   └── main.js         # App logic
├── assets/
│   └── logo.png        # Logo
└── netlify.toml        # Netlify config
```
