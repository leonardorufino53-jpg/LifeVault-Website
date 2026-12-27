
import { auth } from './firebase-init.js';

import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  sendPasswordResetEmail,
  onAuthStateChanged,
  signOut,
  updateProfile
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';

const googleProvider = new GoogleAuthProvider();
const $ = id => document.getElementById(id);
let mode = 'signin';

function message(text = '', isError = true) {
  $('authMessage').textContent = text;
  $('authMessage').style.color = isError ? 'var(--red)' : 'var(--green)';
}

function setMode(nextMode) {
  mode = nextMode;
  const creating = mode === 'signup';

  $('authHeading').textContent = creating
    ? 'Create your LifeVault account'
    : 'Sign in to LifeVault';

  $('authSubtitle').textContent = creating
    ? 'Start building a more intentional routine.'
    : 'Your goals and progress, all in one place.';

  $('authNameWrap').hidden = !creating;
  $('authName').required = creating;
  $('authPassword').autocomplete = creating
    ? 'new-password'
    : 'current-password';

  $('authSubmit').textContent = creating ? 'Create account' : 'Sign in';

  $('authSwitchText').textContent = creating
    ? 'Already have an account?'
    : 'New to LifeVault?';

  $('authSwitch').textContent = creating
    ? 'Sign in'
    : 'Create an account';

  $('forgotPassword').hidden = creating;
  message('');
}

$('authSwitch').addEventListener('click', () => {
  setMode(mode === 'signin' ? 'signup' : 'signin');
});

$('authForm').addEventListener('submit', async event => {
  event.preventDefault();

  const email = $('authEmail').value.trim();
  const password = $('authPassword').value;
  const button = $('authSubmit');

  button.disabled = true;
  message('');

  try {
    if (mode === 'signup') {
      const credential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const displayName = $('authName').value.trim();

      if (displayName) {
        await updateProfile(credential.user, { displayName });
      }
    } else {
      await signInWithEmailAndPassword(auth, email, password);
    }
  } catch (error) {
    message(readableError(error));
  } finally {
    button.disabled = false;
  }
});

$('googleSignIn').addEventListener('click', async () => {
  message('');

  try {
    await signInWithPopup(auth, googleProvider);
  } catch (error) {
    message(readableError(error));
  }
});

$('forgotPassword').addEventListener('click', async () => {
  const email = $('authEmail').value.trim();

  if (!email) {
    return message('Enter your email address first.');
  }

  try {
    await sendPasswordResetEmail(auth, email);
    message('Password reset email sent. Check your inbox.', false);
  } catch (error) {
    message(readableError(error));
  }
});

$('signOutButton').addEventListener('click', async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Sign-out failed:', error);
  }
});

onAuthStateChanged(auth, user => {
  $('authScreen').hidden = Boolean(user);
  $('appLayout').hidden = !user;

  $('signedInEmail').textContent = user
    ? (user.displayName || user.email || '')
    : '';

  if (!user) {
    $('authEmail').value = '';
    $('authPassword').value = '';
    setMode('signin');
  }
});

function readableError(error) {
  const errors = {
    'auth/email-already-in-use':
      'That email already has an account. Try signing in.',
    'auth/invalid-email':
      'Please enter a valid email address.',
    'auth/weak-password':
      'Choose a password with at least 6 characters.',
    'auth/invalid-credential':
      'Email or password is incorrect.',
    'auth/popup-closed-by-user':
      'Google sign-in was closed before finishing.',
    'auth/unauthorized-domain':
      'This website domain is not authorized in Firebase Authentication.'
  };

  return errors[error.code] || error.message || 'Something went wrong. Please try again.';
}
