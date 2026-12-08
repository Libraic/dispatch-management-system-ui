import React, { useContext } from "react";
import type { DriverWorkforce } from "#/features/planner/types/planner-types";
import { PlannerCalendarCell } from "#/features/planner/components/internal/PlannerCalendarCell";
import { TABLE_BORDER_BASE_COLOR } from "#/shared/constants/tailwind/tailwindColors.constants";
import clsx from "clsx";
import {
  PLANNER_GRID_LAYOUT,
  PLANNER_ROW_HEIGHT,
  PLANNER_TEXT_SIZE,
} from "#/features/planner/constants/planner-constants";
import { DriverRowMetadata } from "#/features/planner/components/internal/DriverRowMetadata";
import { DispatchingContext } from "#/features/planner/context/DispatchingContext";
import { LoadBlocksRenderer } from "./LoadBlocksRenderer";
import { VehicleMaintenanceBlocksRenderer } from "./VehicleMaintenanceBlocksRenderer";
import { DaysOffBlocksRenderer } from "./DaysOffBlocksRenderer";

export const PlannerWorkforceRow: React.FC<{
  workforce: DriverWorkforce;
}> = ({ workforce }) => {
  const context = useContext(DispatchingContext);
  const days = context!!.days;
  return (
    <div className="flex flex-row">
      <div className="relative flex flex-row">
        <div
          className={clsx(`
            grid ${PLANNER_GRID_LAYOUT} items-center ${PLANNER_ROW_HEIGHT} bg-gray-50
            border-b-1 ${TABLE_BORDER_BASE_COLOR}
            flex-shrink-0 ${PLANNER_TEXT_SIZE}
          `)}
        >
          <DriverRowMetadata driverLoadData={workforce} />
          {Array.from({ length: 14 }).map((_, index) => (
            <PlannerCalendarCell
              key={index}
              formProps={{
                day: days[index],
                workforce: workforce,
              }}
            />
          ))}
        </div>
        <LoadBlocksRenderer workforce={workforce} />
        <VehicleMaintenanceBlocksRenderer workforce={workforce} />
        <DaysOffBlocksRenderer workforce={workforce} />
      </div>
    </div>
  );
};
