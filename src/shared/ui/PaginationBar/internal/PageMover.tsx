import * as React from "react";
import {
  HOVER_BACKGROUND_NORMAL_COLOR,
  HOVER_BORDER_NORMAL_COLOR,
} from "#/shared/constants/tailwind/tailwindColors.constants";

type PageMoverProps = {
  icon: React.ReactNode;
  label: string;
  action: () => void;
};

export const PageMover: React.FC<PageMoverProps> = ({
  icon,
  label,
  action,
}) => {
  return (
    <div
      onClick={action}
      className={`flex flex-row items-center justify-center gap-x-1 border rounded-[0.6rem] border-sidebar-divider bg-white h-[1.9rem] pl-1.5 pr-2.5 w-[5.25rem] text-sidebar-item hover:cursor-pointer ${HOVER_BORDER_NORMAL_COLOR} ${HOVER_BACKGROUND_NORMAL_COLOR} hover:text-white`}
    >
      <span className="flex [&>svg]:!text-[1.1rem]">{icon}</span>
      <p className={`text-[0.8rem] font-normal`}>{label}</p>
    </div>
  );
};
