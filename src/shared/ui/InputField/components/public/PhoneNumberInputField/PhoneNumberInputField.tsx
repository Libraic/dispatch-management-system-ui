import { type ChangeEvent, type FC, useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { InputFieldLabel } from "#/shared/ui/InputField/components/public/InputFieldLabel";
import { ErrorContainer } from "#/shared/ui/ErrorContainer/ErrorContainer";
import { BLANK_STRING } from "#/shared/constants/global-constants";
import { Z_INDEX_6 } from "#/shared/constants/tailwind/tailwindLayout.constants";
import {
  PHONE_COUNTRIES,
  type PhoneCountry,
} from "#/shared/ui/InputField/components/public/PhoneNumberInputField/PhoneNumberInputField.constants";
import { formatPhoneNumberInGroups } from "#/shared/ui/InputField/components/public/PhoneNumberInputField/PhoneNumberInputField.utils";

type PhoneNumberInputFieldProps = {
  label: string;
  country: PhoneCountry;
  phoneNumber?: string;
  isMandatory?: boolean;
  errorMessage?: string;
  onCountryChange: (country: PhoneCountry) => void;
  /** Receives digits only, without formatting. */
  onPhoneNumberChange: (phoneNumber: string) => void;
};

export const PhoneNumberInputField: FC<PhoneNumberInputFieldProps> = ({
  label,
  country,
  phoneNumber,
  isMandatory,
  errorMessage,
  onCountryChange,
  onPhoneNumberChange,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isCountryListOpen, setIsCountryListOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isCountryListOpen) return;
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsCountryListOpen(false);
      }
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, [isCountryListOpen]);

  const formattedPhoneNumber = formatPhoneNumberInGroups(
    phoneNumber ?? BLANK_STRING,
    country.maxDigits,
  );

  const isHighlighted = isFocused || isCountryListOpen;
  const borderColor = errorMessage
    ? "border-[1.5px] border-error-red"
    : isHighlighted
      ? "border-2 border-light-blue"
      : "border-2 border-light-grey";

  const selectCountry = (selectedCountry: PhoneCountry) => {
    setIsCountryListOpen(false);
    if (selectedCountry.isoCode !== country.isoCode) {
      onCountryChange(selectedCountry);
      onPhoneNumberChange(BLANK_STRING);
    }
  };

  return (
    <div className="flex flex-col min-h-[5.5rem]">
      <div
        ref={containerRef}
        className={`relative flex items-stretch max-w-[20rem] bg-white rounded-[0.6rem] transition-colors ${borderColor}`}
      >
        <InputFieldLabel
          label={label}
          isFocused={isHighlighted}
          isMandatory={isMandatory}
          isError={Boolean(errorMessage)}
        />

        <button
          type="button"
          aria-label="Select country"
          aria-expanded={isCountryListOpen}
          onClick={() => setIsCountryListOpen((prev) => !prev)}
          className={`flex items-center gap-x-1 pl-4 pr-3 border-r-2 hover:cursor-pointer ${isHighlighted ? "border-light-blue" : "border-light-grey"}`}
        >
          <span className="text-[1.1rem] leading-none">{country.flag}</span>
          <ChevronDown
            size={14}
            strokeWidth={2}
            className={`text-sidebar-item transition-transform duration-150 ${isCountryListOpen ? "rotate-180" : BLANK_STRING}`}
          />
        </button>

        <div className="flex flex-1 min-w-0 items-center gap-x-2 pl-3 pr-4">
          <span className="w-[2.25rem] shrink-0 text-[0.85rem] font-light text-sidebar-item">
            {country.dialCode}
          </span>
          <input
            className="flex-1 min-w-0 py-[0.8rem] leading-none font-light text-[0.85rem] text-sidebar-item-hover bg-transparent border-none focus:outline-none"
            inputMode="tel"
            type="tel"
            autoComplete="off"
            name="phone-number"
            placeholder={isFocused ? BLANK_STRING : country.placeholder}
            value={formattedPhoneNumber}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              onPhoneNumberChange(
                e.target.value
                  .replace(/\D/g, BLANK_STRING)
                  .slice(0, country.maxDigits),
              )
            }
          />
        </div>

        {isCountryListOpen && (
          <ul
            role="listbox"
            className={`absolute left-0 top-full mt-1 w-full py-1 bg-white border border-sidebar-divider rounded-[0.6rem] shadow-[0_4px_12px_rgba(16,24,40,0.08)] ${Z_INDEX_6}`}
          >
            {PHONE_COUNTRIES.map((option) => (
              <li
                key={option.isoCode}
                role="option"
                aria-selected={option.isoCode === country.isoCode}
                onClick={() => selectCountry(option)}
                className={`flex items-center gap-x-3 px-4 py-2 text-[0.85rem] hover:bg-sidebar-item-hover-background hover:cursor-pointer ${option.isoCode === country.isoCode ? "text-sidebar-item-active font-normal" : "text-sidebar-item font-light"}`}
              >
                <span className="text-[1.1rem] leading-none">
                  {option.flag}
                </span>
                <span className="flex-1">{option.name}</span>
                <span className="text-sidebar-item">{option.dialCode}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {errorMessage && <ErrorContainer errorMessage={errorMessage} />}
    </div>
  );
};
