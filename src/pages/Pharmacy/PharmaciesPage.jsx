import { Store, Truck } from "lucide-react";
import Section from "@/shared/components/ui/Section.jsx";
import Container from "@/shared/components/ui/Container.jsx";
import PageHeading from "@/shared/components/ui/PageHeading.jsx";
import Pagination from "@/shared/components/ui/Pagination.jsx";
import SearchHint from "@/shared/components/ui/SearchHint.jsx";
import DiscoveryHint from "@/shared/components/ui/DiscoveryHint.jsx";
import PharmacySearchBar from "@/features/pharmacy/components/PharmacySearchBar.jsx";
import PharmacyFilters from "@/features/pharmacy/components/PharmacyFilters.jsx";
import PharmacySort from "@/features/pharmacy/components/PharmacySort.jsx";
import PharmacyGrid from "@/features/pharmacy/components/PharmacyGrid.jsx";
import LoadingState from "@/shared/components/ui/LoadingState.jsx";
import ErrorState from "@/shared/components/ui/ErrorState.jsx";
import EmptyState from "@/shared/components/ui/EmptyState.jsx";
import { usePharmacies } from "@/hooks/usePharmacies.js";

function PharmaciesPage() {
  const {
    paginatedPharmacies,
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
  } = usePharmacies();

  return (
    <Section
      paddingY="py-10 sm:py-14"
      className="bg-gradient-to-b from-violet-50/40 via-white to-white"
    >
      <Container className="flex flex-col gap-6 sm:gap-8">
        <PageHeading
          title="Find a Pharmacy"
          subtitle="Discover trusted, verified pharmacies for quick and convenient access to medicines."
          center
        />

        {/* Notice, search/filter panel and search hint share one column width
            and one tighter gap. The notice is a direct child (not wrapped in a
            div of its own), so no empty gap is left when it has been
            dismissed. */}
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-4">
          <DiscoveryHint
            hintKey="pharmacy"
            icon={Truck}
            accent="lavender"
            title="Filter for pharmacies that deliver"
            description="Use the city and home delivery filters to find a pharmacy that's convenient for you &mdash; including ones that can deliver to your door."
          />

          <div className="flex w-full flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_28px_-16px_rgba(15,23,42,0.12)] sm:p-6">
            <PharmacySearchBar value={searchQuery} onChange={setSearchQuery} />
            <div className="h-px w-full bg-slate-100" aria-hidden="true" />
            <PharmacyFilters value={filters} onChange={setFilters} />
          </div>

          <div className="flex justify-center">
            <SearchHint />
          </div>
        </div>

        <section aria-label="Pharmacy results" className="flex flex-col gap-5">
          {/* The rule under the sort row ties it to the results below it. */}
          <div className="border-b border-slate-200 pb-4">
            <PharmacySort value={sortBy} onChange={setSortBy} />
          </div>

          {loading ? (
            <LoadingState
              title="Loading pharmacies..."
              description="Finding the best matches for you."
            />
          ) : error ? (
            <ErrorState
              title="Unable to load pharmacies"
              message="Something went wrong while loading the pharmacy list."
              onRetry={refetch}
            />
          ) : paginatedPharmacies.length === 0 ? (
            <EmptyState
              icon={Store}
              title="No pharmacies found."
              description="Try adjusting your filters to find the pharmacy you're looking for."
            />
          ) : (
            <PharmacyGrid pharmacies={paginatedPharmacies} />
          )}
        </section>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          accent="lavender"
        />
      </Container>
    </Section>
  );
}

export default PharmaciesPage;
