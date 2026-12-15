import type {
  DispatcherRegistrationData,
  DispatcherRegistrationErrorData,
} from "#/features/dispatchers/api/dispatcher.api.types";
import {
  validateMandatoryField,
  validatePhoneNumber,
} from "#/shared/utils/registration-utils";

/**
 * Validates everything the registration form needs; an empty object means the dispatcher can be saved.
 */
export const getDispatcherRegistrationErrors = (
  dispatcherRegistrationData: DispatcherRegistrationData,
): DispatcherRegistrationErrorData => {
  const errors: DispatcherRegistrationErrorData = {};
  const nameValidation = validateMandatoryField(
    dispatcherRegistrationData.name,
    "name",
  );
  if (nameValidation) {
    errors.name = nameValidation;
  }

  const phoneNumberValidation = validatePhoneNumber(
    dispatcherRegistrationData.phoneNumber,
    "mandatory",
    "phone number",
  );
  if (phoneNumberValidation) {
    errors.phoneNumber = phoneNumberValidation;
  }

  return errors;
};
