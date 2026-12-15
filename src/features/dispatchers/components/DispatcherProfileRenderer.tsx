import { type FC } from "react";
import { Phone } from "lucide-react";
import type { DispatcherRegistrationData } from "#/features/dispatchers/api/dispatcher.api.types";
import { formatPhoneNumberInGroups } from "#/shared/ui/InputField/components/public/PhoneNumberInputField/PhoneNumberInputField.utils";
import { PHONE_COUNTRIES } from "#/shared/ui/InputField/components/public/PhoneNumberInputField/PhoneNumberInputField.constants";
import { BLANK_SPACE } from "#/shared/constants/global-constants";

// Placeholder photo until dispatchers can upload their own.
const PLACEHOLDER_PROFILE_IMAGE = "https://i.pravatar.cc/240?img=32";

type DispatcherProfileRendererProps = {
  dispatcher: DispatcherRegistrationData;
};

/**
 * A live preview of the dispatcher being registered. Only what has been filled in is shown.
 */
export const DispatcherProfileRenderer: FC<DispatcherProfileRendererProps> = ({
  dispatcher,
}) => {
  const phoneCountry = PHONE_COUNTRIES.find(
    (country) => country.isoCode === dispatcher.phoneCountryCode,
  );
  const phoneNumber = dispatcher.phoneNumber
    ? [
        phoneCountry?.dialCode,
        phoneCountry
          ? formatPhoneNumberInGroups(
              dispatcher.phoneNumber,
              phoneCountry.maxDigits,
            )
          : dispatcher.phoneNumber,
      ]
        .filter(Boolean)
        .join(BLANK_SPACE)
    : undefined;

  return (
    <div className="flex flex-col items-center gap-y-4 w-full">
      <img
        src={PLACEHOLDER_PROFILE_IMAGE}
        alt="Dispatcher profile"
        className="w-[7.5rem] h-[7.5rem] rounded-full object-cover border border-sidebar-divider"
      />
      {dispatcher.name && (
        <p className="text-[0.95rem] font-semibold tracking-wide text-center break-words max-w-full text-sidebar-item-active">
          {dispatcher.name}
        </p>
      )}

      {phoneNumber && (
        <ul className="flex flex-col gap-y-3 w-full pt-4 border-t border-sidebar-divider">
          <li className="flex items-center gap-x-3 min-w-0">
            <Phone
              size={16}
              strokeWidth={1.75}
              className="shrink-0 text-sidebar-item"
              aria-label="Phone number"
            />
            <span
              title={phoneNumber}
              className="text-[0.85rem] font-light tracking-wide truncate text-sidebar-item-hover"
            >
              {phoneNumber}
            </span>
          </li>
        </ul>
      )}
    </div>
  );
};
