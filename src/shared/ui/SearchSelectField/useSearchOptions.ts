import { useContext, useEffect, useState } from "react";
import { debounce } from "lodash";
import { DEBOUNCING_TIME } from "#/shared/constants/global-constants";
import { ToastContext } from "#/shared/ui/Toast/context/ToastContext";
import { fetchSearchOptions } from "#/shared/ui/SearchSelectField/searchSelect.api";
import type { SearchFilter } from "#/shared/types/api-query-types";
import type { SearchSource } from "#/shared/ui/SearchSelectField/SearchSelectField.types";

type UseSearchOptionsParams<T> = {
  source: SearchSource<T>;
  value: string;
  size: number;
  isEnabled: boolean;
  searchFilters?: SearchFilter[];
};

/**
 * Fetches the options whose search field starts with `value`, debounced while typing.
 * Nothing is fetched while `isEnabled` is false (e.g. the list is closed).
 */
export const useSearchOptions = <T>({
  source,
  value,
  size,
  isEnabled,
  searchFilters,
}: UseSearchOptionsParams<T>) => {
  const [options, setOptions] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { showToast } = useContext(ToastContext);

  // Serialised so that inline arrays passed by the parent don't refetch on every render.
  const filtersKey = JSON.stringify(searchFilters ?? []);

  useEffect(() => {
    if (!isEnabled) return;

    let isCancelled = false;
    setIsLoading(true);
    const fetchOptions = debounce(async () => {
      const result = await fetchSearchOptions(source, {
        value,
        size,
        searchFilters: JSON.parse(filtersKey),
      });
      if (isCancelled) return;
      setIsLoading(false);
      if (!result.ok) {
        showToast(result.error.message);
        return;
      }
      setOptions(result.data.content);
    }, DEBOUNCING_TIME);

    fetchOptions();
    return () => {
      isCancelled = true;
      fetchOptions.cancel();
    };
  }, [source, value, size, isEnabled, filtersKey, showToast]);

  return { options, isLoading };
};
