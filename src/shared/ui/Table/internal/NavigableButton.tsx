import * as React from "react";
import { useNavigate } from "react-router-dom";
import {
  BACKGROUND_NORMAL_COLOR,
  HOVER_BACKGROUND_SOLID_COLOR,
} from "#/shared/constants/tailwind/tailwindColors.constants";
import { GoogleIcon } from "#/shared/ui/GoogleIcon/GoogleIcon";

type NavigableButtonProps = {
  navigationAddress: string;
  label: string;
  iconCode: string;
};

export const NavigableButton: React.FC<NavigableButtonProps> = ({
  navigationAddress,
  label,
  iconCode,
}) => {
  const navigate = useNavigate();
  return (
    <button
      type="button"
      onClick={() => navigate(navigationAddress)}
      className={`flex flex-row items-center h-[1.9rem] pl-2.5 pr-3.5 rounded-[0.6rem] hover:cursor-pointer ${BACKGROUND_NORMAL_COLOR} ${HOVER_BACKGROUND_SOLID_COLOR} text-white text-[0.8rem] shadow-[0_1px_2px_rgba(16,24,40,0.08),inset_0_1px_0_rgba(255,255,255,0.15)] transition-colors gap-x-[0.4rem]`}
    >
      <div>
        <GoogleIcon code={iconCode} size={1.1} fontColor="white" />
      </div>
      <span className="font-medium">{label}</span>
    </button>
  );
};
