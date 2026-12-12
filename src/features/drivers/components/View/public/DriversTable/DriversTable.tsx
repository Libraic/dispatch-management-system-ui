import { DriversTableContent } from "#/features/drivers/components/View/internal/DriversTableContent";
import {
  DRIVERS_VIEW_COLUMNS,
  DRIVERS_VIEW_COLUMNS_LAYOUT,
} from "#/features/drivers/components/View/public/DriversTable/driversTable.constants";

export const DriversTable = () => {
  return (
    <div className="h-[30rem] overflow-auto rounded-xl border border-sidebar-divider bg-white">
      <div
        className={`sticky top-0 z-10 grid items-center ${DRIVERS_VIEW_COLUMNS_LAYOUT} h-[2.75rem] border-b border-sidebar-divider bg-sidebar-background text-[0.85rem] font-medium text-sidebar-item`}
      >
        {DRIVERS_VIEW_COLUMNS.map((column) => (
          <div key={column.key}>{column.label}</div>
        ))}
      </div>
      <DriversTableContent />
    </div>
  );
};
