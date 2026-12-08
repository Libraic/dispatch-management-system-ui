import { BLANK_STRING } from "#/shared/constants/global-constants";

const PHONE_NUMBER_GROUP_SIZE = 3;

// Keeps only the digits (up to maxDigits) and groups them by three: "12345" -> "123 45".
export const formatPhoneNumberInGroups = (
  phoneNumber: string,
  maxDigits: number,
) => {
  const digits = phoneNumber.replace(/\D/g, BLANK_STRING).slice(0, maxDigits);
  const groupPattern = new RegExp(`.{1,${PHONE_NUMBER_GROUP_SIZE}}`, "g");
  return digits.match(groupPattern)?.join(" ") ?? BLANK_STRING;
};
