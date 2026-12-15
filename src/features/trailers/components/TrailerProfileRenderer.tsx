import { type FC } from "react";
import {
  Boxes,
  Calendar,
  Caravan,
  CircleDot,
  Container,
  Factory,
  Fingerprint,
  type LucideIcon,
  Ruler,
  Weight,
} from "lucide-react";
import type { TrailerRegistrationData } from "#/features/trailers/types/trailer-registration-types";

type ProfileDetail = {
  label: string;
  icon: LucideIcon;
  value?: string;
};

type TrailerProfileRendererProps = {
  trailer: TrailerRegistrationData;
};

const withUnit = (value: string | undefined, unit: string) =>
  value ? `${value} ${unit}` : undefined;

/**
 * A live preview of the trailer being registered. Only what has been filled in is shown.
 */
export const TrailerProfileRenderer: FC<TrailerProfileRendererProps> = ({
  trailer,
}) => {
  const details: ProfileDetail[] = [
    { label: "VIN number", icon: Fingerprint, value: trailer.vinNumber },
    { label: "Make", icon: Factory, value: trailer.trailerMake },
    { label: "Year", icon: Calendar, value: trailer.trailerYear },
    { label: "Equipment type", icon: Container, value: trailer.equipmentType },
    {
      label: "Equipment size",
      icon: Ruler,
      value: withUnit(trailer.equipmentSize, "ft"),
    },
    {
      label: "Max weight",
      icon: Weight,
      value: withUnit(trailer.maxWeight, "lbs"),
    },
    {
      label: "Pallet capacity",
      icon: Boxes,
      value: withUnit(trailer.palletCapacity, "pallets"),
    },
    { label: "Tire size", icon: CircleDot, value: trailer.tireSize },
  ];
  const filledDetails = details.filter((detail) => detail.value);

  return (
    <div className="flex flex-col items-center gap-y-4 w-full">
      <div className="flex items-center justify-center w-[7.5rem] h-[7.5rem] rounded-full border border-sidebar-divider bg-sidebar-background">
        <Caravan
          size={48}
          strokeWidth={1.25}
          className="text-sidebar-item"
          aria-label="Trailer"
        />
      </div>
      {trailer.trailerNumber && (
        <p className="text-[0.95rem] font-semibold tracking-wide text-center break-words max-w-full text-sidebar-item-active">
          {trailer.trailerNumber}
        </p>
      )}

      {filledDetails.length > 0 && (
        <ul className="flex flex-col gap-y-3 w-full pt-4 border-t border-sidebar-divider">
          {filledDetails.map(({ label, icon: Icon, value }) => (
            <li key={label} className="flex items-center gap-x-3 min-w-0">
              <Icon
                size={16}
                strokeWidth={1.75}
                className="shrink-0 text-sidebar-item"
                aria-label={label}
              />
              <span
                title={value}
                className="text-[0.85rem] font-light tracking-wide truncate text-sidebar-item-hover"
              >
                {value}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
