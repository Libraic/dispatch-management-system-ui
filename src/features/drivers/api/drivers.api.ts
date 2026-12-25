import { searchByCriteria } from "#/shared/api/searchByCriteria";
import { filterByCompany } from "#/shared/utils/apiQueryUtils";
import type {
  ApiResponse,
  NoContentResponse,
  Page,
} from "#/shared/types/api.types";
import { DRIVERS_BASE_URL } from "#/shared/api/constants/apiPaths.constants";
import { createCreateDriverRequestFromDriverRegistrationData } from "#/features/drivers/mappers/driverRegistration.mapper";
import type { DriverRegistrationData } from "#/features/drivers/components/Registration/types/driverRegistration.types";

import type {
  GetDriverByCriteriaResponse,
  GetDriverByIdResponse,
  UploadDriverAvatarResponse,
  UpsertDriverResponse,
} from "#/features/drivers/api/api.types";
import api from "#/shared/api/client/apiClient";

export const upsertDriver = async (
  driverRegistrationData: DriverRegistrationData,
  companyId: string,
): ApiResponse<UpsertDriverResponse> => {
  const createDriverRequest =
    createCreateDriverRequestFromDriverRegistrationData(
      driverRegistrationData,
      companyId,
    );

  return api.post(DRIVERS_BASE_URL, createDriverRequest);
};

export const getDriversByCriteria = (
  companyUuid: string,
  page?: number,
): ApiResponse<Page<GetDriverByCriteriaResponse>> =>
  searchByCriteria<GetDriverByCriteriaResponse>(
    DRIVERS_BASE_URL,
    [filterByCompany(companyUuid)],
    { page },
  );

export const getDriverById = (
  driverId: string,
): ApiResponse<GetDriverByIdResponse> =>
  api.get(DRIVERS_BASE_URL + `/${encodeURIComponent(driverId)}`);

export const deleteDriverById = async (
  driverId: string,
): ApiResponse<NoContentResponse> => {
  return api.delete<NoContentResponse>(DRIVERS_BASE_URL + `/${driverId}`);
};

const getDriverAvatarUrl = (driverId: string) =>
  `${DRIVERS_BASE_URL}/${encodeURIComponent(driverId)}/avatar`;

export const uploadDriverAvatar = (
  driverId: string,
  file: File,
): ApiResponse<UploadDriverAvatarResponse> => {
  const formData = new FormData();
  formData.append("file", file);
  return api.post(getDriverAvatarUrl(driverId), formData);
};

export const deleteDriverAvatar = (
  driverId: string,
): ApiResponse<NoContentResponse> => api.delete(getDriverAvatarUrl(driverId));
