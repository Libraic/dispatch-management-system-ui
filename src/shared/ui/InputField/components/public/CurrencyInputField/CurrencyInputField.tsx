import { InputMode } from "#/shared/ui/InputField/components/internal/InputFieldContainer/InputFieldContainer.types";
import * as React from "react";
import { BLANK_STRING, DOLLAR_SIGN } from "#/shared/constants/globalConstants";
import { InputField } from "#/shared/ui/InputField/components/internal/InputFieldContainer/InputField";
import { formatStringNumber } from "#/shared/ui/InputField/utils/InputField.utils";
import { sanitizeCurrency } from "#/shared/ui/InputField/components/public/CurrencyInputField/CurrencyInputField.utils";
import type { TailwindProperties } from "#/shared/types/style";

type CurrencyInputFieldProps = {
  label: string;
  placeholder: string;
  inputFieldValue: string;
  isMandatory?: boolean;
  errorMessage?: string;
  information?: string;
  onFocus?: () => void;
  saveInputData: (value: string) => void;
  tailwindProperties?: TailwindProperties;
};

export const CurrencyInputField: React.FC<CurrencyInputFieldProps> = ({
  label,
  placeholder,
  inputFieldValue,
  isMandatory,
  onFocus,
  errorMessage,
  saveInputData,
  tailwindProperties,
}) => {
  return (
    <InputField
      label={label}
      placeholder={placeholder}
      inputFieldValue={
        inputFieldValue !== BLANK_STRING
          ? `${DOLLAR_SIGN} ${formatStringNumber(inputFieldValue)}`
          : `${formatStringNumber(inputFieldValue)}`
      }
      inputMode={InputMode.Decimal}
      type="text"
      saveInputData={saveInputData}
      isMandatory={isMandatory}
      errorMessage={errorMessage}
      onFocus={onFocus}
      inputPreprocessor={sanitizeCurrency}
      tailwindProperties={tailwindProperties}
    />
  );
};
