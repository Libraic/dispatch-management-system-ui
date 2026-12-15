import { type FC } from "react";
import {
  Calendar,
  Factory,
  Fingerprint,
  Fuel,
  type LucideIcon,
  Palette,
  Tag,
  Truck,
  Weight,
} from "lucide-react";
import type { TruckRegistrationData } from "#/features/trucks/types/truck-registration-types";

type ProfileDetail = {
  label: string;
  icon: LucideIcon;
  value?: string;
};

type TruckProfileRendererProps = {
  truck: TruckRegistrationData;
};

/**
 * A live preview of the truck being registered. Only what has been filled in is shown.
 */
export const TruckProfileRenderer: FC<TruckProfileRendererProps> = ({
  truck,
}) => {
  const details: ProfileDetail[] = [
    { label: "VIN number", icon: Fingerprint, value: truck.vinNumber },
    { label: "Make", icon: Factory, value: truck.truckMake },
    { label: "Model", icon: Tag, value: truck.model },
    { label: "Year", icon: Calendar, value: truck.truckYear },
    { label: "Fuel type", icon: Fuel, value: truck.fuelType },
    { label: "Color", icon: Palette, value: truck.color },
    {
      label: "Weight",
      icon: Weight,
      value: truck.weight ? `${truck.weight} lbs` : undefined,
    },
  ];
  const filledDetails = details.filter((detail) => detail.value);

  return (
    <div className="flex flex-col items-center gap-y-4 w-full">
      <div className="flex items-center justify-center w-[7.5rem] h-[7.5rem] rounded-full border border-sidebar-divider bg-sidebar-background">
        <Truck
          size={48}
          strokeWidth={1.25}
          className="text-sidebar-item"
          aria-label="Truck"
        />
      </div>
      {truck.truckNumber && (
        <p className="text-[0.95rem] font-semibold tracking-wide text-center break-words max-w-full text-sidebar-item-active">
          {truck.truckNumber}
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
