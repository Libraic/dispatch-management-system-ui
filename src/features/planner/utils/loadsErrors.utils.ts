import { FieldRequirement } from "#/shared/types/propsTypes";
import type {
  LoadData,
  LoadDataError,
  LoadLocationError,
} from "#/features/planner/types/plannerTypes";
import { BLANK_STRING } from "#/shared/constants/globalConstants";
import { validatePhoneNumber } from "#/shared/utils/registrationUtils";
import {
  BROKER_REQUIRED_ERROR,
  LOAD_NUMBER_REQUIRED_ERROR,
  LOCATION_REQUIRED,
  LOCATIONS_CHRONOLOGICAL_ORDER_ERROR,
  MILES_REQUIRED_ERROR,
  REVENUE_REQUIRED_ERROR,
} from "#/features/planner/constants/validationMessages.constants";
import { extractPhoneNumberDigits } from "#/shared/utils/phoneNumber.utils";

export const getErrorsIfPresent = (loadData: LoadData) => {
  const loadErrors: LoadDataError = {};

  if (loadData.loadNumber === BLANK_STRING) {
    loadErrors.loadNumberError = LOAD_NUMBER_REQUIRED_ERROR;
  }
  if (loadData.revenue === BLANK_STRING) {
    loadErrors.revenueError = REVENUE_REQUIRED_ERROR;
  }
  if (loadData.loadedMiles === BLANK_STRING) {
    loadErrors.loadedMilesError = MILES_REQUIRED_ERROR;
  }
  if (loadData.broker === BLANK_STRING) {
    loadErrors.brokerError = BROKER_REQUIRED_ERROR;
  }

  const representativeContactNumber = loadData.representativeContactNumber
    ? extractPhoneNumberDigits(loadData.representativeContactNumber)
    : BLANK_STRING;
  const representativeContactNumberValidation = validatePhoneNumber(
    representativeContactNumber,
    FieldRequirement.Optional,
  );
  if (representativeContactNumberValidation !== BLANK_STRING) {
    loadErrors.representativeContactNumberError =
      representativeContactNumberValidation;
  }

  const locationErrors = new Map<string, LoadLocationError>();
  for (let i = 0; i < loadData.locations.length; i++) {
    const currentLocation = loadData.locations[i];
    const locationError: LoadLocationError = {};
    if (i > 0 && currentLocation.date < loadData.locations[i - 1].date) {
      locationError.dateError = LOCATIONS_CHRONOLOGICAL_ORDER_ERROR;
    }
    if (currentLocation.location === BLANK_STRING) {
      locationError.locationError = LOCATION_REQUIRED;
    }

    if (Object.keys(locationError).length !== 0) {
      locationErrors.set(currentLocation.uuid, locationError);
    }
  }

  if (locationErrors.size !== 0) {
    loadErrors.locationsErrors = locationErrors;
  }

  return loadErrors;
};
