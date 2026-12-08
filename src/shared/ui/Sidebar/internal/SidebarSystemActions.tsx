import { SidebarItem } from "#/shared/ui/Sidebar/internal/SidebarItem";
import { Building2, LogOut, Settings } from "lucide-react";
import { COMPANIES_LIST, LANDING, SETTINGS } from "#/shared/routes/routes";
import React from "react";
import { SidebarDivider } from "#/shared/ui/Sidebar/internal/SidebarDivider";
import type { SidebarState } from "#/shared/ui/Sidebar/Sidebar.types";
import { hasPlatformAdminRole } from "#/shared/utils/jwt.utils";

type SidebarSystemActionsProps = {
  sidebarState: SidebarState;
  baseRoute: string;
};

export const SidebarSystemActions: React.FC<SidebarSystemActionsProps> = ({
  sidebarState,
  baseRoute,
}) => {
  const shouldShowCompanies = hasPlatformAdminRole();

  return (
    <div>
      {shouldShowCompanies && (
        <SidebarItem
          label="Companies"
          icon={Building2}
          route={COMPANIES_LIST}
          sidebarState={sidebarState}
        />
      )}
      <SidebarDivider />
      <SidebarItem
        label="Settings"
        icon={Settings}
        route={`${baseRoute}${SETTINGS}`}
        sidebarState={sidebarState}
      />
      <SidebarItem
        label="Log Out"
        icon={LogOut}
        route={LANDING}
        sidebarState={sidebarState}
      />
    </div>
  );
};
