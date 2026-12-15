import { useEffect, useRef, useState } from "react";
import { DisplayMode } from "#/features/planner/components/internal/blocks/LoadBlock/LoadBlock.types";
import { useOnClickOutside } from "#/shared/hooks/useClickOutside";

export const useMode = () => {
  const modeRef = useRef<HTMLDivElement | null>(null);
  const childRef = useRef<HTMLDivElement | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  useOnClickOutside(modeRef, () => setIsExpanded(false));

  const [mode, setMode] = useState<DisplayMode>(DisplayMode.Full);

  useEffect(() => {
    if (!modeRef.current || !childRef.current) return;

    const observer = new ResizeObserver(() => {
      const containerWidth = modeRef.current!.offsetWidth;
      const fullWidth = childRef.current!.scrollWidth;

      if (fullWidth <= containerWidth) {
        setMode(DisplayMode.Full);
      } else if (containerWidth > 180) {
        setMode(DisplayMode.Compact);
      } else if (containerWidth > 70) {
        setMode(DisplayMode.Minimal);
      } else {
        setMode(DisplayMode.Hidden);
      }
    });

    observer.observe(modeRef.current);

    return () => observer.disconnect();
  }, []);

  return {
    modeRef: modeRef,
    childRef,
    mode,
    isExpanded,
    setIsExpanded,
  };
};
