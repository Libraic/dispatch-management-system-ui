import type { DispatcherData } from "#/features/dispatchers/types/dispatcherApiResponseTypes";
import type { LoadStatus } from "#/features/planner/types/plannerTypes";
import type { GetVehicleMaintenanceResponse } from "#/features/planner/types/vehicleMaintenanceApiResponseTypes";
import type { GetDaysOffPeriodResponse } from "#/features/planner/types/daysOffApiResponseTypes";
import type { DriverData } from "#/features/drivers/api/api.types";

export type ApiLoadLocation = {
  label?: string;
  date?: string;
  location?: string;
  order?: number;
  time?: string;
  address?: string;
  timezone?: string;
};

export type UpsertLoadRequest = {
  loadUuid?: string;
  loadNumber?: string;
  relationUuid?: string;
  revenue?: string;
  loadedMiles?: string;
  emptyMiles?: string;
  broker?: string;
  pickUpLocation?: string;
  deliveryLocation?: string;
  pickUpDate?: string;
  deliveryDate?: string;
  representative?: string;
  representativeContactNumber?: string;
  loadStatus?: LoadStatus;
  locations?: ApiLoadLocation[];
};

export type UpsertLoadResponse = {
  loadNumber: string;
  loadUuid: string;
  startDate: string;
  endDate: string;
  revenue: number;
  loadedMiles: number;
  emptyMiles: number;
  broker: string;
  representative: string;
  representativeContactNumber: string;
  loadStatus: LoadStatus;
  locations: ApiLoadLocation[];
};

export type GetLoadResponse = {
  loadNumber?: string;
  loadUuid?: string;
  revenue?: number;
  loadedMiles?: number;
  emptyMiles?: number;
  broker?: string;
  representative?: string;
  representativeContactNumber?: string;
  loadStatus?: LoadStatus;
  startDate?: string;
  endDate?: string;
  locations?: ApiLoadLocation[];
};

export type WorkforceData = {
  relationUuid: string;
  driver: DriverData;
  loads: GetLoadResponse[];
  vehicleMaintenanceRecords: GetVehicleMaintenanceResponse[];
  daysOffPeriods: GetDaysOffPeriodResponse[];
};

export type GetDispatchingDataResponse = {
  dispatcher: DispatcherData;
  workforceData: WorkforceData[];
};

export interface GetLoadStartingPointResponse {
  location: string;
  timezone: string;
  address?: string;
}
