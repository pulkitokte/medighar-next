import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import Button from "@/shared/components/ui/Button.jsx";
import AuthLayout from "@/features/auth/components/AuthLayout.jsx";
import AuthField from "@/features/auth/components/AuthField.jsx";
import ProfileRecoveryNotice from "@/features/auth/components/ProfileRecoveryNotice.jsx";
import { useAuth } from "@/hooks/useAuth.js";
import { getSafeRedirectPath } from "@/services/auth/redirect.js";

function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    configured,
    configProblem,
    user,
    loading,
    login,
    logout,
    profileLoading,
    profileMissing,
    profileError,
  } = useAuth();

  const destination = getSafeRedirectPath(location.state?.from);

  const [values, setValues] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [redirectOnAuth, setRedirectOnAuth] = useState(false);

  const updateField = (field, value) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSubmitting(true);
    setFormError("");
    setErrors({});

    try {
      const result = await login(values);

      if (!result.success) {
        setErrors(result.errors ?? {});
        setFormError(result.error ?? "");
        return;
      }

      setRedirectOnAuth(true);
    } catch {
      setFormError("Unable to sign in right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    setSubmitting(true);
    setFormError("");

    try {
      await logout();
      setRedirectOnAuth(false);
    } catch {
      setFormError("Unable to sign out right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <AuthLayout title="Sign in">
        <p
          role="status"
          aria-live="polite"
          className="text-center text-sm text-slate-600"
        >
          Checking your session…
        </p>
      </AuthLayout>
    );
  }

  if (user && redirectOnAuth && profileLoading) {
    return (
      <AuthLayout title="Sign in">
        <p
          role="status"
          aria-live="polite"
          className="text-center text-sm text-slate-600"
        >
          Checking your profile…
        </p>
      </AuthLayout>
    );
  }

  if (user && redirectOnAuth && !profileMissing && !profileError) {
    return <Navigate to={destination} replace />;
  }

  if (user) {
    return (
      <AuthLayout title="You're signed in">
        <div className="flex flex-col gap-5 text-center">
          <p className="text-sm text-slate-600">
            Signed in as{" "}
            <span className="font-medium text-slate-900">
              {user.displayName || user.email}
            </span>
          </p>

          <ProfileRecoveryNotice />

          {formError && (
            <p role="alert" className="text-sm text-red-600">
              {formError}
            </p>
          )}

          <div className="flex flex-wrap justify-center gap-3">
            <Button
              onClick={() => navigate(destination, { replace: true })}
              className="rounded-full bg-teal-700 hover:bg-teal-800"
            >
              Continue to Medighar
            </Button>

            <Button
              variant="outline"
              onClick={handleLogout}
              loading={submitting}
              className="rounded-full"
            >
              Sign out
            </Button>
          </div>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Sign in"
      subtitle="Sign in to your Medighar patient account."
    >
      {!configured && (
        <p
          role="alert"
          className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800"
        >
          {configProblem}
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <AuthField
          id="login-email"
          label="Email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(value) => updateField("email", value)}
          error={errors.email}
          disabled={!configured || submitting}
        />

        <AuthField
          id="login-password"
          label="Password"
          type="password"
          autoComplete="current-password"
          value={values.password}
          onChange={(value) => updateField("password", value)}
          error={errors.password}
          disabled={!configured || submitting}
        />

        {formError && (
          <p role="alert" className="text-sm text-red-600">
            {formError}
          </p>
        )}

        <Button
          type="submit"
          fullWidth
          loading={submitting}
          disabled={!configured || submitting}
          className="rounded-full bg-teal-700 hover:bg-teal-800"
        >
          Sign in
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-600">
        New to Medighar?{" "}
        <Link
          to="/register"
          className="font-medium text-teal-700 underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}

export default LoginPage;
