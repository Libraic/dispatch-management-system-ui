import type {
  DispatcherRegistrationData,
  DispatcherRegistrationErrorData,
} from "#/features/dispatchers/types/dispatcher-registration-types";
import {
  validateMandatoryField,
  validatePhoneNumber,
} from "#/shared/utils/registration-utils";
import { cleanPhoneNumber } from "#/shared/utils/inputField.utils";

export const validateDispatcherRegistrationData = (
  dispatcherRegistrationData: DispatcherRegistrationData,
) => {
  const errors: DispatcherRegistrationErrorData = {};
  const nameValidation = validateMandatoryField(
    dispatcherRegistrationData.name,
    "name",
  );
  if (nameValidation) {
    errors.name = nameValidation;
  }

  const phoneNumberValidation = validatePhoneNumber(
    cleanPhoneNumber(dispatcherRegistrationData.phoneNumber),
    "mandatory",
    "phone number",
  );
  if (phoneNumberValidation) {
    errors.phoneNumber = phoneNumberValidation;
  }

  return errors;
};
