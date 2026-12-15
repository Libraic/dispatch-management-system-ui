import * as React from "react";
import { TableCell } from "#/shared/ui/Table/public/TableCell";
import type { TrailerData } from "#/features/trailers/types/trailer-api-response-types";
import { TRAILERS_VIEW_COLUMNS_LAYOUT } from "#/features/trailers/constants/trailers-table-constants";
import type { Page } from "#/shared/types/api.types";

export const TrailersTableContent: React.FC<{
  trailers: Page<TrailerData>;
}> = ({ trailers }) => {
  return (
    <>
      {trailers.content.map((trailer) => (
        <div
          key={trailer.uuid}
          className={`
            grid items-center ${TRAILERS_VIEW_COLUMNS_LAYOUT} h-[2.75rem] relative
            border-b border-gray-100
            text-[0.9rem] text-gray-500
            transition-[background-color,box-shadow] duration-150
            hover:z-[1]
            hover:bg-gray-50
            hover:shadow-[0_2px_8px_rgba(16,24,40,0.08)]
          `}
        >
          <TableCell
            data={trailer.trailerNumber}
            styles="font-medium tabular-nums"
          />
          <TableCell data={trailer.vinNumber} styles="tabular-nums" />
          <TableCell data={trailer.trailerYear} styles="tabular-nums" />
          <TableCell data={trailer.equipmentType} />
          <TableCell data={trailer.trailerMake} />
          <button
            type="button"
            aria-label="Trailer actions"
            className="flex h-8 w-8 items-center justify-center rounded-md text-gray-400 hover:cursor-pointer hover:bg-gray-100 hover:text-gray-700"
          >
            •••
          </button>
        </div>
      ))}
    </>
  );
};
