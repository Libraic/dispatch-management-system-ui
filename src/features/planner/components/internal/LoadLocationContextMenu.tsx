import React, { useContext } from "react";
import { ContextMenu } from "#/shared/ui/ContextMenu/public/ContextMenu";
import type { LoadLocationData } from "#/features/planner/types/plannerTypes";
import { LocationLabel } from "#/features/planner/types/plannerTypes";
import type { ContextMenuActionItem } from "#/shared/types/contextMenuTypes";
import { useContextMenu } from "#/shared/hooks/useContextMenu";
import { createPortal } from "react-dom";
import { GoogleIcon } from "#/shared/ui/GoogleIcon/GoogleIcon";
import { LoadContext } from "#/features/planner/context/LoadContext";
import { BLANK_STRING } from "#/shared/constants/globalConstants";

const iconsResources: Record<LocationLabel, string> = {
  [LocationLabel.PickUp]: "box",
  [LocationLabel.Delivery]: "location_on",
  [LocationLabel.StartingPoint]: "start",
  [LocationLabel.EndingPoint]: "flag_2",
};

export const LoadLocationContextMenu: React.FC<{
  loadLocation: LoadLocationData;
}> = ({ loadLocation }) => {
  const loadContext = useContext(LoadContext)!!;
  const iconCode = iconsResources[loadLocation.label];
  const contextMenu = useContextMenu();

  const labelSetterFunction = (locationLabel: LocationLabel) => {
    loadContext.setLoadData((prevData) => {
      const locations = prevData.locations.map((location) =>
        location.uuid !== loadLocation.uuid
          ? location
          : {
              ...location,
              label: locationLabel,
            },
      );
      return { ...prevData, locations: locations };
    });
  };

  const loadLocationRemover = () => {
    loadContext.setLoadData((prevData) => {
      let order = 0;
      const locations: LoadLocationData[] = [];
      for (const prevLocation of prevData.locations) {
        if (prevLocation.uuid !== loadLocation.uuid) {
          locations.push({ ...prevLocation, order: order });
          order++;
        }
      }
      return { ...prevData, locations: locations };
    });
  };

  const actionItems: ContextMenuActionItem[] = [
    {
      icon: "arrow_forward",
      label: "Starting Point",
      action: () => labelSetterFunction(LocationLabel.StartingPoint),
      level: 1,
    },
    {
      icon: "inventory_2",
      label: "Pick Up",
      action: () => labelSetterFunction(LocationLabel.PickUp),
      level: 1,
    },
    {
      icon: "location_on",
      label: "Delivery",
      action: () => labelSetterFunction(LocationLabel.Delivery),
      level: 1,
    },
    {
      icon: "flag",
      label: "Ending Point",
      action: () => labelSetterFunction(LocationLabel.EndingPoint),
      level: 1,
    },
    {
      icon: "delete",
      label: "Delete",
      action: loadLocationRemover,
      level: 2,
    },
  ];

  return (
    <div>
      <div onContextMenu={contextMenu.open} onClick={() => contextMenu.close()}>
        <div
          className={`
            flex items-center justify-center mb-[2.8rem] text-text-muted 
            ${loadLocation.label === LocationLabel.PickUp || loadLocation.label === LocationLabel.Delivery ? "hover:text-light-blue" : BLANK_STRING}
          `}
        >
          <GoogleIcon code={iconCode} size={2} weight={300} />
        </div>
        {contextMenu.isActive() &&
          createPortal(
            <ContextMenu
              x={contextMenu.getX()}
              y={contextMenu.getY()}
              deactivateContextMenuFn={contextMenu.close}
              actions={actionItems}
            />,
            document.body,
          )}
      </div>
    </div>
  );
};
