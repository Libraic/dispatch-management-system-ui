import type {
  DispatchingRelation,
  VehicleMaintenanceData,
} from "#/features/planner/types/planner-types";
import { updateDriverField } from "./planner-utils";
import type { GetVehicleMaintenanceResponse } from "#/features/planner/types/vehicle-maintenance-api-response-types";
import { getCurrentDay } from "#/shared/utils/date-utils";
import { BLANK_STRING } from "#/shared/constants/global-constants";

export const changeWorkforceVehicleMaintenanceData = (
  prevDispatchingRelations: DispatchingRelation[],
  dispatchingRelationId: string,
  driverId: string,
  newVehicleMaintenanceDatum: VehicleMaintenanceData,
) =>
  updateDriverField(
    prevDispatchingRelations,
    dispatchingRelationId,
    driverId,
    "vehicleMaintenanceRecords",
    (records) => [
      ...records.filter((prev) => prev.id !== newVehicleMaintenanceDatum.id),
      newVehicleMaintenanceDatum,
    ],
  );

export const updateVehicleMaintenanceDataAfterDeletion = (
  prevDispatchingRelations: DispatchingRelation[],
  dispatchingRelationId: string,
  driverId: string,
  newVehicleMaintenanceData: VehicleMaintenanceData[],
) =>
  updateDriverField(
    prevDispatchingRelations,
    dispatchingRelationId,
    driverId,
    "vehicleMaintenanceRecords",
    () => newVehicleMaintenanceData,
  );

export const fromGetVehicleMaintenanceRecordToVehicleMaintenanceData = (
  vehicleMaintenanceRecord: GetVehicleMaintenanceResponse,
): VehicleMaintenanceData => {
  return {
    id: vehicleMaintenanceRecord.vehicleMaintenanceRecordUuid,
    startDate: vehicleMaintenanceRecord.startDate,
    endDate: vehicleMaintenanceRecord.endDate,
    location: vehicleMaintenanceRecord.location,
  };
};

export const getBlankVehicleMaintenanceData = (
  day?: string,
): VehicleMaintenanceData => {
  const startDate = day ?? getCurrentDay();
  return {
    startDate: startDate,
    endDate: startDate,
    location: BLANK_STRING,
  };
};
