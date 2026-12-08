import { searchByCriteria } from "#/shared/api/searchByCriteria";
import { filterByCompany } from "#/shared/utils/api-query-utils";
import type {
  ApiError,
  NoContentResponse,
  Page,
  Result,
} from "#/shared/types/api.types";
import { DRIVERS_BASE_URL } from "#/shared/api/constants/apiPaths.constants";
import { getApiError } from "#/shared/api/utils/api.utils";
import { createCreateDriverRequestFromDriverRegistrationData } from "#/features/drivers/mappers/driverRegistration.mapper";
import type { DriverRegistrationData } from "#/features/drivers/components/Registration/types/driverRegistration.types";

import type { DriverData } from "#/features/drivers/api/api.types";
import api from "#/shared/api/client/apiClient";

export const saveDriver = async (
  driverRegistrationData: DriverRegistrationData,
  companyId: string,
): Promise<Result<DriverData, ApiError>> => {
  const createDriverRequest =
    createCreateDriverRequestFromDriverRegistrationData(
      driverRegistrationData,
      companyId,
    );

  try {
    const response = await api.post(DRIVERS_BASE_URL, createDriverRequest);
    return {
      ok: true,
      data: response.data,
    };
  } catch (error: any) {
    return getApiError(error);
  }
};

export const getDrivers = (
  companyUuid: string,
  page?: number,
): Promise<Result<Page<DriverData>, ApiError>> =>
  searchByCriteria<DriverData>(
    DRIVERS_BASE_URL,
    [filterByCompany(companyUuid)],
    { page },
  );

export const deleteDriverById = async (
  driverId: string,
): Promise<Result<NoContentResponse, ApiError>> => {
  try {
    const response = await api.delete(DRIVERS_BASE_URL + `/${driverId}`);
    return {
      ok: true,
      data: response.data,
    };
  } catch (error: any) {
    return getApiError(error);
  }
};
