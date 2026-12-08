import { TableHead } from "#/shared/ui/Table/public/TableHead";
import {
  TRUCKS_VIEW_COLUMNS,
  TRUCKS_VIEW_COLUMNS_LAYOUT,
} from "#/features/trucks/constants/trucks-table-constants";
import * as React from "react";
import type { TruckData } from "#/features/trucks/types/truck-api-response-types";
import { TrucksTableContent } from "#/features/trucks/components/View/internal/TrucksTableContent";
import type { Page } from "#/shared/types/api.types";

export const TrucksTable: React.FC<{ trucks: Page<TruckData> }> = ({
  trucks,
}) => {
  return (
    <div className="overflow-x-auto h-[30rem]">
      <div className="text-solid-black">
        <TableHead
          layout={TRUCKS_VIEW_COLUMNS_LAYOUT}
          columns={TRUCKS_VIEW_COLUMNS}
        />
        <TrucksTableContent trucks={trucks} />
      </div>
    </div>
  );
};
