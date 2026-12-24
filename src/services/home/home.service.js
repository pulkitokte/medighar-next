import { getAllDoctors } from "@/services/doctors/doctors.repository.js";
import { getAllMedicines } from "@/services/medicines/medicines.repository.js";
import { getAllDiseases } from "@/services/diseases/diseases.repository.js";
import { getAllPharmacies } from "@/services/pharmacy/pharmacy.repository.js";

/**
 * Number of entries in each static catalogue, derived from the existing
 * repositories (all synchronous and returning arrays). These are catalogue
 * entry counts only: they say nothing about live inventory, verified
 * providers, availability or clinical quality.
 * @returns {{ doctors: number, medicines: number, diseases: number, pharmacies: number }}
 */
export function getCatalogueCounts() {
  return {
    doctors: getAllDoctors().length,
    medicines: getAllMedicines().length,
    diseases: getAllDiseases().length,
    pharmacies: getAllPharmacies().length,
  };
}
