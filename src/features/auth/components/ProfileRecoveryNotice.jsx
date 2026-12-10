import { useState } from "react";
import Button from "@/shared/components/ui/Button.jsx";
import { useAuth } from "@/hooks/useAuth.js";

/**
 * Shown to a signed-in user whose account profile document is missing (for
 * example, registration succeeded but the profile write failed), or whose
 * profile could not be loaded. Offers a safe recovery that only creates a
 * PATIENT profile and never overwrites an existing one.
 */
function ProfileRecoveryNotice() {
  const { profileMissing, profileError, completeProfile } = useAuth();
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");

  if (!profileMissing && !profileError) return null;

  const handleComplete = async () => {
    setWorking(true);
    setError("");

    const result = await completeProfile();

    setWorking(false);

    if (!result.success) {
      setError(result.error ?? "Something went wrong. Please try again.");
    }
  };

  if (profileError && !profileMissing) {
    return (
      <p
        role="alert"
        className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800"
      >
        We couldn&rsquo;t load your profile. Check your connection and try
        again.
      </p>
    );
  }

  return (
    <div
      role="alert"
      className="flex flex-col gap-3 rounded-lg bg-amber-50 p-4 text-left text-sm text-amber-900"
    >
      <p>
        Your account exists, but your profile isn&rsquo;t finished yet. Finish
        setting it up to continue.
      </p>
      {error && <p className="text-red-700">{error}</p>}
      <Button
        size="sm"
        onClick={handleComplete}
        loading={working}
        className="self-start rounded-full bg-teal-700 hover:bg-teal-800"
      >
        Finish setting up
      </Button>
    </div>
  );
}

export default ProfileRecoveryNotice;
