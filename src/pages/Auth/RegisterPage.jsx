import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "@/shared/components/ui/Button.jsx";
import AuthLayout from "@/features/auth/components/AuthLayout.jsx";
import AuthField from "@/features/auth/components/AuthField.jsx";
import ProfileRecoveryNotice from "@/features/auth/components/ProfileRecoveryNotice.jsx";
import { useAuth } from "@/hooks/useAuth.js";

const INITIAL_VALUES = {
  displayName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

function RegisterPage() {
  const navigate = useNavigate();
  const { configured, configProblem, user, loading, register } = useAuth();

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const updateField = (field, value) => {
    setValues((previous) => ({ ...previous, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setFormError("");

    const result = await register(values);

    setSubmitting(false);

    if (!result.success) {
      setErrors(result.errors ?? {});
      setFormError(result.error ?? "");
      return;
    }

    setErrors({});

    // A partially created account stays on this page; the recovery notice
    // below explains it and offers to finish the profile.
    if (!result.partial) {
      navigate("/home");
    }
  };

  if (loading) {
    return (
      <AuthLayout title="Create your account">
        <p role="status" className="text-center text-sm text-slate-600">
          Checking your session…
        </p>
      </AuthLayout>
    );
  }

  if (user) {
    return (
      <AuthLayout title="Account created">
        <div className="flex flex-col gap-5 text-center">
          <p className="text-sm text-slate-600">
            Signed in as{" "}
            <span className="font-medium text-slate-900">
              {user.displayName || user.email}
            </span>
          </p>

          <ProfileRecoveryNotice />

          <Button
            onClick={() => navigate("/home")}
            className="self-center rounded-full bg-teal-700 hover:bg-teal-800"
          >
            Continue to Medighar
          </Button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Accounts created here are patient accounts. Doctor and pharmacy access is not available through sign-up."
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
          id="register-name"
          label="Full name"
          autoComplete="name"
          value={values.displayName}
          onChange={(value) => updateField("displayName", value)}
          error={errors.displayName}
          disabled={!configured}
        />
        <AuthField
          id="register-email"
          label="Email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(value) => updateField("email", value)}
          error={errors.email}
          disabled={!configured}
        />
        <AuthField
          id="register-password"
          label="Password"
          type="password"
          autoComplete="new-password"
          value={values.password}
          onChange={(value) => updateField("password", value)}
          error={errors.password}
          disabled={!configured}
        />
        <AuthField
          id="register-confirm"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          value={values.confirmPassword}
          onChange={(value) => updateField("confirmPassword", value)}
          error={errors.confirmPassword}
          disabled={!configured}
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
          disabled={!configured}
          className="rounded-full bg-teal-700 hover:bg-teal-800"
        >
          Create account
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-medium text-teal-700 underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}

export default RegisterPage;
