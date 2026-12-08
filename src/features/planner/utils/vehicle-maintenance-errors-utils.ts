import type { VehicleMaintenanceErrors } from "#/features/planner/types/planner-types";
import { BLANK_STRING } from "#/shared/constants/global-constants";

export const getBlankVehicleMaintenanceErrors =
  (): VehicleMaintenanceErrors => {
    return {
      locationError: BLANK_STRING,
    };
  };
