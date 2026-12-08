import {
  DAYS_OFF_BASE_URL,
  DAYS_OFF_RELATIONS_URL,
} from "#/shared/api/constants/apiPaths.constants";
import type { UpsertDayOffPeriodRequest } from "#/features/planner/types/days-off-api-request-types";
import type {
  GetDaysOffPeriodResponse,
  UpsertDaysOffPeriodResponse,
} from "#/features/planner/types/days-off-api-response-types";
import type { ApiResponse, NoContentResponse } from "#/shared/types/api.types";
import api from "#/shared/api/client/apiClient";

export const upsertDaysOffPeriod = async (
  request: UpsertDayOffPeriodRequest,
): ApiResponse<UpsertDaysOffPeriodResponse> => {
  const result = await api.put<{ data: UpsertDaysOffPeriodResponse }>(
    DAYS_OFF_BASE_URL,
    request,
  );
  return result.ok ? { ok: true, data: result.data.data } : result;
};

export const getDaysOffPeriodData = async (
  relationId: string,
  startDate: string,
  endDate: string,
): ApiResponse<GetDaysOffPeriodResponse[]> => {
  const url = DAYS_OFF_RELATIONS_URL + `/${relationId}`;
  const params = {
    startDate,
    endDate,
  };
  const result = await api.get<{ data: GetDaysOffPeriodResponse[] }>(url, {
    params: params,
  });
  return result.ok ? { ok: true, data: result.data.data } : result;
};

export const deleteDaysOffPeriodByUuid = async (
  daysOffPeriodUuid: string,
): ApiResponse<NoContentResponse> => {
  return api.delete<NoContentResponse>(
    DAYS_OFF_BASE_URL + `/${daysOffPeriodUuid}`,
  );
};
