// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAhwcGkfRLdVNzXNtdZcCVsLY_ynfSbNQ0",
  authDomain: "myecom-ff39b.firebaseapp.com",
  projectId: "myecom-ff39b",
  storageBucket: "myecom-ff39b.firebasestorage.app",
  messagingSenderId: "553383613370",
  appId: "1:553383613370:web:caf323455690d180e90383"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const fireDB = getFirestore(app);
const auth = getAuth(app);

export { fireDB, auth }
