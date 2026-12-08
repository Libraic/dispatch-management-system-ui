import { useParams } from "react-router-dom";
import * as React from "react";
import { type FC, useState } from "react";
import type { SidebarState } from "#/types/internal/sidebar/sidebar-types";
import { SIDEBAR_OPENER_ICON_CODE } from "#/features/companies/constants/sidebar.constants";
import { SidebarPrimaryActions } from "#/features/companies/components/Sidebar/internal/SidebarPrimaryActions";
import { SidebarSystemActions } from "#/features/companies/components/Sidebar/internal/SidebarSystemActions";
import { SidebarToggler } from "#/features/companies/components/Sidebar/internal/SidebarToggler";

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
  const [sidebarLabel, setSidebarLabel] = useState(SIDEBAR_OPENER_ICON_CODE);
  return (
    <div
      className={`
        flex justify-between flex-col 
        ${sidebarState === "open" ? "w-[12rem]" : "w-[4rem]"}
        overflow-hidden whitespace-nowrap
        transition-[width] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-[width]
        py-5 h-full
        border-r-1 border-gray-200 bg-[#f9f9f9]
      `}
    >
      <div>
        <SidebarToggler
          sidebarState={sidebarState}
          setSidebarState={setSidebarState}
          setSidebarLabel={setSidebarLabel}
          sidebarLabel={sidebarLabel}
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
