import React, { type ReactNode, useState } from "react";
import { Sidebar } from "#/shared/ui/Sidebar/public/Sidebar";
import { SidebarState } from "#/shared/ui/Sidebar/Sidebar.types";
import { Z_INDEX_4 } from "#/shared/constants/tailwind/tailwindLayout.constants";

export const SidebarWrapper: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [sidebarState, setSidebarState] = useState<SidebarState>(
    SidebarState.Closed,
  );

  return (
    <div className="h-screen w-screen flex bg-sidebar-background">
      <div
        className={`
          relative
          h-[100vh]
          shrink-0
          ${sidebarState === SidebarState.Open ? "w-[12rem]" : "w-[4rem]"}
          transition-[width]
          duration-300
          ease-[cubic-bezier(0.4,0,0.2,1)]
          will-change-[width]
          
          ${Z_INDEX_4}
        `}
      >
        <Sidebar
          sidebarState={sidebarState}
          setSidebarState={setSidebarState}
        />
      </div>
      <div
        className={`
          flex-1 min-w-0 my-3 mr-3
          overflow-auto
          rounded-[1.25rem]
          border border-sidebar-divider
          bg-page-background
        `}
      >
        {children}
      </div>
    </div>
  );
};
