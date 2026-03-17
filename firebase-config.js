// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCwyKDZY19v2eC3dBfspwwgI0V13rrnHHg",
  authDomain: "meutreino-940c0.firebaseapp.com",
  projectId: "meutreino-940c0",
  storageBucket: "meutreino-940c0.firebasestorage.app",
  messagingSenderId: "663709387206",
  appId: "1:663709387206:web:7e9c53f78fac84a40d0ac7",
  measurementId: "G-B20E342WXM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db };