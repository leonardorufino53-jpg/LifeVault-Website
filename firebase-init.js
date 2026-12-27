
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';

import { getAuth } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';

import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyAqnIayEjutx8rNXlbcY8tnSFRVJhTRAb0',
  authDomain: 'lifevault-33586.firebaseapp.com',
  projectId: 'lifevault-33586',
  storageBucket: 'lifevault-33586.firebasestorage.app',
  messagingSenderId: '743133525129',
  appId: '1:743133525129:web:58fadf3d1295464b4ec258',
  measurementId: 'G-G3H5JB5RTM'
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
