import {
  type DriverWorkforce,
  type VehicleMaintenanceData,
} from "#/features/planner/types/planner-types";
import React, { useContext } from "react";
import { SchedulableModal } from "#/features/planner/components/internal/forms/SchedulableModal";
import { useActivator } from "#/shared/hooks/useActivator";
import { useToast } from "#/shared/ui/Toast/useToast";
import { useContextMenu } from "#/shared/hooks/useContextMenu";
import type { ContextMenuActionItem } from "#/shared/types/context-menu-types";
import { ContextMenu } from "#/shared/ui/ContextMenu/public/ContextMenu";
import { getStartingPointAndWidthOfBlock } from "#/features/planner/utils/planner-utils";
import {
  deleteVehicleMaintenanceRecordByUuid,
  getVehicleMaintenanceData,
} from "#/features/planner/api/vehicleMaintenanceService";
import { getDeleteOption } from "#/shared/utils/context-menu-utils";
import { DispatchingContext } from "#/features/planner/context/DispatchingContext";
import { fromGetVehicleMaintenanceRecordToVehicleMaintenanceData } from "#/features/planner/utils/vehicle-maintenance-utils";
import { GoogleIcon } from "#/shared/ui/GoogleIcon/GoogleIcon";

export const VehicleMaintenanceBlock: React.FC<{
  workforce: DriverWorkforce;
  vehicleMaintenanceData: VehicleMaintenanceData;
}> = ({ workforce, vehicleMaintenanceData }) => {
  const context = useContext(DispatchingContext);
  const days = context!!.days;
  const { startingPoint, width } = getStartingPointAndWidthOfBlock(
    vehicleMaintenanceData.startDate,
    vehicleMaintenanceData.endDate,
    days,
  );

  const loadFormActivator = useActivator();
  const toast = useToast();

  const deleteAction = async () => {
    if (!vehicleMaintenanceData.id) {
      return;
    }

    const data = await deleteVehicleMaintenanceRecordByUuid(
      vehicleMaintenanceData.id,
    );
    if (data.error) {
      toast.withErrorMessage(data.error.message);
      return;
    }

    const getVehicleMaintenanceDataResponse = await getVehicleMaintenanceData(
      workforce.relationId,
      days[0],
      days[days.length - 1],
    );
    if (getVehicleMaintenanceDataResponse.error) {
      toast.withErrorMessage(getVehicleMaintenanceDataResponse.error.message);
      return;
    }

    const vehicleMaintenanceDataList = getVehicleMaintenanceDataResponse.data!!;
    const finalVehicleMaintenanceDataList = vehicleMaintenanceDataList.map(
      (vehicleMaintenanceData) =>
        fromGetVehicleMaintenanceRecordToVehicleMaintenanceData(
          vehicleMaintenanceData,
        ),
    );
    context!!.postVehicleMaintenanceRecordDeleteUpdateFn(
      workforce.driver.uuid,
      finalVehicleMaintenanceDataList,
    );
  };

  const contextMenu = useContextMenu();
  const actionItems: ContextMenuActionItem[] = [getDeleteOption(deleteAction)];

  return (
    <div
      className="absolute top-2 h-[3.6rem] pointer-events-auto"
      onDoubleClick={() => loadFormActivator.change()}
      onContextMenu={(e: React.MouseEvent) => {
        if (!loadFormActivator.isActive()) {
          contextMenu.open(e);
        }
      }}
      onClick={contextMenu.close}
      style={{
        left: `${startingPoint}rem`,
        width: `${width}rem`,
      }}
    >
      <div
        className={`
          relative h-full mx-1
          rounded-lg
          flex items-center
          px-3
          bg-maintenance/50
          shadow-sm
          cursor-pointer
          overflow-hidden
          whitespace-nowrap
          text-ellipsis 
          font-normal text-[0.8rem]
        `}
      >
        <div className="flex flex-row justify-between items-center gap-2 w-full">
          <GoogleIcon code="car_repair" size={1.5} />
          <div>
            <p
              className={`text-center border-[0.05rem] rounded-[0.2rem] text-[0.6rem] text-maintenance-text font-bold`}
            >
              Service
            </p>
            <p className={`font-bold text-[0.7rem]`}>
              {vehicleMaintenanceData.location}
            </p>
          </div>
        </div>
      </div>
      {loadFormActivator.isActive() && (
        <SchedulableModal
          deactivate={loadFormActivator.deactivate}
          props={{
            id: vehicleMaintenanceData.id,
            calendarBookModalType: "Shop",
            workforce: workforce,
          }}
        />
      )}
      {contextMenu.isActive() && (
        <ContextMenu
          x={contextMenu.getX()}
          y={contextMenu.getY()}
          deactivateContextMenuFn={contextMenu.close}
          actions={actionItems}
        />
      )}
    </div>
  );
};
