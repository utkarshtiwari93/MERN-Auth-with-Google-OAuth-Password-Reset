// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY ,
  authDomain: "foodiego-77d43.firebaseapp.com",
  projectId: "foodiego-77d43",
  storageBucket: "foodiego-77d43.firebasestorage.app",
  messagingSenderId: "928061362809",
  appId: "1:928061362809:web:83f6d6a2141835bbe7baa8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)

export { app, auth}