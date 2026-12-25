import { type FC } from "react";
import { type LucideIcon, Mail, Phone } from "lucide-react";
import type { DispatcherRegistrationData } from "#/features/dispatchers/api/dispatcher.api.types";
import { AvatarPicker } from "#/shared/ui/Avatar/AvatarPicker";
import type { AvatarChange } from "#/shared/ui/Avatar/Avatar.types";
import { BLANK_STRING } from "#/shared/constants/globalConstants";
import { formatPhoneNumberInGroups } from "#/shared/utils/phoneNumber.utils";

type ProfileDetail = {
  label: string;
  icon: LucideIcon;
  value?: string;
};

type DispatcherProfileRendererProps = {
  dispatcher: DispatcherRegistrationData;
  avatarChange: AvatarChange;
  onAvatarChange: (avatarChange: AvatarChange) => void;
};

/**
 * A live preview of the dispatcher being registered. Only what has been filled in is shown.
 */
export const DispatcherProfileRenderer: FC<DispatcherProfileRendererProps> = ({
  dispatcher,
  avatarChange,
  onAvatarChange,
}) => {
  const details: ProfileDetail[] = [
    {
      label: "Phone number",
      icon: Phone,
      value: formatPhoneNumberInGroups(dispatcher.phoneNumber),
    },
    { label: "E-mail", icon: Mail, value: dispatcher.email },
  ];
  const filledDetails = details.filter((detail) => detail.value);

  return (
    <div className="flex flex-col items-center gap-y-4 w-full">
      <AvatarPicker
        name={dispatcher.name ?? BLANK_STRING}
        savedImageUrl={dispatcher.avatarUrl}
        change={avatarChange}
        onChange={onAvatarChange}
      />
      {dispatcher.name && (
        <p className="text-[0.95rem] font-semibold tracking-wide text-center break-words max-w-full text-sidebar-item-active">
          {dispatcher.name}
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
