// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import{
    getFirestore,
    collection,
    addDoc,
    doc,
    getDoc,
    getDocs,
    query,
    orderBy,
    onSnapshot,
    updateDoc,
    deleteDoc,
    serverTimestamp
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCXi18beNpvqBcjkMEWYfdkbOf4GZGEx2E",
  authDomain: "projetonovo-cb52a.firebaseapp.com",
  projectId: "projetonovo-cb52a",
  storageBucket: "projetonovo-cb52a.firebasestorage.app",
  messagingSenderId: "95785066007",
  appId: "1:95785066007:web:4f5e152e97e6584fdf8652"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const produtosCollection = collection(db,"produtos");

export{
    db,
    produtosCollection,
    addDoc,
    doc,
    getDoc,
    getDocs,
    query,
    orderBy,
    onSnapshot,
    updateDoc,
    deleteDoc,
}

