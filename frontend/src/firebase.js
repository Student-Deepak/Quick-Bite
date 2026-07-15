// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "quick-bite-145ed.firebaseapp.com",
  projectId: "quick-bite-145ed",
  storageBucket: "quick-bite-145ed.firebasestorage.app",
  messagingSenderId: "400878778585",
  appId: "1:400878778585:web:94130e4e6ac57aef9c66c8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app);
export {auth,app};