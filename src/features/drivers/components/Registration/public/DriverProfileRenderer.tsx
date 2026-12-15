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
import { formatPhoneNumberInGroups } from "#/shared/ui/InputField/components/public/PhoneNumberInputField/PhoneNumberInputField.utils";
import { PHONE_COUNTRIES } from "#/shared/ui/InputField/components/public/PhoneNumberInputField/PhoneNumberInputField.constants";
import { BLANK_SPACE } from "#/shared/constants/global-constants";

// Placeholder photo until drivers can upload their own.
const PLACEHOLDER_PROFILE_IMAGE = "https://i.pravatar.cc/240?img=12";

type ProfileDetail = {
  label: string;
  icon: LucideIcon;
  value?: string;
};

type DriverProfileRendererProps = {
  driver: DriverRegistrationData;
};

/**
 * A live preview of the driver being registered. Only what has been filled in is shown.
 */
export const DriverProfileRenderer: FC<DriverProfileRendererProps> = ({
  driver,
}) => {
  const fullName = [driver.firstName, driver.lastName]
    .filter(Boolean)
    .join(BLANK_SPACE);
  const phoneCountry = PHONE_COUNTRIES.find(
    (country) => country.isoCode === driver.phoneCountryCode,
  );
  const phoneNumber = driver.phoneNumber
    ? [
        phoneCountry?.dialCode,
        phoneCountry
          ? formatPhoneNumberInGroups(
              driver.phoneNumber,
              phoneCountry.maxDigits,
            )
          : driver.phoneNumber,
      ]
        .filter(Boolean)
        .join(BLANK_SPACE)
    : undefined;

  const details: ProfileDetail[] = [
    { label: "E-mail", icon: Mail, value: driver.email },
    { label: "Phone number", icon: Phone, value: phoneNumber },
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
      <img
        src={PLACEHOLDER_PROFILE_IMAGE}
        alt="Driver profile"
        className="w-[7.5rem] h-[7.5rem] rounded-full object-cover border border-sidebar-divider"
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
