import type {
  DispatcherRegistrationData,
  GetDispatcherByCriteriaResponse,
  GetDispatcherByIdResponse,
  UploadDispatcherAvatarResponse,
  UpsertDispatcherResponse,
} from "#/features/dispatchers/api/dispatcher.api.types";
import type {
  ApiResponse,
  NoContentResponse,
  Page,
} from "#/shared/types/api.types";
import { searchByCriteria } from "#/shared/api/searchByCriteria";
import { filterByCompany } from "#/shared/utils/apiQueryUtils";
import type { UpsertDispatcherRequest } from "#/features/dispatchers/types/dispatcherApiRequestTypes";
import { DISPATCHERS_BASE_URL } from "#/shared/api/constants/apiPaths.constants";
import api from "#/shared/api/client/apiClient";

export const upsertDispatcher = async (
  dispatcherData: DispatcherRegistrationData,
  companyUuid: string,
): ApiResponse<UpsertDispatcherResponse> => {
  const request: UpsertDispatcherRequest = {
    id: dispatcherData.id,
    name: dispatcherData.name,
    phoneNumber: dispatcherData.phoneNumber,
    email: dispatcherData.email,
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

const getDispatcherAvatarUrl = (dispatcherId: string) =>
  `${DISPATCHERS_BASE_URL}/${encodeURIComponent(dispatcherId)}/avatar`;

export const uploadDispatcherAvatar = (
  dispatcherId: string,
  file: File,
): ApiResponse<UploadDispatcherAvatarResponse> => {
  const formData = new FormData();
  formData.append("file", file);
  return api.post(getDispatcherAvatarUrl(dispatcherId), formData);
};

export const deleteDispatcherAvatar = (
  dispatcherId: string,
): ApiResponse<NoContentResponse> =>
  api.delete(getDispatcherAvatarUrl(dispatcherId));
