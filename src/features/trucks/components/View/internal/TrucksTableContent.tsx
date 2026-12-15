import * as React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTruckEditorRoute } from "#/shared/routes/routes";
import { TableCell } from "#/shared/ui/Table/public/TableCell";
import type { TruckData } from "#/features/trucks/types/truck-api-response-types";
import { TRUCKS_VIEW_COLUMNS_LAYOUT } from "#/features/trucks/constants/trucks-table-constants";
import type { Page } from "#/shared/types/api.types";

export const TrucksTableContent: React.FC<{ trucks: Page<TruckData> }> = ({
  trucks,
}) => {
  const navigate = useNavigate();
  const { companyUuid } = useParams();
  const openTruckEditor = (truckId: string) =>
    navigate(`/${companyUuid!}${getTruckEditorRoute(truckId)}`);

  return (
    <>
      {trucks.content.map((truck) => (
        <div
          key={truck.uuid}
          role="button"
          tabIndex={0}
          onClick={() => openTruckEditor(truck.uuid)}
          className={`
            grid cursor-pointer items-center ${TRUCKS_VIEW_COLUMNS_LAYOUT} h-[2.75rem] relative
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
            onClick={(event) => event.stopPropagation()}
            className="flex h-8 w-8 items-center justify-center rounded-md text-gray-400 hover:cursor-pointer hover:bg-gray-100 hover:text-gray-700"
          >
            •••
          </button>
        </div>
      ))}
    </>
  );
};
