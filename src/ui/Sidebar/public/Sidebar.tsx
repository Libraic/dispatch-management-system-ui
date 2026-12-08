import { useParams } from "react-router-dom";
import * as React from "react";
import { type FC } from "react";
import type { SidebarState } from "#/ui/Sidebar/Sidebar.types";
import { SidebarPrimaryActions } from "#/ui/Sidebar/internal/SidebarPrimaryActions";
import { SidebarSystemActions } from "#/ui/Sidebar/internal/SidebarSystemActions";
import { SidebarToggler } from "#/ui/Sidebar/internal/SidebarToggler";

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
        ${sidebarState === "open" ? "w-[12rem] overflow-hidden" : "w-[4rem]"}
        whitespace-nowrap
        transition-[width] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-[width]
        py-5 h-full
        border-r-1 border-gray-200 bg-[#f9f9f9]
      `}
    >
      <div>
        <SidebarToggler
          sidebarState={sidebarState}
          setSidebarState={setSidebarState}
        />
        <SidebarPrimaryActions
          sidebarState={sidebarState}
          baseRoute={baseRoute}
        />
      </div>

      <SidebarSystemActions sidebarState={sidebarState} baseRoute={baseRoute} />
    </div>
  );
};
