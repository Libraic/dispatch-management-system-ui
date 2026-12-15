import { HYPHEN } from "#/shared/constants/globalConstants";

export const getInputTagNameFromLabel = (label: string) =>
  label.toLowerCase().replace(" ", HYPHEN);
