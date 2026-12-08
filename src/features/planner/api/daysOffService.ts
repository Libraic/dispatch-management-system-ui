import type { Error } from "#/shared/types/api-errors-types";
import {
  DAYS_OFF_BASE_URL,
  DAYS_OFF_RELATIONS_URL,
} from "#/shared/api/constants/apiPaths.constants";
import { handleApiErrors } from "#/shared/utils/api-common-error-utils";
import type { GetDispatchingDataResponse } from "#/features/planner/types/load.api.types";
import type { UpsertDayOffPeriodRequest } from "#/features/planner/types/days-off-api-request-types";
import type {
  GetDaysOffPeriodResponse,
  UpsertDaysOffPeriodResponse,
} from "#/features/planner/types/days-off-api-response-types";
import type { ApiResponse, NoContentResponse } from "#/shared/types/api.types";
import api from "#/shared/api/client/apiClient";

export const upsertDaysOffPeriod = async (
  request: UpsertDayOffPeriodRequest,
): Promise<ApiResponse<UpsertDaysOffPeriodResponse, Error>> => {
  try {
    const response = await api.put(DAYS_OFF_BASE_URL, request);
    return response.data;
  } catch (error: any) {
    return handleApiErrors(error);
  }
};

export const getDaysOffPeriodData = async (
  relationId: string,
  startDate: string,
  endDate: string,
): Promise<ApiResponse<GetDaysOffPeriodResponse[], Error>> => {
  const url = DAYS_OFF_RELATIONS_URL + `/${relationId}`;
  const params = {
    startDate,
    endDate,
  };
  try {
    const response = await api.get(url, {
      params: params,
    });
    return response.data;
  } catch (error) {
    return handleApiErrors(error);
  }
};

export const deleteDaysOffPeriodByUuid = async (
  daysOffPeriodUuid: string,
): Promise<ApiResponse<NoContentResponse, Error>> => {
  try {
    const response = await api.delete<
      ApiResponse<GetDispatchingDataResponse[], Error>
    >(DAYS_OFF_BASE_URL + `/${daysOffPeriodUuid}`);
    return response.data;
  } catch (error) {
    return handleApiErrors(error);
  }
};
