export type PhoneCountry = {
  isoCode: string;
  name: string;
  flag: string;
  dialCode: string;
  placeholder: string;
  maxDigits: number;
};

export const PHONE_COUNTRIES: PhoneCountry[] = [
  {
    isoCode: "US",
    name: "United States",
    flag: "🇺🇸",
    dialCode: "+1",
    placeholder: "415 345 678 9",
    maxDigits: 10,
  },
];

export const DEFAULT_PHONE_COUNTRY = PHONE_COUNTRIES[0];
