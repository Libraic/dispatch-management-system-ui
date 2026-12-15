import { SearchOperation } from "#/shared/types/apiQueryTypes";
import type { SearchFilter } from "#/shared/types/apiQueryTypes";
import {
  LIKE_CLAUSE,
  PAGE,
  SIZE,
} from "#/shared/api/constants/apiQuery.constants";
import { BLANK_STRING, COLON } from "#/shared/constants/globalConstants";
import type { ApiResponse, Page } from "#/shared/types/api.types";
import { searchByCriteria } from "#/shared/api/searchByCriteria";
import api from "#/shared/api/client/apiClient";

/**
 * Fetches the items whose search field contains `value`.
 * Entities served by a POST /search endpoint get the filters in the body; the cities endpoint
 * still takes a "like:<prefix>" query parameter.
 */
export const getContent = async <T>(
  endpoint: string,
  searchField: string,
  value: string,
  size: number,
  usesSearchEndpoint: boolean,
  customSearchFilters: SearchFilter[] = [],
): ApiResponse<Page<T>> => {
  if (usesSearchEndpoint) {
    const filters: SearchFilter[] = [...customSearchFilters];
    if (value !== BLANK_STRING) {
      filters.push({
        field: searchField,
        operation: SearchOperation.Contains,
        value,
      });
    }
    return searchByCriteria<T>(endpoint, filters, { page: 0, size });
  }

  const params: Record<string, string | number> = { [PAGE]: 0, [SIZE]: size };
  if (value !== BLANK_STRING) {
    params[searchField] = `${LIKE_CLAUSE}${COLON}${value}`;
  }
  return api.get<Page<T>>(endpoint, { params });
};
