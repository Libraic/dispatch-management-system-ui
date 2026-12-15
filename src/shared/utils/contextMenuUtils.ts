import type { ContextMenuActionItem } from "#/shared/types/contextMenuTypes";
import { LoadStatus } from "#/features/planner/types/plannerTypes";

export const getDeleteOption = (action: () => void): ContextMenuActionItem => {
  return {
    icon: "delete",
    label: "Delete",
    action: action,
  };
};

export const getChangeStatusOptions = (
  action: (status: LoadStatus) => void,
): ContextMenuActionItem[] => {
  const level = 0;

  return [
    {
      icon: "event_available",
      label: "Booked",
      action: () => action(LoadStatus.Booked),
      level: level,
    },
    {
      icon: "local_shipping",
      label: "Dispatched",
      action: () => action(LoadStatus.Dispatched),
      level: level,
    },
    {
      icon: "alt_route",
      label: "Transit",
      action: () => action(LoadStatus.Transit),
      level: level,
    },
    {
      icon: "task_alt",
      label: "Delivered",
      action: () => action(LoadStatus.Delivered),
      level: level,
    },
    {
      icon: "description",
      label: "Docs Sent",
      action: () => action(LoadStatus.DocsSent),
      level: level,
    },
    {
      icon: "receipt_long",
      label: "Invoiced",
      action: () => action(LoadStatus.Invoiced),
      level: level,
    },
    {
      icon: "paid",
      label: "Paid",
      action: () => action(LoadStatus.Paid),
      level: level,
    },
  ];
};
