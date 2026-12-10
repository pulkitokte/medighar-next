import { useContext } from "react";
import { AuthContext } from "@/context/authContext.js";

/**
 * Current account state and auth actions. Must be used inside
 * <AuthProvider>. The returned `role` is display-only, not authorization.
 */
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside <AuthProvider>.");
  }

  return context;
}
