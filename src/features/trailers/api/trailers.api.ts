import { searchByCriteria } from "#/shared/api/searchByCriteria";
import { filterByCompany } from "#/shared/utils/api-query-utils";
import { TRAILERS_BASE_URL } from "#/shared/api/constants/apiPaths.constants";
import type { TrailerData } from "#/features/trailers/types/trailer-api-response-types";

import type { ApiResponse, Page } from "#/shared/types/api.types";
import type { TrailerRegistrationData } from "#/features/trailers/types/trailer-registration-types";
import { getCreateTrailerRequest } from "#/features/trailers/utils/trailer-utils";
import api from "#/shared/api/client/apiClient";

export const saveTrailer = async (
  trailerData: TrailerRegistrationData,
  companyUuid: string,
): ApiResponse<TrailerData> => {
  const createTrailerRequest = getCreateTrailerRequest(
    trailerData,
    companyUuid!!,
  );
  return api.post<TrailerData>(TRAILERS_BASE_URL, createTrailerRequest);
};

export const getTrailers = (
  companyUuid: string,
  page?: number,
): ApiResponse<Page<TrailerData>> =>
  searchByCriteria<TrailerData>(
    TRAILERS_BASE_URL,
    [filterByCompany(companyUuid)],
    { page },
  );
