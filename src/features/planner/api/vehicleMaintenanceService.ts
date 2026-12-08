import {
  VEHICLE_MAINTENANCE_BASE_URL,
  VEHICLE_MAINTENANCE_RELATIONS_URL,
} from "#/shared/api/constants/apiPaths.constants";
import type { UpsertVehicleMaintenanceRecordRequest } from "#/features/planner/types/vehicle-maintenance-api-request-types";
import type {
  GetVehicleMaintenanceResponse,
  UpsertVehicleMaintenanceRecordResponse,
} from "#/features/planner/types/vehicle-maintenance-api-response-types";
import type { ApiResponse, NoContentResponse } from "#/shared/types/api.types";
import api from "#/shared/api/client/apiClient";

export const upsertVehicleMaintenanceRecord = async (
  request: UpsertVehicleMaintenanceRecordRequest,
): ApiResponse<UpsertVehicleMaintenanceRecordResponse> => {
  const result = await api.put<{
    data: UpsertVehicleMaintenanceRecordResponse;
  }>(VEHICLE_MAINTENANCE_BASE_URL, request);
  return result.ok ? { ok: true, data: result.data.data } : result;
};

export const getVehicleMaintenanceData = async (
  relationId: string,
  startDate: string,
  endDate: string,
): ApiResponse<GetVehicleMaintenanceResponse[]> => {
  const url = VEHICLE_MAINTENANCE_RELATIONS_URL + `/${relationId}`;
  const params = {
    startDate,
    endDate,
  };
  const result = await api.get<{ data: GetVehicleMaintenanceResponse[] }>(url, {
    params: params,
  });
  return result.ok ? { ok: true, data: result.data.data } : result;
};

export const deleteVehicleMaintenanceRecordByUuid = async (
  vehicleMaintenanceRecordUuid: string,
): ApiResponse<NoContentResponse> => {
  return api.delete<NoContentResponse>(
    VEHICLE_MAINTENANCE_BASE_URL + `/${vehicleMaintenanceRecordUuid}`,
  );
};
