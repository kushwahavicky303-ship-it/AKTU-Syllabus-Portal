import { auth } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

onAuthStateChanged(auth, user => {
  document.getElementById("loginNav").hidden = !!user;
  document.getElementById("logoutNav").hidden = !user;
});
document.getElementById("logoutBtn").addEventListener("click", async () => {
  try {
    await signOut(auth);
    location.href = new URL("../index.html", import.meta.url).href;
  } catch (error) { alert("Logout failed: " + error.message); }
});
