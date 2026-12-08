import { searchByCriteria } from "#/shared/api/searchByCriteria";
import { filterByCompany } from "#/shared/utils/api-query-utils";
import { TRUCKS_BASE_URL } from "#/shared/api/constants/apiPaths.constants";
import type { TruckData } from "#/features/trucks/types/truck-api-response-types";

import type { ApiResponse, Page } from "#/shared/types/api.types";
import { getCreateTruckRequest } from "#/features/trucks/utils/truck-utils";
import type { TruckRegistrationData } from "#/features/trucks/types/truck-registration-types";
import api from "#/shared/api/client/apiClient";

export const saveTruck = async (
  truckRegistrationData: TruckRegistrationData,
  companyUuid: string,
): ApiResponse<TruckData> => {
  const createTruckRequest = getCreateTruckRequest(
    truckRegistrationData,
    companyUuid,
  );
  return api.post<TruckData>(TRUCKS_BASE_URL, createTruckRequest);
};

export const getTrucks = (
  companyUuid: string,
  page?: number,
): ApiResponse<Page<TruckData>> =>
  searchByCriteria<TruckData>(TRUCKS_BASE_URL, [filterByCompany(companyUuid)], {
    page,
  });
