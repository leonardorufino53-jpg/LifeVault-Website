
import { auth, db } from './firebase-init.js';

import {
  doc,
  setDoc,
  getDoc
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

export async function saveLifeVaultData(data) {
  const user = auth.currentUser;

  if (!user) {
    throw new Error('Please sign in first.');
  }

  const dataRef = doc(db, 'users', user.uid, 'lifevault', 'data');

  await setDoc(dataRef, {
    ...data,
    updatedAt: new Date().toISOString()
  }, { merge: true });
}

export async function loadLifeVaultData() {
  const user = auth.currentUser;

  if (!user) {
    throw new Error('Please sign in first.');
  }

  const dataRef = doc(db, 'users', user.uid, 'lifevault', 'data');
  const snapshot = await getDoc(dataRef);

  return snapshot.exists() ? snapshot.data() : null;
}
