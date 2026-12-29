import { Stethoscope, ShieldCheck } from "lucide-react";
import Section from "@/shared/components/ui/Section.jsx";
import Container from "@/shared/components/ui/Container.jsx";
import PageHeading from "@/shared/components/ui/PageHeading.jsx";
import Pagination from "@/shared/components/ui/Pagination.jsx";
import SearchHint from "@/shared/components/ui/SearchHint.jsx";
import DiscoveryHint from "@/shared/components/ui/DiscoveryHint.jsx";
import DoctorSearchBar from "@/features/doctors/components/DoctorSearchBar.jsx";
import DoctorFilters from "@/features/doctors/components/DoctorFilters.jsx";
import DoctorSort from "@/features/doctors/components/DoctorSort.jsx";
import DoctorGrid from "@/features/doctors/components/DoctorGrid.jsx";
import LoadingState from "@/shared/components/ui/LoadingState.jsx";
import ErrorState from "@/shared/components/ui/ErrorState.jsx";
import EmptyState from "@/shared/components/ui/EmptyState.jsx";
import { useDoctors } from "@/hooks/useDoctors.js";

function DoctorsPage() {
  const {
    paginatedDoctors,
    loading,
    error,
    refetch,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
    currentPage,
    setCurrentPage,
    totalPages,
  } = useDoctors();

  return (
    <Section
      paddingY="py-10 sm:py-14"
      className="bg-gradient-to-b from-emerald-50/40 via-white to-white"
    >
      <Container className="flex flex-col gap-6 sm:gap-8">
        <PageHeading
          title="Find Your Doctor"
          subtitle="Browse qualified, verified doctors across specialties, cities and healthcare systems."
          center
        />

        {/* Notice, search/filter panel and search hint share one column width
            and one tighter gap. The notice is a direct child (not wrapped in a
            div of its own), so no empty gap is left when it has been
            dismissed. */}
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-4">
          <DiscoveryHint
            hintKey="doctors"
            icon={ShieldCheck}
            title="Find the right doctor for you"
            description="Filter doctors by specialty, city, experience or gender. Review each doctor's profile and credentials before booking."
          />

          <div className="flex w-full flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-16px_rgba(15,23,42,0.12)] sm:p-6">
            <DoctorSearchBar value={searchQuery} onChange={setSearchQuery} />
            <div className="h-px w-full bg-slate-100" aria-hidden="true" />
            <DoctorFilters value={filters} onChange={setFilters} />
          </div>

          <div className="flex justify-center">
            <SearchHint />
          </div>
        </div>

        <section aria-label="Doctor results" className="flex flex-col gap-5">
          {/* The rule under the sort row ties it to the results below it. */}
          <div className="border-b border-slate-200 pb-4">
            <DoctorSort value={sortBy} onChange={setSortBy} />
          </div>

          {loading ? (
            <LoadingState
              title="Loading doctors..."
              description="Finding the best matches for you."
            />
          ) : error ? (
            <ErrorState
              title="Unable to load doctors"
              message="Something went wrong while loading the doctor list."
              onRetry={refetch}
            />
          ) : paginatedDoctors.length === 0 ? (
            <EmptyState
              icon={Stethoscope}
              title="No doctors found."
              description="Try adjusting your filters to find the right doctor for your needs."
            />
          ) : (
            <DoctorGrid doctors={paginatedDoctors} />
          )}
        </section>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </Container>
    </Section>
  );
}

export default DoctorsPage;
