import * as React from "react";
import {
  TRUCKS_VIEW_COLUMNS,
  TRUCKS_VIEW_COLUMNS_LAYOUT,
} from "#/features/trucks/constants/trucks-table-constants";
import type { TruckData } from "#/features/trucks/types/truck-api-response-types";
import { TrucksTableContent } from "#/features/trucks/components/View/internal/TrucksTableContent";
import type { Page } from "#/shared/types/api.types";

export const TrucksTable: React.FC<{ trucks: Page<TruckData> }> = ({
  trucks,
}) => {
  return (
    <div className="h-[30rem] overflow-auto rounded-xl border border-sidebar-divider bg-white">
      <div
        className={`sticky top-0 z-10 grid items-center ${TRUCKS_VIEW_COLUMNS_LAYOUT} h-[2.75rem] border-b border-sidebar-divider bg-sidebar-background text-[0.85rem] font-medium text-sidebar-item`}
      >
        {TRUCKS_VIEW_COLUMNS.map((column) => (
          <div key={column.key}>{column.label}</div>
        ))}
      </div>
      <TrucksTableContent trucks={trucks} />
    </div>
  );
};
