import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth.js";

/**
 * Layout-route guard for private patient pages. While Firebase is still
 * deciding who is signed in it shows a loading status (no redirect). A guest
 * is sent to /login, with the requested location kept in router state so the
 * login page can return them afterwards.
 *
 * This only controls what the UI shows. It is NOT security: data stored in
 * the browser is not protected by it, and `profile.role` is deliberately
 * never used here.
 */
function RequireAuth() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-[50vh] items-center justify-center px-6 text-sm text-slate-600"
      >
        Checking your session…
      </div>
    );
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: {
            pathname: location.pathname,
            search: location.search,
            hash: location.hash,
          },
        }}
      />
    );
  }

  return <Outlet />;
}

export default RequireAuth;
