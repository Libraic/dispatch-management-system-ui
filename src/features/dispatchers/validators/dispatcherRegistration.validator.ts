import { FieldRequirement } from "#/shared/types/propsTypes";
import type {
  DispatcherRegistrationData,
  DispatcherRegistrationErrorData,
} from "#/features/dispatchers/api/dispatcher.api.types";
import {
  validateEmail,
  validateMandatoryField,
  validatePhoneNumber,
} from "#/shared/utils/registrationUtils";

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
    FieldRequirement.Mandatory,
    "phone number",
  );
  if (phoneNumberValidation) {
    errors.phoneNumber = phoneNumberValidation;
  }

  const emailValidation = validateEmail(
    dispatcherRegistrationData.email,
    false,
  );
  if (emailValidation) {
    errors.email = emailValidation;
  }

  return errors;
};
