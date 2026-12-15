import { searchByCriteria } from "#/shared/api/searchByCriteria";
import { filterByCompany } from "#/shared/utils/apiQueryUtils";
import { TRAILERS_BASE_URL } from "#/shared/api/constants/apiPaths.constants";
import type { TrailerData } from "#/features/trailers/types/trailerApiResponseTypes";

import type { ApiResponse, Page } from "#/shared/types/api.types";
import type { TrailerRegistrationData } from "#/features/trailers/types/trailerRegistrationTypes";
import { getUpsertTrailerRequest } from "#/features/trailers/utils/trailerUtils";
import type {
  GetTrailerByIdResponse,
  UpsertTrailerResponse,
} from "#/features/trailers/api/trailer.api.types";
import api from "#/shared/api/client/apiClient";

export const upsertTrailer = async (
  trailerData: TrailerRegistrationData,
  companyUuid: string,
): ApiResponse<UpsertTrailerResponse> => {
  const upsertTrailerRequest = getUpsertTrailerRequest(
    trailerData,
    companyUuid,
  );
  return api.post(TRAILERS_BASE_URL, upsertTrailerRequest);
};

export const getTrailerById = (
  trailerId: string,
): ApiResponse<GetTrailerByIdResponse> =>
  api.get(TRAILERS_BASE_URL + `/${encodeURIComponent(trailerId)}`);

export const getTrailers = (
  companyUuid: string,
  page?: number,
): ApiResponse<Page<TrailerData>> =>
  searchByCriteria<TrailerData>(
    TRAILERS_BASE_URL,
    [filterByCompany(companyUuid)],
    { page },
  );
