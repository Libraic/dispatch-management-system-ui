import { useContext } from "react";
import { DispatcherRow } from "#/features/dispatchers/components/DispatcherRow";
import { DispatchersTableContext } from "#/features/dispatchers/context/DispatchersTableContext";
import {
  DISPATCHERS_VIEW_COLUMNS,
  DISPATCHERS_VIEW_COLUMNS_LAYOUT,
} from "#/features/dispatchers/components/dispatchersTable.constants";

export const DispatchersTable = () => {
  const { dispatchers } = useContext(DispatchersTableContext)!;

  return (
    <div className="h-[30rem] overflow-auto rounded-xl border border-sidebar-divider bg-white">
      <div
        className={`sticky top-0 z-10 grid items-center ${DISPATCHERS_VIEW_COLUMNS_LAYOUT} h-[2.75rem] border-b border-sidebar-divider bg-sidebar-background text-[0.85rem] font-medium text-sidebar-item`}
      >
        {DISPATCHERS_VIEW_COLUMNS.map((column) => (
          <div key={column.key}>{column.label}</div>
        ))}
      </div>
      {dispatchers.content.map((dispatcher) => (
        <DispatcherRow dispatcher={dispatcher} key={dispatcher.id} />
      ))}
    </div>
  );
};
