import { HYPHEN } from "#/shared/constants/global-constants";

export const getInputTagNameFromLabel = (label: string) =>
  label.toLowerCase().replace(" ", HYPHEN);
