import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";
import { DEFAULT_FILTERS, filtersToParams, parseFilters, type Filters } from "../catalog";

/**
 * Shop filters live in the URL. Discrete changes push a history entry (so Back
 * undoes them); continuous ones (typing, sliding) replace the current entry.
 */
export function useShopFilters() {
  const [params, setParams] = useSearchParams();
  const filters = useMemo(() => parseFilters(params), [params]);

  const update = useCallback(
    (patch: Partial<Filters>, { replace = false }: { replace?: boolean } = {}) => {
      setParams((prev) => filtersToParams({ ...parseFilters(prev), ...patch }), { replace, preventScrollReset: true });
    },
    [setParams],
  );

  const clearAll = useCallback(() => {
    setParams((prev) => filtersToParams({ ...DEFAULT_FILTERS, sort: parseFilters(prev).sort }), { preventScrollReset: true });
  }, [setParams]);

  return { filters, update, clearAll };
}
