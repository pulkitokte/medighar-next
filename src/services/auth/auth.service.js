import {
  firebaseConfigProblem,
  isFirebaseConfigured,
} from "@/services/firebase/firebase.client.js";
import {
  createAccount,
  signInAccount,
  signOutAccount,
  subscribeToAuthState,
  updateAccountDisplayName,
} from "@/services/auth/auth.repository.js";
import {
  createUserProfile,
  getUserProfile,
  subscribeToUserProfile,
} from "@/services/auth/userProfile.repository.js";

export { firebaseConfigProblem, isFirebaseConfigured };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const MAX_NAME_LENGTH = 80;

const AUTH_ERROR_MESSAGES = {
  "auth/invalid-credential": "Email or password is incorrect.",
  "auth/wrong-password": "Email or password is incorrect.",
  "auth/user-not-found": "Email or password is incorrect.",
  "auth/invalid-email": "Enter a valid email address.",
  "auth/email-already-in-use": "An account with this email already exists.",
  "auth/weak-password": `Choose a password with at least ${MIN_PASSWORD_LENGTH} characters.`,
  "auth/too-many-requests":
    "Too many attempts. Please wait a moment and try again.",
  "auth/network-request-failed":
    "Network problem. Check your connection and try again.",
  "auth/user-disabled": "This account has been disabled.",
  "auth/operation-not-allowed":
    "Email sign-in is not enabled for this project.",
};

const PROFILE_SAVE_ERROR =
  "We couldn't save your profile. Check your connection and try again.";

/**
 * Maps a Firebase auth error to a readable message.
 * @param {unknown} error
 * @returns {string}
 */
export function mapAuthError(error) {
  return (
    AUTH_ERROR_MESSAGES[error?.code] ??
    "Something went wrong. Please try again."
  );
}

function notConfigured() {
  return { success: false, error: firebaseConfigProblem };
}

export function validateLogin(values = {}) {
  const errors = {};

  if (!values.email || !values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  }

  return { errors, isValid: Object.keys(errors).length === 0 };
}

export function validateRegistration(values = {}) {
  const errors = {};

  if (!values.displayName || !values.displayName.trim()) {
    errors.displayName = "Your name is required.";
  } else if (values.displayName.trim().length > MAX_NAME_LENGTH) {
    errors.displayName = `Name must be ${MAX_NAME_LENGTH} characters or fewer.`;
  }

  if (!values.email || !values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  } else if (values.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  }

  if (values.password && values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return { errors, isValid: Object.keys(errors).length === 0 };
}

/**
 * Registers a PATIENT account. Public registration can never create any
 * other role. If the account is created but the profile cannot be saved,
 * the result is { success: true, partial: true, warning } so the UI can
 * state that plainly and offer the recovery action.
 * @param {{ displayName: string, email: string, password: string, confirmPassword: string }} values
 */
export async function registerPatient(values) {
  if (!isFirebaseConfigured) return notConfigured();

  const { errors, isValid } = validateRegistration(values);
  if (!isValid) return { success: false, errors };

  const displayName = values.displayName.trim();

  try {
    const user = await createAccount(values.email.trim(), values.password);

    try {
      await updateAccountDisplayName(user, displayName);
      await createUserProfile(user.uid, { email: user.email, displayName });
    } catch {
      return {
        success: true,
        partial: true,
        warning:
          "Your account was created, but your profile could not be saved yet.",
      };
    }

    return { success: true };
  } catch (error) {
    return { success: false, error: mapAuthError(error) };
  }
}

/**
 * Creates the signed-in user's PATIENT profile only if none exists. An
 * existing profile is never overwritten.
 * @param {{ uid: string, email: string, displayName?: string } | null} user
 */
export async function completeUserProfile(user) {
  if (!isFirebaseConfigured) return notConfigured();
  if (!user) return { success: false, error: "Please sign in first." };

  try {
    const existing = await getUserProfile(user.uid);

    if (!existing) {
      await createUserProfile(user.uid, {
        email: user.email,
        displayName: user.displayName ?? "",
      });
    }

    return { success: true };
  } catch {
    return { success: false, error: PROFILE_SAVE_ERROR };
  }
}

/**
 * Signs in. If the account has no profile document yet, a patient profile
 * is created (best-effort); otherwise the profile is left untouched. If the
 * profile cannot be created, the user stays signed in and the recovery
 * notice offers a retry.
 * @param {{ email: string, password: string }} values
 */
export async function loginUser(values) {
  if (!isFirebaseConfigured) return notConfigured();

  const { errors, isValid } = validateLogin(values);
  if (!isValid) return { success: false, errors };

  try {
    const user = await signInAccount(values.email.trim(), values.password);

    await completeUserProfile({
      uid: user.uid,
      email: user.email ?? "",
      displayName: user.displayName ?? "",
    });

    return { success: true };
  } catch (error) {
    return { success: false, error: mapAuthError(error) };
  }
}

export async function logoutUser() {
  if (!isFirebaseConfigured) return notConfigured();

  try {
    await signOutAccount();
    return { success: true };
  } catch (error) {
    return { success: false, error: mapAuthError(error) };
  }
}

/**
 * Observes the signed-in user as a plain object ({ uid, email,
 * displayName }) or null. Returns an unsubscribe function.
 * @param {(user: { uid: string, email: string, displayName: string } | null) => void} callback
 * @returns {() => void}
 */
export function observeAuthState(callback) {
  return subscribeToAuthState(
    (user) =>
      callback(
        user
          ? {
              uid: user.uid,
              email: user.email ?? "",
              displayName: user.displayName ?? "",
            }
          : null,
      ),
    () => callback(null),
  );
}

/**
 * Observes one account profile. Returns an unsubscribe function.
 * @param {string} uid
 * @param {(profile: object|null) => void} onProfile
 * @param {(error: Error) => void} onError
 * @returns {() => void}
 */
export function observeUserProfile(uid, onProfile, onError) {
  return subscribeToUserProfile(uid, onProfile, onError);
}
