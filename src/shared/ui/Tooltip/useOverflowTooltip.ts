import { useRef } from "react";
import { useTooltip } from "#/shared/ui/Tooltip/useTooltip";

/**
 * Shows a text in full, next to the cursor, when the element rendering it is too narrow.
 * Works like {@link useTooltip}, but `textRef` must also be attached to the element rendering the text.
 */
export const useOverflowTooltip = <T extends HTMLElement>(text?: string) => {
  const textRef = useRef<T>(null);
  const isCutOff = () =>
    textRef.current !== null &&
    textRef.current.scrollWidth > textRef.current.clientWidth;

  return { textRef, ...useTooltip(text, isCutOff) };
};
