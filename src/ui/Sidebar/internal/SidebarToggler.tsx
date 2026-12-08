import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import {
  SIDEBAR_ICON_SIZE,
  SIDEBAR_ICON_STROKE_WIDTH,
} from "#/ui/Sidebar/Sidebar.constants";
import React from "react";
import type { SidebarState } from "#/ui/Sidebar/Sidebar.types";
import { useCompanyName } from "#/ui/Sidebar/hooks/useCompanyName";

type SidebarTogglerProps = {
  sidebarState: SidebarState;
  setSidebarState: React.Dispatch<React.SetStateAction<SidebarState>>;
};

export const SidebarToggler: React.FC<SidebarTogglerProps> = ({
  sidebarState,
  setSidebarState,
}) => {
  const companyName = useCompanyName();
  const Icon = sidebarState === "open" ? PanelLeftClose : PanelLeftOpen;

  return (
    <div className="w-full flex items-center justify-between px-[0.7rem]">
      {sidebarState === "open" && (
        <p className={`pl-1 font-light tracking-wide`}>{companyName}</p>
      )}
      <div
        className="flex items-center justify-center hover:bg-gray-200 rounded-[0.5rem] w-8 h-8 hover:cursor-pointer"
        onClick={() =>
          setSidebarState((prev) => (prev === "open" ? "closed" : "open"))
        }
      >
        <Icon
          size={SIDEBAR_ICON_SIZE}
          strokeWidth={SIDEBAR_ICON_STROKE_WIDTH}
        />
      </div>
    </div>
  );
};
