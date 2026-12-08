import type { DispatcherRegistrationData } from "#/features/dispatchers/types/dispatcher-registration-types";
import type { ApiResponse } from "#/shared/types/api.types";
import type { UpsertLoadResponse } from "#/features/planner/types/load.api.types";
import type { CreateDispatcherRequest } from "#/features/dispatchers/types/dispatcher-api-request-types";
import { cleanPhoneNumber } from "#/shared/utils/inputField.utils";
import { DISPATCHERS_BASE_URL } from "#/shared/api/constants/apiPaths.constants";
import api from "#/shared/api/client/apiClient";

export const saveDispatcher = async (
  dispatcherData: DispatcherRegistrationData,
  companyUuid: string,
): ApiResponse<UpsertLoadResponse> => {
  const request: CreateDispatcherRequest = {
    name: dispatcherData.name,
    phoneNumber: cleanPhoneNumber(dispatcherData.phoneNumber),
    companyUuid: companyUuid,
  };

  return api.post<UpsertLoadResponse>(DISPATCHERS_BASE_URL, request);
};
