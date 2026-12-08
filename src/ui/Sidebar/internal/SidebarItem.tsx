import { type FC, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type { SidebarState } from "#/ui/Sidebar/Sidebar.types";
import { BLANK_STRING } from "#/constants/common/global-constants";
import type { LucideIcon } from "lucide-react";
import {
  SIDEBAR_ICON_SIZE,
  SIDEBAR_ICON_STROKE_WIDTH,
} from "#/ui/Sidebar/Sidebar.constants";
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
  const isOpen = sidebarState === "open";
  const isActive = pathname === route || pathname.startsWith(`${route}/`);

  return (
    <div className="mt-5 mx-1 flex flex-col align-top gap-y-2">
      <div
        className={`
          bg-[#f9f9f9]
          ${isOpen ? "hover:bg-gray-200" : BLANK_STRING} 
          rounded-[0.5rem]
        `}
        onClick={() => navigate(route)}
      >
        <div
          className={`relative flex flex-row items-center pl-2 gap-x-3 ${isOpen ? "hover:cursor-pointer" : BLANK_STRING}`}
          onMouseEnter={() => isOpen && setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            className="flex items-center justify-center w-8 h-8 hover:bg-gray-200 rounded-[0.5rem] hover:cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
          >
            <Icon
              size={SIDEBAR_ICON_SIZE}
              strokeWidth={SIDEBAR_ICON_STROKE_WIDTH}
            />
          </div>
          {isOpen ? (
            <p
              className={`text-[0.8rem] text-black ${isHovered || isActive ? "font-bold" : "font-normal"} tracking-wide`}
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
