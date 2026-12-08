import { SidebarItem } from "#/shared/ui/Sidebar/internal/SidebarItem";
import {
  CalendarClock,
  Caravan,
  Headset,
  LayoutDashboard,
  Package,
  SteeringWheel,
  Truck,
} from "lucide-react";
import {
  DASHBOARD,
  DISPATCHERS,
  DRIVERS,
  LOADS,
  PLANNER,
  TRAILERS,
  TRUCKS,
} from "#/shared/routes/routes";
import { type FC } from "react";
import type { SidebarState } from "#/shared/ui/Sidebar/Sidebar.types";

type SidebarPrimaryActionsProps = {
  sidebarState: SidebarState;
  baseRoute: string;
};

export const SidebarPrimaryActions: FC<SidebarPrimaryActionsProps> = ({
  sidebarState,
  baseRoute,
}) => {
  return (
    <div>
      <SidebarItem
        label="Dashboard"
        icon={LayoutDashboard}
        route={`${baseRoute}${DASHBOARD}`}
        sidebarState={sidebarState}
      />
      <SidebarItem
        label="Planner"
        icon={CalendarClock}
        route={`${baseRoute}${PLANNER}`}
        sidebarState={sidebarState}
      />
      <SidebarItem
        label="Loads"
        icon={Package}
        route={`${baseRoute}${LOADS}`}
        sidebarState={sidebarState}
      />
      <SidebarItem
        label="Drivers"
        icon={SteeringWheel}
        route={`${baseRoute}${DRIVERS}`}
        sidebarState={sidebarState}
      />
      <SidebarItem
        label="Dispatchers"
        icon={Headset}
        route={`${baseRoute}${DISPATCHERS}`}
        sidebarState={sidebarState}
      />
      <SidebarItem
        label="Trucks"
        icon={Truck}
        route={`${baseRoute}${TRUCKS}`}
        sidebarState={sidebarState}
      />
      <SidebarItem
        label="Trailers"
        icon={Caravan}
        route={`${baseRoute}${TRAILERS}`}
        sidebarState={sidebarState}
      />
    </div>
  );
};
