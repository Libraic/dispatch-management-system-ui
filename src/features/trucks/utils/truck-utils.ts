import { BLANK_STRING } from "#/shared/constants/global-constants";
import * as React from "react";
import type {
  TruckRegistrationData,
  TruckRegistrationError,
} from "#/features/trucks/types/truck-registration-types";
import type { UpsertTruckRequest } from "#/features/trucks/types/truck-api-request-types";

export const getBlankTruckRegistrationErrors = (): TruckRegistrationError => {
  return {
    truckNumber: BLANK_STRING,
    vinNumber: BLANK_STRING,
    truckYear: BLANK_STRING,
    weight: BLANK_STRING,
  };
};

export const setTruckDataField = (
  setTruckData: React.Dispatch<React.SetStateAction<TruckRegistrationData>>,
  field: keyof TruckRegistrationData,
  value: string | number,
) => {
  setTruckData((prev) => ({ ...prev, [field]: value }));
};

export const getUpsertTruckRequest = (
  truckData: TruckRegistrationData,
  companyUuid: string,
): UpsertTruckRequest => {
  return {
    id: truckData.id,
    companyUuid: companyUuid,
    truckNumber: truckData.truckNumber,
    vinNumber: truckData.vinNumber,
    model: truckData.model,
    truckYear: truckData.truckYear,
    truckMake: truckData.truckMake,
    fuelType: truckData.fuelType,
    color: truckData.color,
    weight: truckData.weight,
  };
};
