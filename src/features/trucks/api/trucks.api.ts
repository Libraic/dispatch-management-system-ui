import { searchByCriteria } from "#/shared/api/searchByCriteria";
import { filterByCompany } from "#/shared/utils/api-query-utils";
import { TRUCKS_BASE_URL } from "#/shared/api/constants/apiPaths.constants";
import type { TruckData } from "#/features/trucks/types/truck-api-response-types";

import type { ApiError, Page, Result } from "#/shared/types/api.types";
import { getCreateTruckRequest } from "#/features/trucks/utils/truck-utils";
import type { TruckRegistrationData } from "#/features/trucks/types/truck-registration-types";
import { getApiError } from "#/shared/api/utils/api.utils";
import api from "#/shared/api/client/apiClient";

export const saveTruck = async (
  truckRegistrationData: TruckRegistrationData,
  companyUuid: string,
): Promise<Result<TruckData, ApiError>> => {
  const createTruckRequest = getCreateTruckRequest(
    truckRegistrationData,
    companyUuid,
  );
  try {
    const response = await api.post(TRUCKS_BASE_URL, createTruckRequest);
    return {
      data: response.data,
      ok: true,
    };
  } catch (error: any) {
    return getApiError(error);
  }
};

export const getTrucks = (
  companyUuid: string,
  page?: number,
): Promise<Result<Page<TruckData>, ApiError>> =>
  searchByCriteria<TruckData>(TRUCKS_BASE_URL, [filterByCompany(companyUuid)], {
    page,
  });
