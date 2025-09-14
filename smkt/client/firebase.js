// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB6AzRSfGJEzPN9bZsb4Le26GYt0NZf-gw",
  authDomain: "smkt-27297.firebaseapp.com",
  projectId: "smkt-27297",
  storageBucket: "smkt-27297.firebasestorage.app",
  messagingSenderId: "945153258561",
  appId: "1:945153258561:web:0efe405522a3916cbd42c0",
  measurementId: "G-8PF11YN8ZN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);