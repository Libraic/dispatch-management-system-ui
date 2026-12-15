import { getBlankTruckRegistrationErrors } from "#/features/trucks/utils/truck-utils";
import {
  TRUCK_NUMBER_IS_MANDATORY,
  TRUCK_WEIGHT_INVALID,
  TRUCK_YEAR_INVALID,
  VIN_NUMBER_IS_MANDATORY,
} from "#/shared/constants/error-message-constants";
import type {
  TruckRegistrationData,
  TruckRegistrationError,
} from "#/features/trucks/types/truck-registration-types";

const isPositiveNumber = (value: string) => Number(value) > 0;

export const validateTruckRegistrationData = (
  data: TruckRegistrationData,
): TruckRegistrationError | null => {
  const errors = getBlankTruckRegistrationErrors();
  let wasErrorFound = false;
  if (!data.truckNumber?.trim()) {
    errors.truckNumber = TRUCK_NUMBER_IS_MANDATORY;
    wasErrorFound = true;
  }

  if (!data.vinNumber?.trim()) {
    errors.vinNumber = VIN_NUMBER_IS_MANDATORY;
    wasErrorFound = true;
  }

  if (data.truckYear && !isPositiveNumber(data.truckYear)) {
    errors.truckYear = TRUCK_YEAR_INVALID;
    wasErrorFound = true;
  }

  if (data.weight && !isPositiveNumber(data.weight)) {
    errors.weight = TRUCK_WEIGHT_INVALID;
    wasErrorFound = true;
  }

  return wasErrorFound ? errors : null;
};
