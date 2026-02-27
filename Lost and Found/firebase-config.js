// firebase-config.js
const firebaseConfig = {
  apiKey: "AIzaSyD-sw_a3M3-Lod6LLckYD4sxIg1Me02EnY",
  authDomain: "lost-and-found-f918a.firebaseapp.com",
  projectId: "lost-and-found-f918a",
  storageBucket: "lost-and-found-f918a.firebasestorage.app",
  messagingSenderId: "895571276315",
  appId: "1:895571276315:web:18cf1456480334d1a33ebe",
  measurementId: "G-SZRQ9GT7MC"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

