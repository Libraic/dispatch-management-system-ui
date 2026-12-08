import React from "react";
import { useActivator } from "#/shared/hooks/useActivator";
import { type SchedulableFormProps } from "#/features/planner/types/planner-types";
import { SchedulableModal } from "./forms/SchedulableModal";
import { useToast } from "#/shared/ui/Toast/useToast";
import { ToastRenderer } from "#/shared/ui/Toast/ToastRenderer";
import { PLANNER_ROW_HEIGHT } from "#/features/planner/constants/planner-constants";
import { TABLE_BORDER_BASE_COLOR } from "#/shared/constants/tailwind/tailwindColors.constants";

type PlannerCalendarCellProps = {
  formProps: SchedulableFormProps;
};

export const PlannerCalendarCell: React.FC<PlannerCalendarCellProps> = ({
  formProps,
}) => {
  const toast = useToast();
  const loadFormActivator = useActivator();
  return (
    <React.Fragment>
      <div
        className={`${TABLE_BORDER_BASE_COLOR} border-b-1 border-r-1 flex items-center justify-center whitespace-pre-line text-center text-[0.75rem] hover:cursor-pointer select-none flex-shrink-0 ${PLANNER_ROW_HEIGHT} font-bold text-black/75`}
        onDoubleClick={() => loadFormActivator.change()}
      ></div>
      {loadFormActivator.isActive() && (
        <SchedulableModal
          deactivate={loadFormActivator.deactivate}
          props={formProps}
        />
      )}
      <ToastRenderer toast={toast} />
    </React.Fragment>
  );
};
