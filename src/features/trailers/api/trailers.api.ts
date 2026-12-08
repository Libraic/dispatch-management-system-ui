import { searchByCriteria } from "#/shared/api/searchByCriteria";
import { filterByCompany } from "#/shared/utils/api-query-utils";
import { TRAILERS_BASE_URL } from "#/shared/api/constants/apiPaths.constants";
import type { TrailerData } from "#/features/trailers/types/trailer-api-response-types";

import type { ApiError, Page, Result } from "#/shared/types/api.types";
import { getApiError } from "#/shared/api/utils/api.utils";
import type { TrailerRegistrationData } from "#/features/trailers/types/trailer-registration-types";
import { getCreateTrailerRequest } from "#/features/trailers/utils/trailer-utils";
import api from "#/shared/api/client/apiClient";

export const saveTrailer = async (
  trailerData: TrailerRegistrationData,
  companyUuid: string,
): Promise<Result<TrailerData, ApiError>> => {
  const createTrailerRequest = getCreateTrailerRequest(
    trailerData,
    companyUuid!!,
  );
  try {
    const response = await api.post(TRAILERS_BASE_URL, createTrailerRequest);
    return {
      ok: true,
      data: response.data,
    };
  } catch (error: any) {
    return getApiError(error);
  }
};

export const getTrailers = (
  companyUuid: string,
  page?: number,
): Promise<Result<Page<TrailerData>, ApiError>> =>
  searchByCriteria<TrailerData>(
    TRAILERS_BASE_URL,
    [filterByCompany(companyUuid)],
    { page },
  );
