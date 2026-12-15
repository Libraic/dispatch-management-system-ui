import { FieldRequirement } from "#/shared/types/propsTypes";
import type {
  DriverRegistrationData,
  DriverRegistrationError,
} from "#/features/drivers/components/Registration/types/driverRegistration.types";
import {
  validateEmail,
  validateMandatoryField,
  validatePhoneNumber,
} from "#/shared/utils/registrationUtils";

/**
 * Validates everything the registration form needs; an empty object means the driver can be saved.
 */
export const getDriverRegistrationErrors = (
  driverRegistrationData: DriverRegistrationData,
): DriverRegistrationError => ({
  ...validateGeneralSection(driverRegistrationData),
  ...validateAssignmentsSection(driverRegistrationData),
});

export const validateGeneralSection = (
  driverRegistrationData: DriverRegistrationData,
) => {
  const driverRegistrationError = {} as DriverRegistrationError;
  const firstNameValidation = validateMandatoryField(
    driverRegistrationData.firstName,
    "first name",
  );
  if (firstNameValidation) {
    driverRegistrationError.firstName = firstNameValidation;
  }

  const lastNameValidation = validateMandatoryField(
    driverRegistrationData.lastName,
    "last name",
  );
  if (lastNameValidation) {
    driverRegistrationError.lastName = lastNameValidation;
  }

  const phoneNumberValidation = validatePhoneNumber(
    driverRegistrationData.phoneNumber,
    FieldRequirement.Mandatory,
    "phone number",
  );
  if (phoneNumberValidation) {
    driverRegistrationError.phoneNumber = phoneNumberValidation;
  }

  const emailValidation = validateEmail(driverRegistrationData.email, true);
  if (emailValidation) {
    driverRegistrationError.email = emailValidation;
  }

  return driverRegistrationError;
};

export const validateAssignmentsSection = (
  driverRegistrationData: DriverRegistrationData,
) => {
  const driverRegistrationError = {} as DriverRegistrationError;
  const dispatcherValidation = validateMandatoryField(
    driverRegistrationData.dispatcherAssignmentData?.uuid,
    "dispatcher",
  );
  if (dispatcherValidation) {
    driverRegistrationError.dispatcher = dispatcherValidation;
  }

  return driverRegistrationError;
};
