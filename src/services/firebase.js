import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Firebase configuration - Seruna
const firebaseConfig = {
  apiKey: "AIzaSyCJACfLgSnMoE5pfE68LmOLfWcTZJQUuAE",
  authDomain: "seruna-27758.firebaseapp.com",
  projectId: "seruna-27758",
  storageBucket: "seruna-27758.firebasestorage.app",
  messagingSenderId: "394541882583",
  appId: "1:394541882583:web:ba023dd03c059ab63e6492",
  measurementId: "G-EJTQ9MQVF0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;
