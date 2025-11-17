
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";


const firebaseConfig = {
  apiKey: "AIzaSyDUE5kdArOWKU2UzD6jHmla9-AlgbSDyV4",
  authDomain: "appdelicia-29dc8.firebaseapp.com",
  projectId: "appdelicia-29dc8",
  storageBucket: "appdelicia-29dc8.firebasestorage.app",
  messagingSenderId: "452937608805",
  appId: "1:452937608805:web:8c21a6fdb3bea4d2f3e08c",
  measurementId: "G-23KYKKHN2T"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
getAnalytics(app);
