import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyBRFknMO0hiqIiWrrI3oAtZdLAK3pNHtxE",
  authDomain: "batch16-8a7b7.firebaseapp.com",
  projectId: "batch16-8a7b7",
  storageBucket: "batch16-8a7b7.firebasestorage.app",
  messagingSenderId: "177932441738",
  appId: "1:177932441738:web:77ffb925512227d9707573"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);








