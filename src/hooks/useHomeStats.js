import { useMemo } from "react";
import { getCatalogueCounts } from "@/services/home/home.service.js";

/**
 * Catalogue entry counts for the Home page. The catalogues are static and
 * synchronous, so there is no loading or error state to manage; if a
 * repository ever becomes asynchronous, this hook is where that belongs.
 * @returns {{ doctors: number, medicines: number, diseases: number, pharmacies: number }}
 */
export function useHomeStats() {
  return useMemo(() => getCatalogueCounts(), []);
}
