import { DOLLAR_SIGN } from "#/shared/constants/globalConstants";
import { DEFAULT_LOCALE } from "#/shared/constants/dateConstants";

export const formatCurrency = (number: number) => {
  return `${DOLLAR_SIGN} ${formatNumber(number)}`;
};

export const formatNumber = (number: number) => {
  return new Intl.NumberFormat(DEFAULT_LOCALE).format(number);
};
