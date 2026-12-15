import type { VehicleMaintenanceErrors } from "#/features/planner/types/plannerTypes";
import { BLANK_STRING } from "#/shared/constants/globalConstants";

export const getBlankVehicleMaintenanceErrors =
  (): VehicleMaintenanceErrors => {
    return {
      locationError: BLANK_STRING,
    };
  };
