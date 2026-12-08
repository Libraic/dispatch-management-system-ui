import * as React from "react";
import {
  BACKGROUND_NORMAL_COLOR,
  BORDER_NORMAL_COLOR,
  HOVER_BACKGROUND_SOLID_COLOR,
  HOVER_BORDER_SOLID_COLOR,
} from "#/shared/constants/tailwind/tailwindColors.constants";
import type { TailwindProperties } from "#/types/internal/style";

type SubmitButtonProps = {
  actionText: string;
  action: (e: React.FormEvent) => void;
  isInteractable?: boolean;
  tailwindProperties?: TailwindProperties;
};

export const SubmitButton: React.FC<SubmitButtonProps> = ({
  actionText,
  action,
  isInteractable,
  tailwindProperties,
}) => {
  const interactable = isInteractable ?? true;
  return (
    <button
      className={`
        min-w-[7rem] border-1 py-[0.3rem] px-[1rem]
        ${tailwindProperties?.borderColor ?? BORDER_NORMAL_COLOR} 
        ${tailwindProperties?.backgroundColor ?? BACKGROUND_NORMAL_COLOR}
        rounded-lg
        ${tailwindProperties?.textColor ?? "text-white"}
        text-[0.85rem] hover:text-white font-medium
        ${tailwindProperties?.hoverBackgroundColor ?? HOVER_BACKGROUND_SOLID_COLOR} 
        ${tailwindProperties?.hoverBorderColor ?? HOVER_BORDER_SOLID_COLOR}
        ${interactable ? "hover:cursor-pointer" : "hover:cursor-not-allowed"}  
        transition-all ease-in duration-150
      `}
      onClick={(e: React.FormEvent) => {
        if (interactable) {
          action(e);
        }
      }}
    >
      {actionText}
    </button>
  );
};
