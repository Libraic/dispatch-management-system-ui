import React from "react";
import { GoogleIcon } from "#/shared/ui/GoogleIcon/GoogleIcon";
import { BLANK_STRING } from "#/shared/constants/globalConstants";
import { LoadStatusRenderer } from "#/features/planner/components/internal/blocks/LoadBlockDetails/LoadStatusRenderer";
import type { LoadData } from "#/features/planner/types/plannerTypes";
import { DisplayMode } from "#/features/planner/components/internal/blocks/LoadBlock/LoadBlock.types";

type LoadBlockDetailsProps = {
  textColor: string;
  load: LoadData;
  startLocation: string;
  endLocation: string;
  inputMode?: DisplayMode;
  childRef: React.RefObject<HTMLDivElement | null>;
  mode: DisplayMode;
};

export const LoadBlockDetails: React.FC<LoadBlockDetailsProps> = ({
  textColor,
  load,
  startLocation,
  endLocation,
  childRef,
  mode,
}) => {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div
        ref={childRef}
        className={`
          flex items-center w-full 
          ${
            mode !== DisplayMode.Full
              ? "absolute opacity-0 pointer-events-none"
              : BLANK_STRING
          }
        `}
      >
        <div className="flex items-center gap-2">
          <GoogleIcon
            code="inventory_2"
            size={1.25}
            fontColor="var(--color-text-muted)"
          />
          <div>
            <p className="text-center text-[0.6rem]">{load.broker}</p>
            <p className={`font-bold text-[0.7rem]`}>{startLocation}</p>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center mx-2">
          <GoogleIcon
            code="line_end_arrow_notch"
            size={1.5}
            weight={200}
            fontColor="var(--color-text-muted)"
          />
        </div>

        <div className="flex items-center gap-2">
          <GoogleIcon
            code="location_on"
            size={1.25}
            fontColor="var(--color-text-muted)"
          />
          <div className="flex items-center justify-center flex-col">
            <LoadStatusRenderer
              loadStatus={load.loadStatus}
              textColor={textColor}
            />
            <p className={`font-bold text-[0.7rem]`}>{endLocation}</p>
          </div>
        </div>
      </div>

      {mode === DisplayMode.Compact && (
        <div className="flex flex-col justify-center items-center w-full text-[0.7rem]">
          <LoadStatusRenderer
            loadStatus={load.loadStatus}
            textColor={textColor}
          />
          <span className={`truncate font-bold`}>{startLocation}</span>

          <span className={`truncate font-bold`}>{endLocation}</span>
        </div>
      )}

      {mode === DisplayMode.Minimal && (
        <div className="flex justify-center items-center w-full text-[0.7rem]">
          <LoadStatusRenderer
            loadStatus={load.loadStatus}
            textColor={textColor}
          />
        </div>
      )}

      {mode === DisplayMode.Hidden && null}
    </div>
  );
};
