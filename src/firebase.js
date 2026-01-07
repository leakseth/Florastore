
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from 'firebase/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyAT6rjmOQwPvzCOFiWcg0UpHHj3_dc0yYc",
  authDomain: "flowers-app-cf6d0.firebaseapp.com",
  projectId: "flowers-app-cf6d0",
  storageBucket: "flowers-app-cf6d0.firebasestorage.app",
  messagingSenderId: "695580204174",
  appId: "1:695580204174:web:daeffcf9bfcac764317ddf",
  measurementId: "G-6CLMYS08XD"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);