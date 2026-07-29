import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyC0vcdJz1piS8O7fW8FJe5nt0J3v0HPrkY",
  authDomain: "black-x-b6d5f.firebaseapp.com",
  projectId: "black-x-b6d5f",
  storageBucket: "black-x-b6d5f.firebasestorage.app",
  messagingSenderId: "1036644625643",
  appId: "1:1036644625643:web:18ceb8d3c8342d5dede2ae",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;