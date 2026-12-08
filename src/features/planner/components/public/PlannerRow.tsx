import { useActivator } from "#/shared/hooks/useActivator";
import React from "react";
import type { DispatchingRelation } from "#/features/planner/types/planner-types";
import { BLANK_SPACE } from "#/shared/constants/global-constants";
import { DispatcherRow } from "#/features/planner/components/internal/rows/DispatcherRow";
import { PlannerWorkforceRow } from "#/features/planner/components/internal/rows/PlannerWorkforceRow";
import { generateUuid } from "#/shared/utils/general-utils";
import { DispatchingContext } from "#/features/planner/context/DispatchingContext";
import type { DispatchingContextData } from "#/features/planner/context/DispatchingContextData";
import { useDispatchingRelationActions } from "#/features/planner/hooks/useDispatchingRelationActions";

type PlannerRowProps = {
  days: string[];
  timezone: string;
  dispatchingRelation: DispatchingRelation;
  setDispatchingRelation: React.Dispatch<
    React.SetStateAction<DispatchingRelation[]>
  >;
};

export const PlannerRow: React.FC<PlannerRowProps> = ({
  days,
  dispatchingRelation,
  setDispatchingRelation,
  timezone,
}) => {
  const updatedDays = days.map((day) => day.split(BLANK_SPACE)[1]);
  const activator = useActivator(true);
  const dispatchingRelationId = dispatchingRelation.id;

  const {
    upsertLoadFn,
    upsertVehicleMaintenanceRecordFn,
    upsertDaysOffPeriodFn,
    postLoadDeleteUpdateFn,
    postVehicleMaintenanceRecordDeleteUpdateFn,
    postDaysOffPeriodDeleteUpdateFn,
  } = useDispatchingRelationActions(
    dispatchingRelationId,
    setDispatchingRelation,
  );

  const dispatchingContextData: DispatchingContextData = {
    days: updatedDays,
    timezone,
    upsertLoadFn,
    upsertVehicleMaintenanceRecordFn,
    upsertDaysOffPeriodFn,
    postLoadDeleteUpdateFn,
    postVehicleMaintenanceRecordDeleteUpdateFn,
    postDaysOffPeriodDeleteUpdateFn,
  };

  return (
    <div>
      <DispatcherRow
        dispatchingRelation={dispatchingRelation}
        expander={activator}
      />
      <DispatchingContext value={dispatchingContextData}>
        {activator.isActive() &&
          dispatchingRelation.workforceUnits.map((workforce) => (
            <div key={workforce.relationId ?? generateUuid()}>
              <PlannerWorkforceRow workforce={workforce} />
            </div>
          ))}
      </DispatchingContext>
    </div>
  );
};
