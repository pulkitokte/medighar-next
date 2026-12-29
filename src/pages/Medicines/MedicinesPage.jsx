import { Pill } from "lucide-react";
import Section from "@/shared/components/ui/Section.jsx";
import Container from "@/shared/components/ui/Container.jsx";
import PageHeading from "@/shared/components/ui/PageHeading.jsx";
import Pagination from "@/shared/components/ui/Pagination.jsx";
import SearchHint from "@/shared/components/ui/SearchHint.jsx";
import MedicineSearchBar from "@/features/medicine/components/MedicineSearchBar.jsx";
import MedicineFilters from "@/features/medicine/components/MedicineFilters.jsx";
import MedicineSort from "@/features/medicine/components/MedicineSort.jsx";
import MedicineGrid from "@/features/medicine/components/MedicineGrid.jsx";
import LoadingState from "@/shared/components/ui/LoadingState.jsx";
import ErrorState from "@/shared/components/ui/ErrorState.jsx";
import EmptyState from "@/shared/components/ui/EmptyState.jsx";
import { useMedicines } from "@/hooks/useMedicines.js";

function MedicinesPage() {
  const {
    paginatedMedicines,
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
  } = useMedicines();

  return (
    <Section
      paddingY="py-10 sm:py-14"
      className="bg-gradient-to-b from-emerald-50/40 via-white to-white"
    >
      <Container className="flex flex-col gap-6 sm:gap-8">
        <PageHeading
          title="Find Your Medicine"
          subtitle="Browse verified medicine information by category, dosage form and prescription requirement."
          center
        />

        {/* The search/filter panel and the search hint share one column width
            and one tighter gap. */}
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-4">
          <div className="flex w-full flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-16px_rgba(15,23,42,0.12)] sm:p-6">
            <MedicineSearchBar value={searchQuery} onChange={setSearchQuery} />
            <div className="h-px w-full bg-slate-100" aria-hidden="true" />
            <MedicineFilters value={filters} onChange={setFilters} />
          </div>

          <div className="flex justify-center">
            <SearchHint />
          </div>
        </div>

        <section aria-label="Medicine results" className="flex flex-col gap-5">
          {/* The rule under the sort row ties it to the results below it. */}
          <div className="border-b border-slate-200 pb-4">
            <MedicineSort value={sortBy} onChange={setSortBy} />
          </div>

          {loading ? (
            <LoadingState
              title="Loading medicines..."
              description="Finding the best matches for you."
            />
          ) : error ? (
            <ErrorState
              title="Unable to load medicines"
              message="Something went wrong while loading the medicine list."
              onRetry={refetch}
            />
          ) : paginatedMedicines.length === 0 ? (
            <EmptyState
              icon={Pill}
              title="No medicines found."
              description="Try adjusting your filters to find the medicine you're looking for."
            />
          ) : (
            <MedicineGrid medicines={paginatedMedicines} />
          )}
        </section>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          accent="emerald"
        />
      </Container>
    </Section>
  );
}

export default MedicinesPage;
