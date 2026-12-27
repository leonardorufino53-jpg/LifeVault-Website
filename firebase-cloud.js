
import { getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  getFirestore,
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const app = getApp();
const auth = getAuth(app);
const db = getFirestore(app);

// Save data belonging to the currently signed-in user.
export async function saveLifeVaultData(data) {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please sign in first.");
  }

  const dataRef = doc(db, "users", user.uid, "lifevault", "data");

  await setDoc(dataRef, {
    ...data,
    updatedAt: new Date().toISOString()
  }, { merge: true });
}

// Load data belonging to the currently signed-in user.
export async function loadLifeVaultData() {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please sign in first.");
  }

  const dataRef = doc(db, "users", user.uid, "lifevault", "data");
  const snapshot = await getDoc(dataRef);

  return snapshot.exists() ? snapshot.data() : null;
}
