import { BLANK_STRING } from "#/shared/constants/globalConstants";
import { USA_PHONE_NUMBER_MAX_DIGITS } from "#/shared/ui/InputField/components/public/PhoneNumberInputField/PhoneNumberInputField.constants";

// Keeps only the digits, dropping the US country code: "+1 (415) 345-6789" -> "4153456789".
// The leading 1 is dropped only when there are too many digits, so that editing the start of a
// number (e.g. removing the 4 from "415") doesn't remove the 1 as well.
export const extractPhoneNumberDigits = (phoneNumber: string) => {
  const digits = phoneNumber.replace(/\D/g, BLANK_STRING);
  const nationalDigits =
    digits.length > USA_PHONE_NUMBER_MAX_DIGITS
      ? digits.replace(/^1/, BLANK_STRING)
      : digits;
  return nationalDigits.slice(0, USA_PHONE_NUMBER_MAX_DIGITS);
};

export const formatPhoneNumberInGroups = (phoneNumber?: string) => {
  if (!phoneNumber) {
    return undefined;
  }

  const digits = extractPhoneNumberDigits(phoneNumber);
  const areaCode = digits.substring(0, 3);
  const prefix = digits.substring(3, 6);
  const lineNumber = digits.substring(6, digits.length);
  if (!prefix) {
    return areaCode;
  }

  if (!lineNumber) {
    return `(${areaCode}) ${prefix}`;
  }

  return `(${areaCode}) ${prefix}-${lineNumber}`;
};
