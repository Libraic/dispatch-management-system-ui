import { searchByCriteria } from "#/shared/api/searchByCriteria";
import { filterByCompany } from "#/shared/utils/api-query-utils";
import type {
  ApiResponse,
  NoContentResponse,
  Page,
} from "#/shared/types/api.types";
import { DRIVERS_BASE_URL } from "#/shared/api/constants/apiPaths.constants";
import { createCreateDriverRequestFromDriverRegistrationData } from "#/features/drivers/mappers/driverRegistration.mapper";
import type { DriverRegistrationData } from "#/features/drivers/components/Registration/types/driverRegistration.types";

import type { DriverData } from "#/features/drivers/api/api.types";
import api from "#/shared/api/client/apiClient";

export const saveDriver = async (
  driverRegistrationData: DriverRegistrationData,
  companyId: string,
): ApiResponse<DriverData> => {
  const createDriverRequest =
    createCreateDriverRequestFromDriverRegistrationData(
      driverRegistrationData,
      companyId,
    );

  return api.post<DriverData>(DRIVERS_BASE_URL, createDriverRequest);
};

export const getDrivers = (
  companyUuid: string,
  page?: number,
): ApiResponse<Page<DriverData>> =>
  searchByCriteria<DriverData>(
    DRIVERS_BASE_URL,
    [filterByCompany(companyUuid)],
    { page },
  );

export const deleteDriverById = async (
  driverId: string,
): ApiResponse<NoContentResponse> => {
  return api.delete<NoContentResponse>(DRIVERS_BASE_URL + `/${driverId}`);
};
