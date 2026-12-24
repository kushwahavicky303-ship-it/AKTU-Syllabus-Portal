import { db } from "./firebase.js";
import { doc, writeBatch, increment } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// kind: "logins" or "users". A failure never blocks sign-in.
export async function countSafely(kind, user) {
  try {
    const batch = writeBatch(db);
    if (kind === "logins") {
      const { claims } = await user.getIdTokenResult();
      batch.set(doc(db, "users", user.uid), { countedAuthTime: Number(claims.auth_time) }, { merge: true });
    } else {
      batch.set(doc(db, "users", user.uid), { counted: true }, { merge: true });
    }
    batch.set(doc(db, "stats", "site"), { [kind]: increment(1) }, { merge: true });
    await Promise.race([batch.commit(), new Promise((_, no) => setTimeout(() => no(new Error("timeout")), 4000))]);
  } catch (error) { console.warn("Counter not updated:", error.message); }
}
