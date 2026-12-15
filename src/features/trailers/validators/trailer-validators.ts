import type {
  TrailerRegistrationData,
  TrailerRegistrationError,
} from "#/features/trailers/types/trailer-registration-types";
import { getBlankTrailerRegistrationErrors } from "#/features/trailers/utils/trailer-utils";
import {
  EQUIPMENT_SIZE_INVALID,
  EQUIPMENT_SIZE_IS_MANDATORY,
  EQUIPMENT_TYPE_IS_MANDATORY,
  MAX_WEIGHT_INVALID,
  MAX_WEIGHT_IS_MANDATORY,
  PALLET_CAPACITY_INVALID,
  TRAILER_NUMBER_IS_MANDATORY,
  TRAILER_YEAR_INVALID,
  VIN_NUMBER_IS_MANDATORY,
} from "#/shared/constants/error-message-constants";

const isPositiveNumber = (value: string) => Number(value) > 0;

export const validateTrailerRegistrationData = (
  data: TrailerRegistrationData,
): TrailerRegistrationError | null => {
  const errors = getBlankTrailerRegistrationErrors();
  let wasErrorFound = false;
  if (!data.trailerNumber?.trim()) {
    errors.trailerNumber = TRAILER_NUMBER_IS_MANDATORY;
    wasErrorFound = true;
  }

  if (!data.vinNumber?.trim()) {
    errors.vinNumber = VIN_NUMBER_IS_MANDATORY;
    wasErrorFound = true;
  }

  if (data.trailerYear && !isPositiveNumber(data.trailerYear)) {
    errors.trailerYear = TRAILER_YEAR_INVALID;
    wasErrorFound = true;
  }

  if (!data.equipmentType?.trim()) {
    errors.equipmentType = EQUIPMENT_TYPE_IS_MANDATORY;
    wasErrorFound = true;
  }

  if (!data.equipmentSize?.trim()) {
    errors.equipmentSize = EQUIPMENT_SIZE_IS_MANDATORY;
    wasErrorFound = true;
  } else if (!isPositiveNumber(data.equipmentSize)) {
    errors.equipmentSize = EQUIPMENT_SIZE_INVALID;
    wasErrorFound = true;
  }

  if (data.palletCapacity && !isPositiveNumber(data.palletCapacity)) {
    errors.palletCapacity = PALLET_CAPACITY_INVALID;
    wasErrorFound = true;
  }

  if (!data.maxWeight?.trim()) {
    errors.maxWeight = MAX_WEIGHT_IS_MANDATORY;
    wasErrorFound = true;
  } else if (!isPositiveNumber(data.maxWeight)) {
    errors.maxWeight = MAX_WEIGHT_INVALID;
    wasErrorFound = true;
  }

  return wasErrorFound ? errors : null;
};
