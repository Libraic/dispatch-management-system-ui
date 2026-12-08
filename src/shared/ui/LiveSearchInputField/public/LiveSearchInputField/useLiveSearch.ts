import { useContext, useEffect, useState } from "react";
import { debounce } from "lodash";
import { getContent } from "#/shared/ui/LiveSearchInputField/api/liveSearch.api";
import { DEBOUNCING_TIME } from "#/shared/constants/global-constants";
import type { SearchFilter } from "#/shared/types/api-query-types";
import type { Page } from "#/shared/types/api.types";
import { DEFAULT_PAGE_SIZE } from "#/shared/api/constants/api.constants";
import { getEmptyPage } from "#/shared/utils/api.utils";
import { ToastContext } from "#/shared/ui/Toast/context/ToastContext";

export const useLiveSearch = <T>(
  endpoint: string,
  searchField: string,
  searchValue: string,
  isLiveSearchActive: boolean,
  usesSearchEndpoint: boolean,
  defaultSearchCriteria?: SearchFilter[],
): Page<T> => {
  const [items, setItems] = useState<Page<T>>(getEmptyPage());
  const { showToast } = useContext(ToastContext);
  useEffect(() => {
    const debounced = debounce((value: string) => {
      getContent<T>(
        endpoint,
        searchField,
        value,
        DEFAULT_PAGE_SIZE,
        usesSearchEndpoint,
        defaultSearchCriteria,
      ).then((result) => {
        if (!result.ok) {
          showToast(result.error.message);
          return;
        }

        setItems(result.data);
      });
    }, DEBOUNCING_TIME);

    if (isLiveSearchActive) {
      debounced(searchValue);
    }

    return () => debounced.cancel();
  }, [
    searchValue,
    endpoint,
    searchField,
    defaultSearchCriteria,
    isLiveSearchActive,
    usesSearchEndpoint,
    showToast,
  ]);

  return items;
};
