import type { SearchFilter } from "#/types/api/common/api-query-types";
import {
  LIKE_CLAUSE,
  PAGE,
  SIZE,
} from "#/shared/api/constants/apiQuery.constants";
import { BLANK_STRING, COLON } from "#/constants/common/global-constants";
import type { ApiError, Page, Result } from "#/shared/types/api.types";
import { getApiError } from "#/shared/api/utils/api.utils";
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
): Promise<Result<Page<T>, ApiError>> => {
  if (usesSearchEndpoint) {
    const filters: SearchFilter[] = [...customSearchFilters];
    if (value !== BLANK_STRING) {
      filters.push({ field: searchField, operation: "contains", value });
    }
    return searchByCriteria<T>(endpoint, filters, { page: 0, size });
  }

  try {
    const params: Record<string, string | number> = { [PAGE]: 0, [SIZE]: size };
    if (value !== BLANK_STRING) {
      params[searchField] = `${LIKE_CLAUSE}${COLON}${value}`;
    }
    const response = await api.get(endpoint, { params });
    return { ok: true, data: response.data };
  } catch (error: any) {
    return getApiError(error);
  }
};
