import { Outlet } from "react-router-dom";
import { SidebarWrapper } from "#/layouts/SidebarWrapper";

export const AppLayout = () => {
  return (
    <SidebarWrapper>
      <Outlet />
    </SidebarWrapper>
  );
};
