import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import {
  SIDEBAR_ICON_SIZE,
  SIDEBAR_ICON_STROKE_WIDTH,
} from "#/shared/ui/Sidebar/Sidebar.constants";
import React from "react";
import { SidebarState } from "#/shared/ui/Sidebar/Sidebar.types";
import { useCompanyName } from "#/shared/ui/Sidebar/hooks/useCompanyName";

type SidebarTogglerProps = {
  sidebarState: SidebarState;
  setSidebarState: React.Dispatch<React.SetStateAction<SidebarState>>;
};

export const SidebarToggler: React.FC<SidebarTogglerProps> = ({
  sidebarState,
  setSidebarState,
}) => {
  const companyName = useCompanyName();
  const Icon =
    sidebarState === SidebarState.Open ? PanelLeftClose : PanelLeftOpen;

  return (
    <div
      className={`w-full flex items-center px-[0.7rem] ${sidebarState === SidebarState.Open ? "justify-between" : "justify-center"}`}
    >
      {sidebarState === SidebarState.Open && (
        <p className={`pl-1 font-light tracking-wide text-sidebar-item-active`}>
          {companyName}
        </p>
      )}
      <div
        className="flex items-center justify-center hover:bg-sidebar-item-hover-background rounded-[0.5rem] w-8 h-8 hover:cursor-pointer"
        onClick={() =>
          setSidebarState((prev) =>
            prev === SidebarState.Open
              ? SidebarState.Closed
              : SidebarState.Open,
          )
        }
      >
        <Icon
          className="text-sidebar-item"
          size={SIDEBAR_ICON_SIZE}
          strokeWidth={SIDEBAR_ICON_STROKE_WIDTH}
        />
      </div>
    </div>
  );
};
