import { LocationLabel } from "#/features/planner/types/plannerTypes";
import { LoadStatus } from "#/features/planner/types/plannerTypes";
import type {
  DispatchingRelation,
  DriverWorkforce,
  LoadData,
  LoadLocationData,
} from "#/features/planner/types/plannerTypes";
import {
  fromApiLoadLocationsToLoadLocationsData,
  getInitialLoadLocations,
} from "#/features/planner/utils/location.utils";
import { BLANK_STRING } from "#/shared/constants/globalConstants";
import {
  getCurrentDay,
  getNextDayFromCurrentDate,
} from "#/shared/utils/dateUtils";
import type { LocationDetails } from "#/features/planner/types/location.types";
import type { LoadCreationType } from "#/features/planner/types/plannerTypes";
import type { GetLoadResponse } from "#/features/planner/types/load.api.types";
import type { DriverData } from "#/features/drivers/api/api.types";

export const toLoadDataToDispatcherRelation = (
  prevDispatcherLoadDataList: DispatchingRelation[],
  dispatcherLoadDataIdentifier: string,
  newLoadDatum: LoadData,
  driver: DriverData,
) => {
  const newDispatcherLoadDataList: DispatchingRelation[] = [];
  for (const prevDispatcherLoadData of prevDispatcherLoadDataList) {
    if (prevDispatcherLoadData.id !== dispatcherLoadDataIdentifier) {
      newDispatcherLoadDataList.push(prevDispatcherLoadData);
    } else {
      const newDriverLoadDataList: DriverWorkforce[] = [];
      for (const workforce of prevDispatcherLoadData.workforceUnits) {
        if (workforce.driver.uuid !== driver.uuid) {
          newDriverLoadDataList.push(workforce);
        } else {
          let driverTotalMiles = 0;
          let driverTotalRevenue = 0;
          const loads = workforce.loads.filter(
            (loadDatum) => loadDatum.id !== newLoadDatum.id,
          );
          loads.push(newLoadDatum);
          const startDateObject = prevDispatcherLoadData.startDate;
          const endDateObject = prevDispatcherLoadData.endDate;
          for (const loadDatum of loads) {
            if (
              shouldConsiderRevenueAndMiles(
                startDateObject,
                endDateObject,
                loadDatum.startDate,
              )
            ) {
              driverTotalRevenue += parseFloat(loadDatum.revenue);
              const loadedMiles = parseFloat(loadDatum.loadedMiles);
              const emptyMiles = loadDatum.emptyMiles
                ? parseFloat(loadDatum.emptyMiles)
                : 0;
              driverTotalMiles += loadedMiles + emptyMiles;
            }
          }

          newDriverLoadDataList.push({
            ...workforce,
            totalRevenue: driverTotalRevenue,
            totalLoadedMiles: driverTotalMiles,
            driver: driver,
            loads: loads,
          });
        }
      }

      let dispatcherTotalMiles = 0;
      let dispatcherTotalRevenue = 0;
      for (const driverLoadDatum of newDriverLoadDataList) {
        dispatcherTotalMiles += driverLoadDatum.totalLoadedMiles;
        dispatcherTotalRevenue += driverLoadDatum.totalRevenue;
      }
      newDispatcherLoadDataList.push({
        ...prevDispatcherLoadData,
        totalLoadedMiles: dispatcherTotalMiles,
        totalRevenue: dispatcherTotalRevenue,
        workforceUnits: newDriverLoadDataList,
      });
    }
  }

  return newDispatcherLoadDataList;
};

export const updateLoadsAfterDeletions = (
  prevDispatcherLoadDataList: DispatchingRelation[],
  dispatcherLoadDataIdentifier: string,
  newLoadData: LoadData[],
  driver: DriverData,
) => {
  const newDispatcherLoadDataList: DispatchingRelation[] = [];
  for (const prevDispatcherLoadData of prevDispatcherLoadDataList) {
    if (prevDispatcherLoadData.id !== dispatcherLoadDataIdentifier) {
      newDispatcherLoadDataList.push(prevDispatcherLoadData);
    } else {
      const newDriverLoadDataList: DriverWorkforce[] = [];
      for (const currentDriverLoadData of prevDispatcherLoadData.workforceUnits) {
        if (currentDriverLoadData.driver!!.uuid !== driver.uuid) {
          newDriverLoadDataList.push(currentDriverLoadData);
        } else {
          let driverTotalMiles = 0;
          let driverTotalRevenue = 0;
          for (const loadDatum of newLoadData) {
            const weekStart = prevDispatcherLoadData.startDate;
            const weekEnd = prevDispatcherLoadData.endDate;
            if (
              shouldConsiderRevenueAndMiles(
                weekStart,
                weekEnd,
                loadDatum.startDate,
              )
            ) {
              driverTotalRevenue += parseFloat(loadDatum.revenue);
              const loadedMiles = parseFloat(loadDatum.loadedMiles);
              const emptyMiles = loadDatum.emptyMiles
                ? parseFloat(loadDatum.emptyMiles)
                : 0;
              driverTotalMiles += loadedMiles + emptyMiles;
            }
          }

          newDriverLoadDataList.push({
            ...currentDriverLoadData,
            totalRevenue: driverTotalRevenue,
            totalLoadedMiles: driverTotalMiles,
            driver: driver,
            loads: newLoadData,
          });
        }
      }

      let dispatcherTotalMiles = 0;
      let dispatcherTotalRevenue = 0;
      for (const driverLoadDatum of newDriverLoadDataList) {
        dispatcherTotalMiles += driverLoadDatum.totalLoadedMiles;
        dispatcherTotalRevenue += driverLoadDatum.totalRevenue;
      }
      newDispatcherLoadDataList.push({
        ...prevDispatcherLoadData,
        totalLoadedMiles: dispatcherTotalMiles,
        totalRevenue: dispatcherTotalRevenue,
        workforceUnits: newDriverLoadDataList,
      });
    }
  }

  return newDispatcherLoadDataList;
};

export const fromGetLoadResponseToLoadData = (
  loadResponse: GetLoadResponse,
  day?: string,
  loadCreationType?: LoadCreationType,
): LoadData => {
  const startDate = loadResponse.startDate
    ? loadResponse.startDate
    : (day ?? getCurrentDay());
  const endDate = loadResponse.endDate
    ? loadResponse.endDate
    : getNextDayFromCurrentDate(startDate);
  return {
    id: loadResponse.loadUuid,
    loadNumber: loadResponse.loadNumber ?? BLANK_STRING,
    revenue: `${loadResponse.revenue ?? BLANK_STRING}`,
    loadedMiles: `${loadResponse.loadedMiles ?? BLANK_STRING}`,
    emptyMiles: loadResponse.emptyMiles?.toString(),
    broker: loadResponse.broker ?? BLANK_STRING,
    representative: loadResponse.representative ?? undefined,
    representativeContactNumber: loadResponse.representativeContactNumber,
    loadStatus: loadResponse.loadStatus ?? LoadStatus.Booked,
    startDate: startDate,
    endDate: endDate,
    locations: fromApiLoadLocationsToLoadLocationsData(
      loadResponse.locations,
      day,
      loadCreationType,
    ),
  };
};

export const getBlankLoadData = (
  day: string,
  locationDetails?: LocationDetails,
): LoadData => {
  const startDate = day;
  const endDate = getNextDayFromCurrentDate(startDate);
  return {
    loadNumber: BLANK_STRING,
    broker: BLANK_STRING,
    startDate: startDate,
    endDate: endDate,
    revenue: BLANK_STRING,
    loadedMiles: BLANK_STRING,
    loadStatus: LoadStatus.Dispatched,
    locations: getInitialLoadLocations(startDate, locationDetails),
  };
};

export const getFirstPickUpLocation = (locations: LoadLocationData[]) => {
  for (const location of locations) {
    if (location.label === LocationLabel.PickUp) {
      return location;
    }
  }

  return undefined;
};

export const getLastDeliveryLocation = (locations: LoadLocationData[]) => {
  for (let i = locations.length - 1; i >= 0; i--) {
    if (locations[i].label === LocationLabel.Delivery) {
      return locations[i];
    }
  }

  return undefined;
};

export const shouldConsiderRevenueAndMiles = (
  weekStart: string,
  weekEnd: string,
  loadStart?: string,
) => {
  return loadStart && loadStart >= weekStart && loadStart <= weekEnd;
};
