// Firebase Configuration
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDLY3r35op6a0-rXPtZJB-bkM51MomkUy0",
  authDomain: "thumbnail-gen-system.firebaseapp.com",
  projectId: "thumbnail-gen-system",
  storageBucket: "thumbnail-gen-system.firebasestorage.app",
  messagingSenderId: "270167420356",
  appId: "1:270167420356:web:add65111d4efe4d1b98891",
  measurementId: "G-LYCEKT36BC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
