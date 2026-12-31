import { Sparkles, X } from "lucide-react";

/**
 * A single, dismissible first-visit orientation card. Used only on the
 * Dashboard. It shares the soft emerald card language of the "Suggested for
 * You" cards (a rounded surface with an emerald accent icon). Dismissal is
 * permanent, mirroring how every other one-time notice in this app behaves
 * — there is no snooze state.
 * @param {{ onDismiss: () => void }} props
 */
function WelcomeCard({ onDismiss }) {
  return (
    <div className="relative flex items-start gap-4 rounded-3xl border border-emerald-100 bg-emerald-50/60 p-5 sm:p-6">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100">
        <Sparkles className="h-5 w-5 text-emerald-700" aria-hidden="true" />
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-1 pr-8">
        <h2 className="text-base font-semibold text-slate-900">
          Welcome to Medighar
        </h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Everything about your health lives here — appointments, records,
          reminders, and more. Press{" "}
          <span className="font-medium text-slate-700">Ctrl/Cmd + K</span>{" "}
          anytime to search across all of it, or start with the checklist below
          to set a few things up.
        </p>
      </div>

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss welcome message"
        className="absolute right-4 top-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors duration-200 hover:bg-emerald-100 hover:text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

export default WelcomeCard;