import type { DispatcherRegistrationData } from "#/features/dispatchers/types/dispatcher-registration-types";
import type { ApiError, Result } from "#/shared/types/api.types";
import type { UpsertLoadResponse } from "#/features/planner/types/load.api.types";
import type { CreateDispatcherRequest } from "#/features/dispatchers/types/dispatcher-api-request-types";
import { cleanPhoneNumber } from "#/shared/utils/inputField.utils";
import { DISPATCHERS_BASE_URL } from "#/shared/api/constants/apiPaths.constants";
import { getApiError } from "#/shared/api/utils/api.utils";
import api from "#/shared/api/client/apiClient";

export const saveDispatcher = async (
  dispatcherData: DispatcherRegistrationData,
  companyUuid: string,
): Promise<Result<UpsertLoadResponse, ApiError>> => {
  const request: CreateDispatcherRequest = {
    name: dispatcherData.name,
    phoneNumber: cleanPhoneNumber(dispatcherData.phoneNumber),
    companyUuid: companyUuid,
  };

  try {
    const response = await api.post(DISPATCHERS_BASE_URL, request);
    return {
      ok: true,
      data: response.data,
    };
  } catch (error: unknown) {
    return getApiError(error);
  }
};
