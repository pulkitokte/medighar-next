import { useNavigate } from "react-router-dom";
import {
  Bookmark,
  History,
  CalendarClock,
  Bell,
  BellRing,
  FileText,
  ChevronRight,
  Stethoscope,
  Pill,
  Activity,
  Store,
  IdCard,
  Users,
  CheckCircle2,
  Circle,
  Sparkles,
  ListChecks,
  HeartPulse,
  Zap,
} from "lucide-react";
import { cn } from "@/shared/lib/cn.js";
import Section from "@/shared/components/ui/Section.jsx";
import Container from "@/shared/components/ui/Container.jsx";
import PageHeading from "@/shared/components/ui/PageHeading.jsx";
import Button from "@/shared/components/ui/Button.jsx";
import SearchHint from "@/shared/components/ui/SearchHint.jsx";
import WelcomeCard from "@/shared/components/ui/WelcomeCard.jsx";
import { useDashboard } from "@/hooks/useDashboard.js";
import { useFirstVisit } from "@/hooks/useFirstVisit.js";

/**
 * Icon-tile tones. "mint" is the Dashboard's own muted emerald and is used
 * for everything that has no module identity (overview, quick actions,
 * panel rows, headings). The other four are the module colours (doctors,
 * medicines, diseases, pharmacy) and are used only where an item belongs to
 * one of those modules (Saved Items, Recently Viewed). Every class is a
 * complete literal so Tailwind can generate it.
 */
const TONE_STYLES = {
  mint: {
    iconBg: "bg-emerald-50 ring-1 ring-inset ring-emerald-100",
    icon: "text-emerald-700",
    hoverBorder: "hover:border-emerald-200",
  },
  sky: {
    iconBg: "bg-sky-50 ring-1 ring-inset ring-sky-100",
    icon: "text-sky-700",
    hoverBorder: "hover:border-sky-200",
  },
  pista: {
    iconBg: "bg-lime-50 ring-1 ring-inset ring-lime-100",
    icon: "text-lime-800",
    hoverBorder: "hover:border-lime-200",
  },
  apricot: {
    iconBg: "bg-orange-50 ring-1 ring-inset ring-orange-100",
    icon: "text-orange-700",
    hoverBorder: "hover:border-orange-200",
  },
  lavender: {
    iconBg: "bg-violet-50 ring-1 ring-inset ring-violet-100",
    icon: "text-violet-700",
    hoverBorder: "hover:border-violet-200",
  },
};

const SETUP_ITEM_ICONS = {
  "medical-profile": IdCard,
  family: Users,
  appointment: CalendarClock,
  reminder: Bell,
  record: FileText,
  saved: Bookmark,
};

const ENTRY_ICONS = {
  doctor: Stethoscope,
  medicine: Pill,
  disease: Activity,
  pharmacy: Store,
};

const ENTRY_TONES = {
  doctor: "sky",
  medicine: "pista",
  disease: "apricot",
  pharmacy: "lavender",
};

// One surface recipe for every Dashboard card.
const CARD_SURFACE =
  "rounded-3xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-16px_rgba(15,23,42,0.12)]";

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

// Interactive tiles: border and shadow change on hover, with a tiny lift
// that is switched off for the in-app reduced-motion preference (the OS
// preference is covered by motion-safe).
const TILE_HOVER =
  "transition-[transform,box-shadow,border-color] duration-200 hover:shadow-[0_20px_40px_-16px_rgba(15,23,42,0.16)] motion-safe:hover:-translate-y-0.5 [:root[data-reduced-motion=true]_&]:hover:translate-y-0";

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(timestamp) {
  return new Date(timestamp).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

/** One heading style for every Dashboard section. */
function SectionTitle({ icon: Icon, children }) {
  return (
    <h2 className="flex items-center gap-2.5 text-base font-semibold text-slate-900">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 ring-1 ring-inset ring-emerald-100">
        <Icon className="h-4 w-4 text-emerald-700" aria-hidden="true" />
      </span>
      {children}
    </h2>
  );
}

function EmptyPanel({ icon: Icon, message }) {
  return (
    <div
      role="status"
      className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-6 py-8 text-center"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white ring-1 ring-inset ring-slate-200">
        <Icon className="h-5 w-5 text-slate-400" aria-hidden="true" />
      </span>
      <p className="text-sm text-slate-600">{message}</p>
    </div>
  );
}

function StatTile({ icon: Icon, label, value, to, tone = "mint" }) {
  const navigate = useNavigate();
  const styles = TONE_STYLES[tone] ?? TONE_STYLES.mint;

  return (
    <button
      type="button"
      onClick={() => navigate(to)}
      aria-label={`${label}: ${value}. View details.`}
      className={cn(
        CARD_SURFACE,
        "flex h-full min-w-0 flex-col items-start gap-3 p-4 text-left sm:p-5",
        TILE_HOVER,
        FOCUS_RING,
        styles.hoverBorder,
      )}
    >
      <span
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-2xl",
          styles.iconBg,
        )}
      >
        <Icon className={cn("h-5 w-5", styles.icon)} aria-hidden="true" />
      </span>
      <span className="text-2xl font-semibold tracking-tight text-slate-900">
        {value}
      </span>
      <span className="break-words text-sm leading-snug text-slate-600">
        {label}
      </span>
    </button>
  );
}

function QuickActionCard({ action }) {
  const navigate = useNavigate();
  const Icon = action.icon;
  const styles = TONE_STYLES.mint;

  return (
    <button
      type="button"
      onClick={() => navigate(action.to)}
      className={cn(
        CARD_SURFACE,
        "flex h-full items-start gap-4 p-4 text-left sm:p-5",
        TILE_HOVER,
        FOCUS_RING,
        styles.hoverBorder,
      )}
    >
      <span
        className={cn(
          "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl",
          styles.iconBg,
        )}
      >
        <Icon className={cn("h-5 w-5", styles.icon)} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-slate-900">
          {action.label}
        </span>
        <span className="mt-0.5 block text-xs leading-relaxed text-slate-600">
          {action.description}
        </span>
      </span>
      <ChevronRight
        className="mt-1 h-4 w-4 shrink-0 text-slate-400"
        aria-hidden="true"
      />
    </button>
  );
}

function ListRow({
  icon: Icon,
  title,
  subtitle,
  to,
  actionLabel = "View",
  tone = "mint",
}) {
  const navigate = useNavigate();
  const styles = TONE_STYLES[tone] ?? TONE_STYLES.mint;

  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-4">
      <div className="flex min-w-0 items-center gap-3">
        <span
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
            styles.iconBg,
          )}
        >
          <Icon className={cn("h-5 w-5", styles.icon)} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="break-words text-sm font-medium leading-snug text-slate-900">
            {title}
          </p>
          {subtitle && (
            <p className="break-words text-xs leading-snug text-slate-600">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={() => navigate(to)}
        className={cn(
          "shrink-0 rounded-full border-slate-200 text-slate-700 hover:border-emerald-200 hover:bg-emerald-50",
          FOCUS_RING,
        )}
      >
        {actionLabel}
      </Button>
    </div>
  );
}

function DashboardSection({ title, icon, children }) {
  return (
    <section className="flex min-w-0 flex-col gap-4">
      <SectionTitle icon={icon}>{title}</SectionTitle>
      {children}
    </section>
  );
}

function TimelineRow({ event, isLast }) {
  const Icon = event.icon ?? History;

  return (
    <li className="relative flex gap-4 pb-5 last:pb-0">
      {!isLast && (
        <span
          aria-hidden="true"
          className="absolute left-[19px] top-10 h-[calc(100%-2.25rem)] w-px bg-slate-200"
        />
      )}
      <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-emerald-100 bg-emerald-50 shadow-sm">
        <Icon className="h-4 w-4 text-emerald-700" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="break-words text-sm text-slate-900">{event.message}</p>
        <time
          dateTime={new Date(event.timestamp).toISOString()}
          className="mt-1 block text-xs text-slate-500"
        >
          {formatDateTime(event.timestamp)}
        </time>
      </div>
    </li>
  );
}

function SetupProgressCard({ progress }) {
  return (
    <div className={cn(CARD_SURFACE, "flex flex-col gap-3 p-5 sm:p-6")}>
      <div className="flex items-center justify-between gap-3">
        <SectionTitle icon={Sparkles}>Health Setup Progress</SectionTitle>
        <span className="text-sm font-semibold text-emerald-700">
          {progress}%
        </span>
      </div>
      <div
        role="progressbar"
        aria-label="Health setup progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
      >
        <div
          className="h-full rounded-full bg-emerald-600 transition-all duration-500 motion-reduce:transition-none [:root[data-reduced-motion=true]_&]:transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-sm text-slate-600">
        Complete a few quick steps to get the most out of Medighar.
      </p>
    </div>
  );
}

function ChecklistItemRow({ item }) {
  const navigate = useNavigate();
  const Icon = SETUP_ITEM_ICONS[item.key] ?? FileText;

  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition-shadow duration-200 hover:shadow-md sm:p-4">
      <div className="flex min-w-0 items-center gap-3">
        {item.completed ? (
          <CheckCircle2
            className="h-5 w-5 shrink-0 text-emerald-600"
            aria-hidden="true"
          />
        ) : (
          <Circle
            className="h-5 w-5 shrink-0 text-slate-300"
            aria-hidden="true"
          />
        )}
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100">
          <Icon className="h-5 w-5 text-slate-500" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p
            className={cn(
              "break-words text-sm font-medium leading-snug",
              item.completed ? "text-slate-500 line-through" : "text-slate-900",
            )}
          >
            {item.label}
          </p>
          <p className="break-words text-xs leading-snug text-slate-600">
            {item.description}
          </p>
        </div>
      </div>

      {!item.completed && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate(item.to)}
          className={cn(
            "shrink-0 rounded-full border-slate-200 text-slate-700 hover:border-emerald-200 hover:bg-emerald-50",
            FOCUS_RING,
          )}
        >
          {item.ctaLabel}
        </Button>
      )}
    </div>
  );
}

function SuggestionCard({ suggestion }) {
  const navigate = useNavigate();
  const Icon = SETUP_ITEM_ICONS[suggestion.key] ?? FileText;

  return (
    <button
      type="button"
      onClick={() => navigate(suggestion.to)}
      className={cn(
        "flex h-full items-start gap-4 rounded-3xl border border-emerald-100 bg-emerald-50/50 p-4 text-left sm:p-5",
        "transition-[transform,box-shadow,border-color] duration-200 hover:border-emerald-200 hover:shadow-md motion-safe:hover:-translate-y-0.5 [:root[data-reduced-motion=true]_&]:hover:translate-y-0",
        FOCUS_RING,
      )}
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100">
        <Icon className="h-5 w-5 text-emerald-700" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-slate-900">
          {suggestion.label}
        </span>
        <span className="mt-0.5 block text-xs leading-relaxed text-slate-600">
          {suggestion.description}
        </span>
        <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-emerald-800">
          {suggestion.ctaLabel}
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}

function DashboardPage() {
  const {
    overview,
    saved,
    upcomingAppointments,
    activeReminders,
    recentRecords,
    recentEntries,
    timeline,
    quickActions,
    profileCompletion,
    familyMembers,
    recentNotifications,
    setupChecklist,
    setupProgress,
    smartSuggestions,
  } = useDashboard();

  const { hasSeenWelcome, dismiss } = useFirstVisit();

  return (
    <Section
      paddingY="py-10 sm:py-14"
      className="bg-gradient-to-b from-emerald-50/40 via-white to-white"
    >
      <Container className="flex flex-col gap-10 sm:gap-12">
        <PageHeading
          title="Dashboard"
          subtitle="A calm, complete view of your health activity — all in one place."
          center
        />

        <div className="flex flex-col gap-4">
          {!hasSeenWelcome && <WelcomeCard onDismiss={dismiss} />}

          <div className="flex justify-center">
            <SearchHint />
          </div>
        </div>

        {setupProgress < 100 && (
          <section aria-label="Health setup" className="flex flex-col gap-6">
            <SetupProgressCard progress={setupProgress} />

            {smartSuggestions.length > 0 && (
              <div className="flex flex-col gap-4">
                <SectionTitle icon={Sparkles}>Suggested for You</SectionTitle>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                  {smartSuggestions.map((suggestion) => (
                    <SuggestionCard
                      key={suggestion.key}
                      suggestion={suggestion}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-4">
              <SectionTitle icon={ListChecks}>Health Setup Checklist</SectionTitle>
              <div className="flex flex-col gap-3">
                {setupChecklist.map((item) => (
                  <ChecklistItemRow key={item.key} item={item} />
                ))}
              </div>
            </div>
          </section>
        )}

        <section aria-label="Health overview" className="flex flex-col gap-4">
          <SectionTitle icon={HeartPulse}>Health Overview</SectionTitle>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 xl:grid-cols-8">
            <StatTile
              icon={Bookmark}
              label="Saved Items"
              value={overview.savedCount}
              to="/saved"
            />
            <StatTile
              icon={History}
              label="Recently Viewed"
              value={overview.recentCount}
              to="/recent"
            />
            <StatTile
              icon={CalendarClock}
              label="Upcoming Appointments"
              value={overview.upcomingAppointmentsCount}
              to="/appointments"
            />
            <StatTile
              icon={Bell}
              label="Active Reminders"
              value={overview.activeRemindersCount}
              to="/reminders"
            />
            <StatTile
              icon={FileText}
              label="Medical Records"
              value={overview.recordsCount}
              to="/medical-records"
            />
            <StatTile
              icon={IdCard}
              label="Medical ID Complete"
              value={`${profileCompletion}%`}
              to="/medical-profile"
            />
            <StatTile
              icon={Users}
              label="Family Members"
              value={overview.familyMembersCount}
              to="/family"
            />
            <StatTile
              icon={BellRing}
              label="Unread Notifications"
              value={overview.unreadNotificationsCount}
              to="/notifications"
            />
          </div>
        </section>

        <section aria-label="Quick actions" className="flex flex-col gap-4">
          <SectionTitle icon={Zap}>Quick Actions</SectionTitle>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
            {quickActions.map((action) => (
              <QuickActionCard key={action.key} action={action} />
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-10">
          <DashboardSection title="Upcoming Appointments" icon={CalendarClock}>
            {upcomingAppointments.length === 0 ? (
              <EmptyPanel
                icon={CalendarClock}
                message="No upcoming appointments."
              />
            ) : (
              <div className="flex flex-col gap-3">
                {upcomingAppointments.map((appointment) => (
                  <ListRow
                    key={appointment.id}
                    icon={Stethoscope}
                    title={
                      appointment.doctor?.name ?? "Doctor no longer listed"
                    }
                    subtitle={`${formatDate(appointment.date)} · ${appointment.timeSlot}`}
                    to="/appointments"
                    actionLabel="Quick View"
                  />
                ))}
              </div>
            )}
          </DashboardSection>

          <DashboardSection title="Active Reminders" icon={Bell}>
            {activeReminders.length === 0 ? (
              <EmptyPanel icon={Bell} message="No active reminders." />
            ) : (
              <div className="flex flex-col gap-3">
                {activeReminders.map((reminder) => (
                  <ListRow
                    key={reminder.id}
                    icon={reminder.type === "medicine" ? Pill : CalendarClock}
                    title={
                      reminder.type === "medicine"
                        ? (reminder.medicine?.name ?? "Medicine reminder")
                        : (reminder.appointment?.doctor?.name ??
                          "Appointment reminder")
                    }
                    subtitle={
                      reminder.type === "medicine"
                        ? `${reminder.dosage} · ${reminder.frequency}`
                        : reminder.appointment
                          ? `${formatDate(reminder.appointment.date)} · ${reminder.appointment.timeSlot}`
                          : "Linked appointment unavailable"
                    }
                    to="/reminders"
                  />
                ))}
              </div>
            )}
          </DashboardSection>

          <DashboardSection title="Recent Medical Records" icon={FileText}>
            {recentRecords.length === 0 ? (
              <EmptyPanel icon={FileText} message="No medical records yet." />
            ) : (
              <div className="flex flex-col gap-3">
                {recentRecords.map((record) => (
                  <ListRow
                    key={record.id}
                    icon={FileText}
                    title={record.title}
                    subtitle={`${record.doctorName} · ${record.type} · ${formatDate(record.date)}`}
                    to="/medical-records"
                  />
                ))}
              </div>
            )}
          </DashboardSection>

          <DashboardSection title="Recently Viewed" icon={History}>
            {recentEntries.length === 0 ? (
              <EmptyPanel
                icon={History}
                message="No recently viewed items."
              />
            ) : (
              <div className="flex flex-col gap-3">
                {recentEntries.map((entry) => (
                  <ListRow
                    key={`${entry.type}-${entry.id}`}
                    icon={ENTRY_ICONS[entry.type] ?? History}
                    title={entry.entity?.name}
                    subtitle={
                      entry.type.charAt(0).toUpperCase() + entry.type.slice(1)
                    }
                    to={entry.to}
                    tone={ENTRY_TONES[entry.type] ?? "lavender"}
                  />
                ))}
              </div>
            )}
          </DashboardSection>

          <DashboardSection title="Recent Notifications" icon={BellRing}>
            {recentNotifications.length === 0 ? (
              <EmptyPanel icon={BellRing} message="No notifications yet." />
            ) : (
              <div className="flex flex-col gap-3">
                {recentNotifications.map((notification) => (
                  <ListRow
                    key={notification.id}
                    icon={notification.icon}
                    title={notification.title}
                    subtitle={notification.memberName}
                    to="/notifications"
                  />
                ))}
              </div>
            )}
          </DashboardSection>

          <DashboardSection title="Family" icon={Users}>
            {familyMembers.length === 0 ? (
              <EmptyPanel icon={Users} message="No family members yet." />
            ) : (
              <div className="flex flex-col gap-3">
                {familyMembers.map((member) => (
                  <ListRow
                    key={member.id}
                    icon={Users}
                    title={member.fullName}
                    subtitle={member.relationship}
                    to="/family"
                  />
                ))}
              </div>
            )}
          </DashboardSection>
        </div>

        <section aria-label="Saved items" className="flex flex-col gap-4">
          <SectionTitle icon={Bookmark}>Saved Items</SectionTitle>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <StatTile
              icon={Stethoscope}
              label="Doctors"
              value={saved.savedDoctors.length}
              to="/saved"
              tone="sky"
            />
            <StatTile
              icon={Pill}
              label="Medicines"
              value={saved.savedMedicines.length}
              to="/saved"
              tone="pista"
            />
            <StatTile
              icon={Activity}
              label="Diseases"
              value={saved.savedDiseases.length}
              to="/saved"
              tone="apricot"
            />
            <StatTile
              icon={Store}
              label="Pharmacies"
              value={saved.savedPharmacies.length}
              to="/saved"
              tone="lavender"
            />
          </div>
        </section>

        <section aria-label="Recent activity" className="flex flex-col gap-4">
          <SectionTitle icon={Activity}>Recent Activity</SectionTitle>
          {timeline.length === 0 ? (
            <EmptyPanel icon={Activity} message="No activity yet." />
          ) : (
            <ol className="flex flex-col">
              {timeline.map((event, index) => (
                <TimelineRow
                  key={event.id}
                  event={event}
                  isLast={index === timeline.length - 1}
                />
              ))}
            </ol>
          )}
        </section>
      </Container>
    </Section>
  );
}

export default DashboardPage;