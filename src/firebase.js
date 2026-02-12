import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAZex6pRfkDPruaz3d9KhDGOyuJRmY_W2g",
  authDomain: "book-tracker-a9886.firebaseapp.com",
  projectId: "book-tracker-a9886",
  storageBucket: "book-tracker-a9886.firebasestorage.app",
  messagingSenderId: "866140262896",
  appId: "1:866140262896:web:1f56cbf768fc83241f4d35"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

