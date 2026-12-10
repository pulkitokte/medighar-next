import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

/** The only Firebase project this build is allowed to talk to. */
export const EXPECTED_PROJECT_ID = "medighar-next";

const env = import.meta.env;

const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
};

const REQUIRED_ENV_KEYS = [
  ["VITE_FIREBASE_API_KEY", firebaseConfig.apiKey],
  ["VITE_FIREBASE_AUTH_DOMAIN", firebaseConfig.authDomain],
  ["VITE_FIREBASE_PROJECT_ID", firebaseConfig.projectId],
  ["VITE_FIREBASE_STORAGE_BUCKET", firebaseConfig.storageBucket],
  ["VITE_FIREBASE_MESSAGING_SENDER_ID", firebaseConfig.messagingSenderId],
  ["VITE_FIREBASE_APP_ID", firebaseConfig.appId],
];

function computeConfigProblem() {
  const missing = REQUIRED_ENV_KEYS.filter(
    ([, value]) => typeof value !== "string" || value.trim() === "",
  ).map(([key]) => key);

  if (missing.length > 0) {
    return `Sign-in is not configured yet. Missing: ${missing.join(", ")}. Add them to .env.local and restart the dev server.`;
  }

  if (firebaseConfig.projectId.trim() !== EXPECTED_PROJECT_ID) {
    return `Sign-in is pointed at the wrong Firebase project ("${firebaseConfig.projectId}"). Expected "${EXPECTED_PROJECT_ID}".`;
  }

  return null;
}

/** A human-readable reason Firebase cannot be used, or null when it can. */
export const firebaseConfigProblem = computeConfigProblem();

export const isFirebaseConfigured = firebaseConfigProblem === null;

let appInstance = null;

function getFirebaseApp() {
  if (!isFirebaseConfigured) return null;

  if (!appInstance) {
    appInstance =
      getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  }

  return appInstance;
}

/** @returns {import("firebase/auth").Auth | null} */
export function getFirebaseAuth() {
  const app = getFirebaseApp();
  return app ? getAuth(app) : null;
}

/** @returns {import("firebase/firestore").Firestore | null} */
export function getFirebaseDb() {
  const app = getFirebaseApp();
  return app ? getFirestore(app) : null;
}
