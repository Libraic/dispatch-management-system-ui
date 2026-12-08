import type { FC } from "react";
import { Z_INDEX_6 } from "#/shared/constants/tailwind/tailwindLayout.constants";
import { BORDER_NORMAL_COLOR } from "#/shared/constants/tailwind/tailwindColors.constants";
import type { Period } from "#/types/internal/planner/planner-types";

type PeriodButtonProps = {
  label: Period;
  active: boolean;
  onClick: () => void;
};

export const PeriodButton: FC<PeriodButtonProps> = ({
  label,
  active,
  onClick,
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`{
      flex-1 py-2 rounded-[10px] text-sm tracking-widest hover:cursor-pointer ${Z_INDEX_6},
      transition-all duration-150 font-normal ${active ? `border-[0.07rem] ${BORDER_NORMAL_COLOR}` : "border-[0.07rem] border-system-gray"},
      `}
    style={{
      background: active ? "var(--color-light-blue)" : "transparent",
      color: active ? "white" : "var(--color-system-gray)",
    }}
  >
    {label}
  </button>
);
