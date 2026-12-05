
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDFdOOj4CksL2uc1Q1HtxkQb4OEC-OxqHI",
    authDomain: "aktu-syllabus-portal.firebaseapp.com",
    projectId: "aktu-syllabus-portal",
    storageBucket: "aktu-syllabus-portal.firebasestorage.app",
    messagingSenderId: "689450554952",
    appId: "1:689450554952:web:c965859ac726036bd82a7d",
    measurementId: "G-QYW6XSTFXS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Authentication
export const auth = getAuth(app);

// Firestore Database
export const db = getFirestore(app);
