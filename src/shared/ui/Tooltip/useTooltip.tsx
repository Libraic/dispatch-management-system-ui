import { type MouseEvent, type ReactNode, useState } from "react";
import { createPortal } from "react-dom";

type TooltipPosition = {
  top: number;
  left?: number;
  right?: number;
};

/** The gap between the cursor and the tooltip, in pixels. */
const TOOLTIP_OFFSET = 14;

/** In pixels. */
const TOOLTIP_MAX_WIDTH = 320;

/** Opens to the right of the cursor, or to its left when the tooltip may not fit before the edge of the screen. */
const getPositionAtCursor = ({
  clientX,
  clientY,
}: MouseEvent): TooltipPosition => {
  const top = clientY + TOOLTIP_OFFSET;
  const fitsOnTheRight =
    clientX + TOOLTIP_OFFSET + TOOLTIP_MAX_WIDTH <= window.innerWidth;
  return fitsOnTheRight
    ? { top, left: clientX + TOOLTIP_OFFSET }
    : { top, right: window.innerWidth - clientX + TOOLTIP_OFFSET };
};

/**
 * Shows a text next to the cursor. Attach `hoverProps` to the area reacting to the cursor and render `tooltip`.
 * Nothing is shown when `text` is empty or when `canShow` returns false.
 */
export const useTooltip = (
  text?: string,
  canShow: () => boolean = () => true,
) => {
  const [position, setPosition] = useState<TooltipPosition | null>(null);

  const hoverProps = {
    onMouseMove: (event: MouseEvent) =>
      setPosition(canShow() ? getPositionAtCursor(event) : null),
    onMouseLeave: () => setPosition(null),
  };

  // Rendered in the body, otherwise a scrollable parent would clip it.
  const tooltip: ReactNode =
    text && position
      ? createPortal(
          <div
            role="tooltip"
            style={{ ...position, maxWidth: TOOLTIP_MAX_WIDTH }}
            className="fixed z-[10000] px-3 py-1.5 bg-slate-600 rounded-[0.3rem] shadow-md text-[0.75rem] font-medium text-white break-words pointer-events-none"
          >
            {text}
          </div>,
          document.body,
        )
      : null;

  return { hoverProps, tooltip };
};
