import api from "#/shared/api/client/apiClient";
import { getApiError } from "#/shared/api/utils/api.utils";
import type { ApiError, Page, Result } from "#/shared/types/api.types";
import type { SearchFilter } from "#/types/api/common/api-query-types";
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
): Promise<Result<Page<T>, ApiError>> => {
  try {
    const response = await api.post(
      `${baseUrl}${SEARCH_PATH}`,
      { filters },
      { params: { [SIZE]: size, ...(page !== undefined && { [PAGE]: page }) } },
    );
    return { ok: true, data: response.data };
  } catch (error: any) {
    return getApiError(error);
  }
};
