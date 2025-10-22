import { app, auth } from "./firebaseConfig.js";
import { 
  createUserWithEmailAndPassword, 
  updateProfile,
  signOut
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const registerForm = document.getElementById("registerForm");
const messageDiv = document.getElementById("message");

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("registerName").value;
  const email = document.getElementById("registerEmail").value;
  const password = document.getElementById("registerPassword").value;

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName: name });

    messageDiv.style.color = "green";
    messageDiv.textContent = "✅ Registered successfully! Please log in.";

    // Sign out automatically to avoid redirect from auth state
    await signOut(auth);

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);

  } catch (error) {
    messageDiv.style.color = "red";
    messageDiv.textContent = `❌ ${error.message}`;
  }
});
