import { type FC } from "react";
import {
  Caravan,
  Headset,
  type LucideIcon,
  Mail,
  Phone,
  Truck,
} from "lucide-react";
import type { DriverRegistrationData } from "#/features/drivers/components/Registration/types/driverRegistration.types";
import { AvatarPicker } from "#/shared/ui/Avatar/AvatarPicker";
import type { AvatarChange } from "#/shared/ui/Avatar/Avatar.types";
import { BLANK_SPACE } from "#/shared/constants/globalConstants";
import { formatPhoneNumberInGroups } from "#/shared/utils/phoneNumber.utils";

type ProfileDetail = {
  label: string;
  icon: LucideIcon;
  value?: string;
};

type DriverProfileRendererProps = {
  driver: DriverRegistrationData;
  avatarChange: AvatarChange;
  onAvatarChange: (avatarChange: AvatarChange) => void;
};

/**
 * A live preview of the driver being registered. Only what has been filled in is shown.
 */
export const DriverProfileRenderer: FC<DriverProfileRendererProps> = ({
  driver,
  avatarChange,
  onAvatarChange,
}) => {
  const fullName = [driver.firstName, driver.lastName]
    .filter(Boolean)
    .join(BLANK_SPACE);

  const details: ProfileDetail[] = [
    { label: "E-mail", icon: Mail, value: driver.email },
    {
      label: "Phone number",
      icon: Phone,
      value: formatPhoneNumberInGroups(driver.phoneNumber),
    },
    {
      label: "Dispatcher",
      icon: Headset,
      value: driver.dispatcherAssignmentData?.name,
    },
    {
      label: "Truck",
      icon: Truck,
      value: driver.truckAssignmentData?.truckNumber,
    },
    {
      label: "Trailer",
      icon: Caravan,
      value: driver.trailerAssignmentData?.trailerNumber,
    },
  ];
  const filledDetails = details.filter((detail) => detail.value);

  return (
    <div className="flex flex-col items-center gap-y-4 w-full">
      <AvatarPicker
        name={fullName}
        savedImageUrl={driver.avatarUrl}
        change={avatarChange}
        onChange={onAvatarChange}
      />
      {fullName && (
        <p className="text-[0.95rem] font-semibold tracking-wide text-center break-words max-w-full text-sidebar-item-active">
          {fullName}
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
