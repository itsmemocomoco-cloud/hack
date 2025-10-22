import { app, auth } from "./firebaseConfig.js";
import { 
  signInWithEmailAndPassword, 
  onAuthStateChanged 
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const loginForm = document.getElementById("loginForm");
const messageDiv = document.getElementById("message");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    messageDiv.style.color = "green";
    messageDiv.textContent = "✅ Login successful! Redirecting...";
    setTimeout(() => {
      window.location.href = "complaints.html";
    }, 1500);
  } catch (error) {
    messageDiv.style.color = "red";
    messageDiv.textContent = `❌ ${error.message}`;
  }
});

// Redirect if already logged in
onAuthStateChanged(auth, (user) => {
  if (user) {
    window.location.href = "complaints.html";
  }
});
