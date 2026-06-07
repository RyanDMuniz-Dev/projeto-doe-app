// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD4a9YtY9KBYU9b_7r-nit5ubvkQ9Wc0mI",
  authDomain: "doe-cemep.firebaseapp.com",
  projectId: "doe-cemep",
  storageBucket: "doe-cemep.firebasestorage.app",
  messagingSenderId: "734945323909",
  appId: "1:734945323909:web:31040d4c7eaa0f998232ec"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
