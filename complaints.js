import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { 
  getAuth, 
  onAuthStateChanged, 
  signOut 
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { 
  getFirestore, 
  addDoc, 
  collection, 
  getDocs,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyB0GnlnelQgUXjugL2vuv_5TuIAKE0wqFo",
  authDomain: "student-99d4a.firebaseapp.com",
  projectId: "student-99d4a",
  storageBucket: "student-99d4a.firebasestorage.app",
  messagingSenderId: "705965054203",
  appId: "1:705965054203:web:cdecb772bb7d0d1a62f85e",
  measurementId: "G-GJ0WCW81QD"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Elements
const welcomeUser = document.getElementById('welcomeUser');
const logoutBtn = document.getElementById('logoutBtn');
const complaintForm = document.getElementById('complaintForm');
const complaintsTable = document.getElementById('complaintsTable').querySelector('tbody');
const message = document.getElementById('message');

let currentUser = null;

// Check auth
onAuthStateChanged(auth, async (user) => {
  if (user) {
    currentUser = user;
    welcomeUser.textContent = `Welcome, ${user.displayName || user.email}`;
    loadComplaints();
  } else {
    window.location.href = "index.html";
  }
});

// Logout
logoutBtn.addEventListener('click', async () => {
  await signOut(auth);
  window.location.href = "login.html";
});

// Submit complaint
complaintForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('studentName').value.trim();
  const department = document.getElementById('studentDept').value.trim();
  const title = document.getElementById('issueTitle').value.trim();
  const description = document.getElementById('issueDescription').value.trim();

  if (!name || !department || !title || !description) {
    message.style.color = "red";
    message.textContent = "⚠️ Please fill in all fields.";
    return;
  }

  try {
    await addDoc(collection(db, "complaints"), {
      uid: currentUser.uid,
      name,
      department,
      title,
      description,
      status: "Pending",
      date: new Date().toISOString()
    });
    message.style.color = "white";
    message.textContent = "✅ Complaint submitted successfully!";
    complaintForm.reset();
    loadComplaints();
  } catch (err) {
    message.style.color = "red";
    message.textContent = `❌ ${err.message}`;
  }
});

// Load complaints
async function loadComplaints() {
  complaintsTable.innerHTML = "";
  try {
    const snapshot = await getDocs(collection(db, "complaints"));
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      if (data.uid === currentUser.uid) {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${data.name}</td>
          <td>${data.department}</td>
          <td>${data.title}</td>
          <td>${data.description}</td>
          <td>
            <select data-docid="${docSnap.id}" class="statusSelect">
              <option value="Pending" ${data.status === "Pending" ? "selected" : ""}>Pending</option>
              <option value="Resolved" ${data.status === "Resolved" ? "selected" : ""}>Resolved</option>
            </select>
          </td>
        `;
        complaintsTable.appendChild(row);
      }
    });

    // Add event listeners for status change
    document.querySelectorAll('.statusSelect').forEach(select => {
      select.addEventListener('change', async (e) => {
        const docId = e.target.getAttribute('data-docid');
        const newStatus = e.target.value;
        try {
          await updateDoc(doc(db, "complaints", docId), { status: newStatus });
          message.style.color = "white";
          message.textContent = `✅ Status updated to ${newStatus}`;
        } catch (err) {
          message.style.color = "red";
          message.textContent = `❌ ${err.message}`;
        }
      });
    });

  } catch (err) {
    message.style.color = "red";
    message.textContent = `⚠️ ${err.message}`;
  }
}




document.getElementById('searchBtn').addEventListener('click', () => {
  const input = document.getElementById('searchInput').value.toLowerCase();
  const rows = document.querySelectorAll('#complaintsTable tbody tr');

  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    row.style.display = text.includes(input) ? '' : 'none';
  });
});
