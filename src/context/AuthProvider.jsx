import { useCallback, useEffect, useMemo, useState } from "react";
import { AuthContext } from "@/context/authContext.js";
import {
  completeUserProfile,
  firebaseConfigProblem,
  isFirebaseConfigured,
  loginUser,
  logoutUser,
  observeAuthState,
  observeUserProfile,
  registerPatient,
} from "@/services/auth/auth.service.js";

/**
 * Holds the single Firebase auth listener (and the signed-in user's
 * profile listener) for the whole app. The role exposed here comes from
 * the profile document and is for DISPLAY ONLY — it is not authorization.
 */
function AuthProvider({ children }) {
  const [authState, setAuthState] = useState(() => ({
    user: null,
    loading: isFirebaseConfigured,
  }));
  const [profileState, setProfileState] = useState({
    uid: null,
    profile: null,
    error: null,
  });

  useEffect(() => {
    if (!isFirebaseConfigured) return undefined;

    return observeAuthState((user) => setAuthState({ user, loading: false }));
  }, []);

  const user = authState.user;
  const uid = user?.uid ?? null;

  useEffect(() => {
    if (!uid) return undefined;

    return observeUserProfile(
      uid,
      (profile) => setProfileState({ uid, profile, error: null }),
      (error) => setProfileState({ uid, profile: null, error }),
    );
  }, [uid]);

  const profileLoaded = uid !== null && profileState.uid === uid;
  const profile = profileLoaded ? profileState.profile : null;
  const profileError = profileLoaded ? profileState.error : null;
  const profileMissing = profileLoaded && profile === null && !profileError;

  const completeProfile = useCallback(() => completeUserProfile(user), [user]);

  const value = useMemo(
    () => ({
      configured: isFirebaseConfigured,
      configProblem: firebaseConfigProblem,
      user,
      loading: authState.loading,
      profile,
      role: profile?.role ?? null,
      profileLoading: uid !== null && !profileLoaded,
      profileMissing,
      profileError,
      register: registerPatient,
      login: loginUser,
      logout: logoutUser,
      completeProfile,
    }),
    [
      authState.loading,
      completeProfile,
      profile,
      profileError,
      profileLoaded,
      profileMissing,
      uid,
      user,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
