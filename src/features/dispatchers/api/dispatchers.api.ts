import type {
  DispatcherRegistrationData,
  GetDispatcherByCriteriaResponse,
  GetDispatcherByIdResponse,
  UpsertDispatcherResponse,
} from "#/features/dispatchers/api/dispatcher.api.types";
import type { ApiResponse, Page } from "#/shared/types/api.types";
import { searchByCriteria } from "#/shared/api/searchByCriteria";
import { filterByCompany } from "#/shared/utils/api-query-utils";
import type { CreateDispatcherRequest } from "#/features/dispatchers/types/dispatcher-api-request-types";
import { DISPATCHERS_BASE_URL } from "#/shared/api/constants/apiPaths.constants";
import api from "#/shared/api/client/apiClient";

export const saveDispatcher = async (
  dispatcherData: DispatcherRegistrationData,
  companyUuid: string,
): ApiResponse<UpsertDispatcherResponse> => {
  const request: CreateDispatcherRequest = {
    name: dispatcherData.name,
    phoneCountryCode: dispatcherData.phoneCountryCode,
    phoneNumber: dispatcherData.phoneNumber,
    companyUuid: companyUuid,
  };

  return api.post(DISPATCHERS_BASE_URL, request);
};

export const getDispatcherById = (
  dispatcherId: string,
): ApiResponse<GetDispatcherByIdResponse> =>
  api.get(DISPATCHERS_BASE_URL + `/${encodeURIComponent(dispatcherId)}`);

export const getDispatchersByCriteria = (
  companyUuid: string,
  page?: number,
): ApiResponse<Page<GetDispatcherByCriteriaResponse>> =>
  searchByCriteria<GetDispatcherByCriteriaResponse>(
    DISPATCHERS_BASE_URL,
    [filterByCompany(companyUuid)],
    { page },
  );
