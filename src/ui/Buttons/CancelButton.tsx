import * as React from "react";

type CancelButtonProps = {
  actionText: string;
  action: () => void;
};

export const CancelButton: React.FC<CancelButtonProps> = ({
  actionText,
  action,
}) => {
  return (
    <button
      type="button"
      className="
        min-w-[7rem]
        rounded-lg
        border-1
        border-transparent
        px-[1rem]
        py-[0.3rem]
        text-[0.85rem]
        font-medium
        bg-sidebar-item-hover-background
        text-sidebar-item-active
        cursor-pointer
        transition-colors
        duration-150
        ease-in-out
        hover:bg-sidebar-divider
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-sidebar-item
        focus-visible:ring-offset-2
      "
      onClick={action}
    >
      {actionText}
    </button>
  );
};
