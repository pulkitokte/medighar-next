import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { getFirebaseDb } from "@/services/firebase/firebase.client.js";
import { ROLES, normalizeRole } from "@/services/auth/roles.js";

const COLLECTION = "users";

function requireDb() {
  const db = getFirebaseDb();
  if (!db) throw new Error("Firestore is not configured.");
  return db;
}

function toProfile(snapshot) {
  if (!snapshot.exists()) return null;

  const data = snapshot.data();
  return {
    uid: data.uid ?? snapshot.id,
    email: data.email ?? "",
    displayName: data.displayName ?? "",
    role: normalizeRole(data.role),
  };
}

/**
 * Reads one account profile, or null when it does not exist.
 * @param {string} uid
 */
export async function getUserProfile(uid) {
  return toProfile(await getDoc(doc(requireDb(), COLLECTION, uid)));
}

/**
 * Creates the signed-in user's own profile. The role is ALWAYS "patient"
 * here; Firestore Rules also reject any other value on create.
 * @param {string} uid
 * @param {{ email: string, displayName?: string }} values
 */
export async function createUserProfile(uid, { email, displayName }) {
  const payload = {
    uid,
    email,
    role: ROLES.PATIENT,
    createdAt: serverTimestamp(),
  };

  if (typeof displayName === "string" && displayName.trim() !== "") {
    payload.displayName = displayName.trim();
  }

  await setDoc(doc(requireDb(), COLLECTION, uid), payload);
}

/**
 * Follows one account profile in real time. Returns an unsubscribe
 * function (a no-op when Firestore is not configured).
 * @param {string} uid
 * @param {(profile: object|null) => void} onProfile
 * @param {(error: Error) => void} [onError]
 * @returns {() => void}
 */
export function subscribeToUserProfile(uid, onProfile, onError) {
  const db = getFirebaseDb();
  if (!db) return () => {};

  return onSnapshot(
    doc(db, COLLECTION, uid),
    (snapshot) => onProfile(toProfile(snapshot)),
    onError,
  );
}
