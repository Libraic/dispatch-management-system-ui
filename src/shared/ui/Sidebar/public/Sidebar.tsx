import { useParams } from "react-router-dom";
import * as React from "react";
import { type FC } from "react";
import { SidebarState } from "#/shared/ui/Sidebar/Sidebar.types";
import { SidebarPrimaryActions } from "#/shared/ui/Sidebar/internal/SidebarPrimaryActions";
import { SidebarSystemActions } from "#/shared/ui/Sidebar/internal/SidebarSystemActions";
import { SidebarDivider } from "#/shared/ui/Sidebar/internal/SidebarDivider";
import { SidebarToggler } from "#/shared/ui/Sidebar/internal/SidebarToggler";

type SidebarProps = {
  sidebarState: SidebarState;
  setSidebarState: React.Dispatch<React.SetStateAction<SidebarState>>;
};

export const Sidebar: FC<SidebarProps> = ({
  sidebarState,
  setSidebarState,
}) => {
  const { companyUuid } = useParams();
  const baseRoute = `/${companyUuid!!}`;
  return (
    <div
      className={`
        flex justify-between flex-col 
        ${sidebarState === SidebarState.Open ? "w-[12rem] overflow-hidden" : "w-[4rem]"}
        whitespace-nowrap
        transition-[width] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-[width]
        pt-3 pb-5 h-full
        bg-sidebar-background
      `}
    >
      <div>
        <SidebarToggler
          sidebarState={sidebarState}
          setSidebarState={setSidebarState}
        />
        <SidebarDivider className="mt-3" />
        <SidebarPrimaryActions
          sidebarState={sidebarState}
          baseRoute={baseRoute}
        />
      </div>

      <SidebarSystemActions sidebarState={sidebarState} baseRoute={baseRoute} />
    </div>
  );
};
