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
        min-w-20
        rounded-lg
        border
        border-solid-black
        px-3
        py-1
        text-base
        font-normal
        text-solid-black
        cursor-pointer
        transition-colors
        duration-150
        ease-in-out
        hover:bg-solid-black
        hover:text-white
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-solid-black
        focus-visible:ring-offset-2
      "
      onClick={action}
    >
      {actionText}
    </button>
  );
};
