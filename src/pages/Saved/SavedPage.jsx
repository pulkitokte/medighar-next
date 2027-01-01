import { Bookmark, Stethoscope, Pill, Activity, Store } from "lucide-react";
import Section from "@/shared/components/ui/Section.jsx";
import Container from "@/shared/components/ui/Container.jsx";
import PageHeading from "@/shared/components/ui/PageHeading.jsx";
import DoctorGrid from "@/features/doctors/components/DoctorGrid.jsx";
import MedicineGrid from "@/features/medicine/components/MedicineGrid.jsx";
import DiseaseGrid from "@/features/diseases/components/DiseaseGrid.jsx";
import PharmacyGrid from "@/features/pharmacy/components/PharmacyGrid.jsx";
import { useSavedItems } from "@/hooks/useSavedItems.js";

function itemsLabel(count) {
  return `${count} ${count === 1 ? "item" : "items"}`;
}

/** Calm empty panel for a section that has nothing saved (icon and text). */
function EmptySectionPanel({ icon: Icon, message }) {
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

function SavedSection({
  id,
  icon: Icon,
  title,
  items,
  emptyMessage,
  renderGrid,
}) {
  const headingId = `${id}-heading`;

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-4">
      <h2
        id={headingId}
        className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-base font-semibold text-slate-900 sm:text-lg"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 ring-1 ring-inset ring-emerald-100">
          <Icon className="h-4 w-4 text-emerald-700" aria-hidden="true" />
        </span>
        {title}
        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800 ring-1 ring-inset ring-emerald-100">
          {itemsLabel(items.length)}
        </span>
      </h2>

      {items.length === 0 ? (
        <EmptySectionPanel icon={Icon} message={emptyMessage} />
      ) : (
        renderGrid(items)
      )}
    </section>
  );
}

function SavedPage() {
  const {
    savedDoctors,
    savedMedicines,
    savedDiseases,
    savedPharmacies,
    totalCount,
  } = useSavedItems();

  return (
    <Section
      paddingY="py-10 sm:py-14"
      className="bg-gradient-to-b from-emerald-50/40 via-white to-white"
    >
      <Container className="flex flex-col gap-8 sm:gap-10">
        <div className="flex flex-col items-center gap-4">
          <PageHeading
            title="Saved"
            subtitle="Doctors, medicines, diseases and pharmacies you've bookmarked for later."
            center
          />
          {totalCount > 0 && (
            <p className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-sm font-medium text-emerald-800 ring-1 ring-inset ring-emerald-100">
              <Bookmark className="h-4 w-4" aria-hidden="true" />
              {itemsLabel(totalCount)} saved
            </p>
          )}
        </div>

        {totalCount === 0 ? (
          <div
            role="status"
            className="mx-auto flex w-full max-w-xl flex-col items-center gap-5 rounded-3xl border border-emerald-100 bg-white px-6 py-12 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-16px_rgba(15,23,42,0.12)] sm:py-14"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 ring-1 ring-inset ring-emerald-100">
              <Bookmark
                className="h-8 w-8 text-emerald-700"
                aria-hidden="true"
              />
            </span>
            <div className="flex flex-col items-center gap-1.5">
              <p className="text-base font-semibold text-slate-900 sm:text-lg">
                Nothing saved yet.
              </p>
              <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                Tap the bookmark icon on any doctor, medicine, disease or
                pharmacy to save it here.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-10 sm:gap-12">
            <SavedSection
              id="saved-doctors"
              icon={Stethoscope}
              title="Saved Doctors"
              items={savedDoctors}
              emptyMessage="No saved doctors yet."
              renderGrid={(doctors) => <DoctorGrid doctors={doctors} />}
            />
            <SavedSection
              id="saved-medicines"
              icon={Pill}
              title="Saved Medicines"
              items={savedMedicines}
              emptyMessage="No saved medicines yet."
              renderGrid={(medicines) => <MedicineGrid medicines={medicines} />}
            />
            <SavedSection
              id="saved-diseases"
              icon={Activity}
              title="Saved Diseases"
              items={savedDiseases}
              emptyMessage="No saved diseases yet."
              renderGrid={(diseases) => <DiseaseGrid diseases={diseases} />}
            />
            <SavedSection
              id="saved-pharmacies"
              icon={Store}
              title="Saved Pharmacies"
              items={savedPharmacies}
              emptyMessage="No saved pharmacies yet."
              renderGrid={(pharmacies) => (
                <PharmacyGrid pharmacies={pharmacies} />
              )}
            />
          </div>
        )}
      </Container>
    </Section>
  );
}

export default SavedPage;
