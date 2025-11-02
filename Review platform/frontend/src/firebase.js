// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyB7fU-Zec3yTV-u2-QFmsiLzy8_iBb4i9k",
  authDomain: "review-platform-b694e.firebaseapp.com",
  projectId: "review-platform-b694e",
  storageBucket: "review-platform-b694e.firebasestorage.app",
  messagingSenderId: "727204747989",
  appId: "1:727204747989:web:f9a1a2905331c83784605c",
  measurementId: "G-PMDPFQF7PL"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);