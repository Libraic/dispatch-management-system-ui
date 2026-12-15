import { type FC, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { SidebarState } from "#/shared/ui/Sidebar/Sidebar.types";
import type { LucideIcon } from "lucide-react";
import {
  SIDEBAR_ICON_SIZE,
  SIDEBAR_ICON_STROKE_WIDTH,
} from "#/shared/ui/Sidebar/Sidebar.constants";
import { Z_INDEX_2 } from "#/shared/constants/tailwind/tailwindLayout.constants";

type SidebarItemProps = {
  label: string;
  icon: LucideIcon;
  sidebarState: SidebarState;
  route: string;
};

export const SidebarItem: FC<SidebarItemProps> = ({
  label,
  icon: Icon,
  sidebarState,
  route,
}) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [isHovered, setIsHovered] = useState(false);
  const isOpen = sidebarState === SidebarState.Open;
  const isActive = pathname === route || pathname.startsWith(`${route}/`);

  return (
    <div className="mt-4 mx-1 flex flex-col align-top gap-y-2">
      <div
        className={`
          rounded-[0.5rem] transition-colors duration-150
          ${isActive ? "bg-sidebar-item-active-background shadow-[0_1px_3px_rgba(16,24,40,0.08)]" : "hover:bg-sidebar-item-hover-background"}
        `}
        onClick={() => navigate(route)}
      >
        <div
          className={`relative flex flex-row items-center gap-x-3 hover:cursor-pointer ${isOpen ? "pl-2" : "justify-center"}`}
          onMouseEnter={() => isOpen && setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            className="flex items-center justify-center w-8 h-8"
            onMouseEnter={() => setIsHovered(true)}
          >
            <Icon
              size={SIDEBAR_ICON_SIZE}
              strokeWidth={SIDEBAR_ICON_STROKE_WIDTH}
              className={
                isActive
                  ? "text-sidebar-item-active"
                  : isHovered
                    ? "text-sidebar-item-hover"
                    : "text-sidebar-item"
              }
            />
          </div>
          {isOpen ? (
            <p
              className={`text-[0.8rem] ${isActive ? "font-bold text-sidebar-item-active" : isHovered ? "font-bold text-sidebar-item-hover" : "font-normal text-sidebar-item"} tracking-wide`}
            >
              {label}
            </p>
          ) : (
            isHovered && (
              <p
                className={`
                  absolute left-full top-1/2 -translate-y-1/2 ml-[0.6rem] px-2 text-[0.8rem] ${Z_INDEX_2}
                  bg-black text-white font-normal tracking-wide rounded-[0.2rem]
                  whitespace-nowrap pointer-events-none
                `}
              >
                {label}
              </p>
            )
          )}
        </div>
      </div>
    </div>
  );
};
