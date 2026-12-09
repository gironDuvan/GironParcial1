import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCvFfRdMTcL9N7altMuQEK0Dh7X38Fv0Qg",
  authDomain: "incidencias-8ad6f.firebaseapp.com",
  projectId: "incidencias-8ad6f",
  storageBucket: "incidencias-8ad6f.firebasestorage.app",
  messagingSenderId: "434335974793",
  appId: "1:434335974793:web:95b57945d96523ad674d58"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export default db;