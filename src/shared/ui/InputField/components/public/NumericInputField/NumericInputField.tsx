import { InputMode } from "#/shared/ui/InputField/components/internal/InputFieldContainer/InputFieldContainer.types";
import * as React from "react";
import { InputField } from "#/shared/ui/InputField/components/internal/InputFieldContainer/InputField";
import { sanitizeNumber } from "#/shared/ui/InputField/components/public/NumericInputField/NumericInputField.utils";
import { formatStringNumber } from "#/shared/ui/InputField/utils/InputField.utils";
import type { TailwindProperties } from "#/shared/types/style";

type NumericInputFieldProps = {
  label: string;
  placeholder: string;
  inputFieldValue: string;
  saveInputData: (value: string) => void;
  isMandatory?: boolean;
  errorMessage?: string;
  information?: string;
  onFocus?: () => void;
  tailwindProperties?: TailwindProperties;
  isReadOnly?: boolean;
};

export const NumericInputField: React.FC<NumericInputFieldProps> = ({
  label,
  placeholder,
  inputFieldValue,
  isMandatory,
  onFocus,
  errorMessage,
  saveInputData,
  tailwindProperties,
  isReadOnly,
}) => {
  return (
    <InputField
      label={label}
      placeholder={placeholder}
      inputFieldValue={formatStringNumber(inputFieldValue)}
      inputMode={InputMode.Decimal}
      type="text"
      saveInputData={saveInputData}
      isMandatory={isMandatory}
      errorMessage={errorMessage}
      onFocus={onFocus}
      inputPreprocessor={sanitizeNumber}
      tailwindProperties={tailwindProperties}
      isReadOnly={isReadOnly}
    />
  );
};
