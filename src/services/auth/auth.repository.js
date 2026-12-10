import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { getFirebaseAuth } from "@/services/firebase/firebase.client.js";

function requireAuth() {
  const auth = getFirebaseAuth();
  if (!auth) throw new Error("Firebase Auth is not configured.");
  return auth;
}

/**
 * Creates an email/password account and returns the Firebase user.
 * @param {string} email
 * @param {string} password
 */
export async function createAccount(email, password) {
  const credential = await createUserWithEmailAndPassword(
    requireAuth(),
    email,
    password,
  );
  return credential.user;
}

/**
 * Signs in with email/password and returns the Firebase user.
 * @param {string} email
 * @param {string} password
 */
export async function signInAccount(email, password) {
  const credential = await signInWithEmailAndPassword(
    requireAuth(),
    email,
    password,
  );
  return credential.user;
}

export async function signOutAccount() {
  await signOut(requireAuth());
}

/**
 * Sets the display name on a Firebase user.
 * @param {import("firebase/auth").User} user
 * @param {string} displayName
 */
export async function updateAccountDisplayName(user, displayName) {
  await updateProfile(user, { displayName });
}

/**
 * Subscribes to Firebase auth-state changes. Returns an unsubscribe
 * function (a no-op when Firebase is not configured).
 * @param {(user: import("firebase/auth").User | null) => void} onUser
 * @param {(error: Error) => void} [onError]
 * @returns {() => void}
 */
export function subscribeToAuthState(onUser, onError) {
  const auth = getFirebaseAuth();
  if (!auth) return () => {};
  return onAuthStateChanged(auth, onUser, onError);
}
