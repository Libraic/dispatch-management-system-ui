import * as React from "react";
import { useHoverPanel } from "#/shared/hooks/useHoverPanel";
import { HoverableDescription } from "#/shared/ui/Typography/HoverableDescription";

type IconButtonProps = {
  icon: React.ReactNode;
  action: () => void;
  information?: string;
};

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  information,
  action,
}) => {
  const hoverPanelData = useHoverPanel(!!information);
  return (
    <div
      className="relative hover:text-light-blue text-text-subtle hover:cursor-pointer flex flex-row items-center gap-x-1"
      onMouseEnter={hoverPanelData.handleMouseEnter}
      onMouseLeave={hoverPanelData.handleMouseLeave}
      onClick={action}
    >
      {icon}
      {hoverPanelData.shouldDisplayMessage() && (
        <HoverableDescription message={information!!} />
      )}
    </div>
  );
};
