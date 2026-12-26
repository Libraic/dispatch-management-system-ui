import { type FC } from "react";
import type { TrailerType } from "#/features/trailers/types/trailer.types";
import { useOverflowTooltip } from "#/shared/ui/Tooltip/useOverflowTooltip";

type TrailerTypeOptionProps = {
  trailerType: TrailerType;
};

/**
 * A trailer type and its initials. When the type doesn't fit, hovering over the option shows it in full.
 */
export const TrailerTypeOption: FC<TrailerTypeOptionProps> = ({
  trailerType: { type, initials },
}) => {
  const { textRef, hoverProps, tooltip } =
    useOverflowTooltip<HTMLSpanElement>(type);

  return (
    // The negative margins stretch the hover area over the padding of the list item.
    <span
      className="flex items-center justify-between gap-x-3 -mx-4 -my-2 px-4 py-2"
      {...hoverProps}
    >
      <span ref={textRef} className="truncate">
        {type}
      </span>
      <span className="shrink-0 text-sidebar-item">{initials}</span>
      {tooltip}
    </span>
  );
};
