import type { DispatcherRegistrationData } from "#/features/dispatchers/types/dispatcher-registration-types";
import { BLANK_STRING } from "#/shared/constants/global-constants";

export const getBlankDispatcherRegistrationData =
  (): DispatcherRegistrationData => {
    return {
      name: BLANK_STRING,
      phoneNumber: BLANK_STRING,
    };
  };
