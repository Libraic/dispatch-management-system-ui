import { type ChangeEvent, type FC, useState } from "react";
import { InputFieldLabel } from "#/shared/ui/InputField/components/public/InputFieldLabel";
import { ErrorContainer } from "#/shared/ui/ErrorContainer/ErrorContainer";
import { BLANK_STRING } from "#/shared/constants/globalConstants";
import { PHONE_NUMBER_PLACEHOLDER } from "#/shared/constants/placeholderConstants";
import {
  extractPhoneNumberDigits,
  formatPhoneNumberInGroups,
} from "#/shared/ui/InputField/components/public/PhoneNumberInputField/PhoneNumberInputField.utils";

type PhoneNumberInputFieldProps = {
  label: string;
  phoneNumber?: string;
  isMandatory?: boolean;
  errorMessage?: string;
  /** Receives digits only, without formatting. */
  onPhoneNumberChange: (phoneNumber: string) => void;
};

export const PhoneNumberInputField: FC<PhoneNumberInputFieldProps> = ({
  label,
  phoneNumber,
  isMandatory,
  errorMessage,
  onPhoneNumberChange,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const formattedPhoneNumber =
    formatPhoneNumberInGroups(phoneNumber) ?? BLANK_STRING;

  const borderColor = errorMessage
    ? "border-[1.5px] border-error-red"
    : isFocused
      ? "border-2 border-light-blue"
      : "border-2 border-light-grey";

  return (
    <div className="flex flex-col min-h-[5.5rem]">
      <div
        className={`relative flex items-stretch max-w-[20rem] bg-white rounded-[0.6rem] transition-colors ${borderColor}`}
      >
        <InputFieldLabel
          label={label}
          isFocused={isFocused}
          isMandatory={isMandatory}
          isError={Boolean(errorMessage)}
        />

        <div className="flex flex-1 min-w-0 items-center px-5">
          <input
            className="flex-1 min-w-0 py-[0.8rem] leading-none font-light text-[0.85rem] text-sidebar-item-hover bg-transparent border-none focus:outline-none"
            inputMode="tel"
            type="tel"
            autoComplete="off"
            name="phone-number"
            placeholder={isFocused ? BLANK_STRING : PHONE_NUMBER_PLACEHOLDER}
            value={formattedPhoneNumber}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              onPhoneNumberChange(extractPhoneNumberDigits(e.target.value))
            }
          />
        </div>
      </div>

      {errorMessage && <ErrorContainer errorMessage={errorMessage} />}
    </div>
  );
};
