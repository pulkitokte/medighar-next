/**
 * Account roles. Only PATIENT can be assigned by public registration.
 * DOCTOR and PHARMACY exist for future use and must only ever be granted
 * through a trusted path (Firebase Admin SDK or the project owner), never
 * from client code. A role read in the browser is for display only and is
 * NOT authorization.
 */
export const ROLES = {
  PATIENT: "patient",
  DOCTOR: "doctor",
  PHARMACY: "pharmacy",
};

const KNOWN_ROLES = new Set(Object.values(ROLES));

/**
 * Returns the role if it is a known value, otherwise null.
 * @param {unknown} role
 * @returns {string|null}
 */
export function normalizeRole(role) {
  return typeof role === "string" && KNOWN_ROLES.has(role) ? role : null;
}
