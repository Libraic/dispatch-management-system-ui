import api from "#/shared/api/client/apiClient";
import type { ApiResponse, Page } from "#/shared/types/api.types";
import type { SearchFilter } from "#/shared/types/api-query-types";
import {
  PAGE,
  SEARCH_PATH,
  SIZE,
} from "#/shared/api/constants/apiQuery.constants";
import { DEFAULT_PAGE_SIZE } from "#/shared/api/constants/api.constants";

type SearchPagination = {
  page?: number;
  size?: number;
};

/**
 * Calls POST <baseUrl>/search with the filters in the body and the paging in the query string.
 */
export const searchByCriteria = async <T>(
  baseUrl: string,
  filters: SearchFilter[],
  { page, size = DEFAULT_PAGE_SIZE }: SearchPagination = {},
): ApiResponse<Page<T>> => {
  return api.post<Page<T>>(
    `${baseUrl}${SEARCH_PATH}`,
    { filters },
    { params: { [SIZE]: size, ...(page !== undefined && { [PAGE]: page }) } },
  );
};
