import * as React from "react";
import { TableCell } from "#/shared/ui/Table/public/TableCell";
import type { TruckData } from "#/features/trucks/types/truck-api-response-types";
import { TRUCKS_VIEW_COLUMNS_LAYOUT } from "#/features/trucks/constants/trucks-table-constants";
import type { Page } from "#/shared/types/api.types";

export const TrucksTableContent: React.FC<{ trucks: Page<TruckData> }> = ({
  trucks,
}) => {
  return (
    <>
      {trucks.content.map((truck) => (
        <div
          key={truck.uuid}
          className={`
            grid items-center ${TRUCKS_VIEW_COLUMNS_LAYOUT} h-[2.75rem] relative
            border-b border-gray-100
            text-[0.9rem] text-gray-500
            transition-[background-color,box-shadow] duration-150
            hover:z-[1]
            hover:bg-gray-50
            hover:shadow-[0_2px_8px_rgba(16,24,40,0.08)]
          `}
        >
          <TableCell
            data={truck.truckNumber}
            styles="font-medium tabular-nums"
          />
          <TableCell data={truck.vinNumber} styles="tabular-nums" />
          <TableCell data={truck.model} />
          <TableCell data={truck.truckMake} />
          <TableCell data={truck.fuelType} />
          <button
            type="button"
            aria-label="Truck actions"
            className="flex h-8 w-8 items-center justify-center rounded-md text-gray-400 hover:cursor-pointer hover:bg-gray-100 hover:text-gray-700"
          >
            •••
          </button>
        </div>
      ))}
    </>
  );
};
