import { db } from "./firebase.js";
import { doc, onSnapshot } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const show = (id, value) => { document.getElementById(id).textContent = value; };
onSnapshot(doc(db, "stats", "site"), snap => {
  const data = snap.data() || {};
  show("totalLogins", (data.logins || 0).toLocaleString("en-IN"));
  show("totalUsers", (data.users || 0).toLocaleString("en-IN"));
}, error => {
  console.warn("Counter unavailable:", error.code);
  show("totalLogins", "—"); show("totalUsers", "—");
});
