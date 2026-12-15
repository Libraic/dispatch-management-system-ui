import * as React from "react";
import {
  TRAILERS_VIEW_COLUMNS,
  TRAILERS_VIEW_COLUMNS_LAYOUT,
} from "#/features/trailers/constants/trailers-table-constants";
import type { TrailerData } from "#/features/trailers/types/trailer-api-response-types";
import { TrailersTableContent } from "#/features/trailers/components/View/internal/TrailerTableContent";
import type { Page } from "#/shared/types/api.types";

export const TrailersTable: React.FC<{ trailers: Page<TrailerData> }> = ({
  trailers,
}) => {
  return (
    <div className="h-[30rem] overflow-auto rounded-xl border border-sidebar-divider bg-white">
      <div
        className={`sticky top-0 z-10 grid items-center ${TRAILERS_VIEW_COLUMNS_LAYOUT} h-[2.75rem] border-b border-sidebar-divider bg-sidebar-background text-[0.85rem] font-medium text-sidebar-item`}
      >
        {TRAILERS_VIEW_COLUMNS.map((column) => (
          <div key={column.key}>{column.label}</div>
        ))}
      </div>
      <TrailersTableContent trailers={trailers} />
    </div>
  );
};
