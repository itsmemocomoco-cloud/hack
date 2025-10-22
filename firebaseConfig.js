// firebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyB0GnlnelQgUXjugL2vuv_5TuIAKE0wqFo",
  authDomain: "student-99d4a.firebaseapp.com",
  projectId: "student-99d4a",
  storageBucket: "student-99d4a.firebasestorage.app",
  messagingSenderId: "705965054203",
  appId: "1:705965054203:web:cdecb772bb7d0d1a62f85e",
  measurementId: "G-GJ0WCW81QD"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
