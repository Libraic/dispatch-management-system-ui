import { searchByCriteria } from "#/shared/api/searchByCriteria";
import { filterByCompany } from "#/shared/utils/api-query-utils";
import { TRUCKS_BASE_URL } from "#/shared/api/constants/apiPaths.constants";
import type { TruckData } from "#/features/trucks/types/truck-api-response-types";

import type { ApiResponse, Page } from "#/shared/types/api.types";
import { getUpsertTruckRequest } from "#/features/trucks/utils/truck-utils";
import type { TruckRegistrationData } from "#/features/trucks/types/truck-registration-types";
import type {
  GetTruckByIdResponse,
  UpsertTruckResponse,
} from "#/features/trucks/api/truck.api.types";
import api from "#/shared/api/client/apiClient";

export const upsertTruck = async (
  truckRegistrationData: TruckRegistrationData,
  companyUuid: string,
): ApiResponse<UpsertTruckResponse> => {
  const upsertTruckRequest = getUpsertTruckRequest(
    truckRegistrationData,
    companyUuid,
  );
  return api.post(TRUCKS_BASE_URL, upsertTruckRequest);
};

export const getTruckById = (
  truckId: string,
): ApiResponse<GetTruckByIdResponse> =>
  api.get(TRUCKS_BASE_URL + `/${encodeURIComponent(truckId)}`);

export const getTrucks = (
  companyUuid: string,
  page?: number,
): ApiResponse<Page<TruckData>> =>
  searchByCriteria<TruckData>(TRUCKS_BASE_URL, [filterByCompany(companyUuid)], {
    page,
  });
