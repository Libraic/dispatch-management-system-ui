import type {
  DaysOffPeriodData,
  DispatchingRelation,
  DriverWorkforce,
  LoadData,
  VehicleMaintenanceData,
} from "#/features/planner/types/planner-types";
import type { UpsertVehicleMaintenanceRecordRequest } from "#/features/planner/types/vehicle-maintenance-api-request-types";
import {
  changeWorkforceVehicleMaintenanceData,
  updateVehicleMaintenanceDataAfterDeletion,
} from "#/features/planner/utils/vehicle-maintenance-utils";
import { upsertVehicleMaintenanceRecord } from "#/features/planner/api/vehicleMaintenanceService";
import type { UpsertDayOffPeriodRequest } from "#/features/planner/types/days-off-api-request-types";
import { upsertDaysOffPeriod } from "#/features/planner/api/daysOffService";
import {
  changeDaysOffPeriodData,
  updateDaysOffPeriodsAfterDeletions,
} from "#/features/planner/utils/days-off-utils";
import React from "react";
import {
  toLoadDataToDispatcherRelation,
  updateLoadsAfterDeletions,
} from "#/features/planner/utils/loads.utils";
import type { DriverData } from "#/features/drivers/api/api.types";

export const useDispatchingRelationActions = (
  dispatchingRelationId: string,
  setDispatchingRelation: React.Dispatch<
    React.SetStateAction<DispatchingRelation[]>
  >,
) => {
  const upsertLoadFn = async (
    workforce: DriverWorkforce,
    loadData: LoadData,
  ) => {
    setDispatchingRelation((prevDispatcherLoadDataList) => {
      return toLoadDataToDispatcherRelation(
        prevDispatcherLoadDataList,
        dispatchingRelationId,
        loadData,
        workforce.driver,
      );
    });
  };

  const upsertVehicleMaintenanceRecordFn = async (
    vehicleMaintenanceData: VehicleMaintenanceData,
    driverId: string,
    relationId: string,
  ) => {
    const request: UpsertVehicleMaintenanceRecordRequest = {
      vehicleMaintenanceRecordUuid: vehicleMaintenanceData.id,
      relationId: relationId,
      location: vehicleMaintenanceData.location,
      startDate: vehicleMaintenanceData.startDate,
      endDate: vehicleMaintenanceData.endDate,
    };

    const upsertResponse = await upsertVehicleMaintenanceRecord(request);
    if (upsertResponse.error) {
      return upsertResponse.error.message;
    }

    const data = upsertResponse.data!!;
    const newVehicleMaintenanceData: VehicleMaintenanceData = {
      id: data.vehicleMaintenanceRecordUuid,
      location: data.location,
      startDate: data.startDate,
      endDate: data.endDate,
    };

    setDispatchingRelation((prevDispatcherLoadDataList) =>
      changeWorkforceVehicleMaintenanceData(
        prevDispatcherLoadDataList,
        dispatchingRelationId,
        driverId,
        newVehicleMaintenanceData,
      ),
    );

    return null;
  };

  const upsertDaysOffPeriodFn = async (
    daysOffPeriodData: DaysOffPeriodData,
    driverId: string,
    relationId: string,
  ) => {
    const request: UpsertDayOffPeriodRequest = {
      daysOffPeriodId: daysOffPeriodData.id,
      relationId: relationId,
      startDate: daysOffPeriodData.startDate,
      endDate: daysOffPeriodData.endDate,
    };

    const upsertResponse = await upsertDaysOffPeriod(request);
    if (upsertResponse.error) {
      return upsertResponse.error.message;
    }

    const data = upsertResponse.data!!;
    const newDaysOffPeriodData: DaysOffPeriodData = {
      id: data.daysOffPeriodId,
      startDate: data.startDate,
      endDate: data.endDate,
    };
    setDispatchingRelation((prevDispatcherLoadDataList) =>
      changeDaysOffPeriodData(
        prevDispatcherLoadDataList,
        dispatchingRelationId,
        driverId,
        newDaysOffPeriodData,
      ),
    );

    return null;
  };

  const postVehicleMaintenanceRecordDeleteUpdateFn = (
    driverId: string,
    vehicleMaintenanceData: VehicleMaintenanceData[],
  ) => {
    setDispatchingRelation((prevDispatcherLoadDataList) => {
      return updateVehicleMaintenanceDataAfterDeletion(
        prevDispatcherLoadDataList,
        dispatchingRelationId,
        driverId,
        vehicleMaintenanceData,
      );
    });
  };

  const postLoadDeleteUpdateFn = (
    driver: DriverData,
    loadDataList: LoadData[],
  ) => {
    setDispatchingRelation((prevDispatcherLoadDataList) => {
      return updateLoadsAfterDeletions(
        prevDispatcherLoadDataList,
        dispatchingRelationId,
        loadDataList,
        driver,
      );
    });
  };

  const postDaysOffPeriodDeleteUpdateFn = (
    driverId: string,
    daysOffPeriodData: DaysOffPeriodData[],
  ) => {
    setDispatchingRelation((prevDispatcherLoadDataList) => {
      return updateDaysOffPeriodsAfterDeletions(
        prevDispatcherLoadDataList,
        dispatchingRelationId,
        driverId,
        daysOffPeriodData,
      );
    });
  };

  return {
    upsertLoadFn,
    upsertVehicleMaintenanceRecordFn,
    upsertDaysOffPeriodFn,
    postVehicleMaintenanceRecordDeleteUpdateFn,
    postLoadDeleteUpdateFn,
    postDaysOffPeriodDeleteUpdateFn,
  };
};
