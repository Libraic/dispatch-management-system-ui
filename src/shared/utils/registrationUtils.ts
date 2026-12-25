import * as React from "react";
import { BLANK_STRING } from "#/shared/constants/globalConstants";
import { FieldRequirement } from "#/shared/types/propsTypes";

export const setObjectStringField = <T>(
  setData: React.Dispatch<React.SetStateAction<T>>,
  field: keyof T,
  value: string,
) => {
  setData((prev) => ({
    ...prev,
    [field]: value,
  }));
};

export const validateEmail = (
  value: string | undefined,
  isMandatory: boolean,
) => {
  if (!value || value === BLANK_STRING) {
    return isMandatory ? "The e-mail is required" : undefined;
  }

  const parts = value.split("@");
  if (parts.length !== 2 || !parts[0] || /\s/.test(value)) {
    return "The format of the e-mail is invalid";
  }

  // The domain can have any number of parts (e.g. company.co.uk), but none of them can be empty.
  const domainParts = parts[1].split(".");
  if (domainParts.length < 2 || domainParts.some((part) => !part)) {
    return "The domain of the e-mail is invalid";
  }

  return undefined;
};

export const validateMandatoryField = (
  value: string | undefined,
  fieldName: string,
) => {
  return !value || value === BLANK_STRING
    ? `The ${fieldName} is required.`
    : undefined;
};

export const validatePassword = (password: string, confirmPassword: string) => {
  const passwordMandatoryFieldValidation = validateMandatoryField(
    password,
    "password",
  );
  if (passwordMandatoryFieldValidation !== BLANK_STRING) {
    return passwordMandatoryFieldValidation;
  }

  if (password !== confirmPassword) {
    return "The passwords do not match";
  }

  if (password.length < 8) {
    return "The password has less than 8 characters";
  }

  return BLANK_STRING;
};

export const validatePhoneNumber = (
  value: string | undefined,
  fieldRequirement: FieldRequirement,
  fieldName?: string,
) => {
  if (fieldRequirement === FieldRequirement.Mandatory) {
    const fieldNameToDisplay = fieldName ? fieldName : "phone number";
    return validateMandatoryField(value, fieldNameToDisplay);
  }

  if (value && value !== BLANK_STRING && value.length !== 10) {
    return "The format is invalid.";
  }

  return BLANK_STRING;
};
