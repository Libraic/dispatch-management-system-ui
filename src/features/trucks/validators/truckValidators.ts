import { getBlankTruckRegistrationErrors } from "#/features/trucks/utils/truckUtils";
import {
  TRUCK_MAKE_IS_MANDATORY,
  TRUCK_NUMBER_IS_MANDATORY,
  TRUCK_YEAR_INVALID,
} from "#/shared/constants/errorMessageConstants";
import type {
  TruckRegistrationData,
  TruckRegistrationError,
} from "#/features/trucks/types/truckRegistrationTypes";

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

  if (!data.truckMake?.trim()) {
    errors.truckMake = TRUCK_MAKE_IS_MANDATORY;
    wasErrorFound = true;
  }

  if (data.truckYear && !isPositiveNumber(data.truckYear)) {
    errors.truckYear = TRUCK_YEAR_INVALID;
    wasErrorFound = true;
  }

  return wasErrorFound ? errors : null;
};
