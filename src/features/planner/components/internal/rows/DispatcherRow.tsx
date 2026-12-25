import React, { useEffect, useState } from "react";
import type { DispatchingRelation } from "#/features/planner/types/plannerTypes";
import type { Activator } from "#/shared/hooks/useActivator";
import { TABLE_BORDER_BASE_COLOR } from "#/shared/constants/tailwind/tailwindColors.constants";
import {
  PLANNER_GRID_LAYOUT,
  PLANNER_ROW_HEIGHT,
  PLANNER_TEXT_SIZE,
} from "#/features/planner/constants/plannerConstants";
import { GoogleIcon } from "#/shared/ui/GoogleIcon/GoogleIcon";
import { formatCurrency, formatNumber } from "#/shared/utils/inputField.utils";
import { formatPhoneNumberInGroups } from "#/shared/utils/phoneNumber.utils";
import { divide } from "#/shared/utils/number.utils";

export const DispatcherRow: React.FC<{
  dispatchingRelation: DispatchingRelation;
  expander: Activator;
}> = ({ dispatchingRelation, expander }) => {
  const [iconLabel, setIconLabel] = useState("chevron_right");

  useEffect(() => {
    const icon = expander.isActive() ? "keyboard_arrow_down" : "chevron_right";
    setIconLabel(icon);
  }, [expander]);

  const handleOnClickFn = () => {
    setIconLabel((prev) => {
      return prev === "chevron_right" ? "keyboard_arrow_down" : "chevron_right";
    });
    expander.change();
  };

  return (
    <div className="relative flex flex-row w-full">
      <div
        className={`absolute mt-[1.2rem] left-[0.4rem] hover:cursor-pointer`}
        onClick={handleOnClickFn}
      >
        <GoogleIcon code={iconLabel} size={1.5} />
      </div>
      <div
        className={`grid ${PLANNER_GRID_LAYOUT} ${PLANNER_TEXT_SIZE} items-center ${PLANNER_ROW_HEIGHT} border-b-1 ${TABLE_BORDER_BASE_COLOR} bg-surface-raised`}
      >
        <div
          className={`flex flex-col items-center justify-center font-normal h-full border-x-1 ${TABLE_BORDER_BASE_COLOR} hover:cursor-pointer select-none`}
          onClick={handleOnClickFn}
        >
          <p>
            {dispatchingRelation.dispatcher &&
              dispatchingRelation.dispatcher.name}
          </p>
          <p className="text-gray-500">
            {dispatchingRelation.dispatcher &&
              formatPhoneNumberInGroups(
                dispatchingRelation.dispatcher.phoneNumber,
              )}
          </p>
        </div>
        <div
          className={`flex items-center justify-center font-light h-full border-r-1 ${TABLE_BORDER_BASE_COLOR}`}
        >
          {formatCurrency(dispatchingRelation.totalRevenue)}
        </div>
        <div
          className={`flex items-center justify-center font-light h-full border-r-1 ${TABLE_BORDER_BASE_COLOR}`}
        >
          {formatNumber(dispatchingRelation.totalLoadedMiles)}
        </div>
        <div
          className={`flex items-center justify-center font-light h-full border-r-1 ${TABLE_BORDER_BASE_COLOR}`}
        >
          {formatCurrency(
            divide(
              dispatchingRelation.totalRevenue,
              dispatchingRelation.totalLoadedMiles,
            ),
          )}
        </div>
        <div
          className={`border-r-1 ${TABLE_BORDER_BASE_COLOR} w-[126rem] h-full`}
        ></div>
      </div>
    </div>
  );
};
