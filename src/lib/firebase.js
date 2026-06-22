import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Replace these with your actual Firebase project config.
// Get this from: Firebase Console → Project Settings → General → Your apps → SDK setup and configuration
const firebaseConfig = {
    apiKey: "AIzaSyDzk3i-ZMIxxdJ5IIrJrnl5cFt_iYTZVtc",
    authDomain: "mynet-ef1b0.firebaseapp.com",
    projectId: "mynet-ef1b0",
    storageBucket: "mynet-ef1b0.firebasestorage.app",
    messagingSenderId: "815047200723",
    appId: "1:815047200723:web:c2ba17be476566ec356926",
    measurementId: "G-08Y925DCYQ"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;