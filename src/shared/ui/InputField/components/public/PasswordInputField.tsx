import * as React from "react";
import { InputField } from "#/shared/ui/InputField/components/internal/InputFieldContainer/InputField";
import { PASSWORD_PLACEHOLDER } from "#/shared/constants/placeholder-constants";
import type { TailwindProperties } from "#/shared/types/style";

type PasswordInputFieldProps = {
  label: string;
  inputFieldValue: string;
  saveInputData: (value: string) => void;
  isMandatory?: boolean;
  errorMessage?: string;
  information?: string;
  onFocus?: () => void;
  tailwindProperties?: TailwindProperties;
};

export const PasswordInputField: React.FC<PasswordInputFieldProps> = ({
  label,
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
      placeholder={PASSWORD_PLACEHOLDER}
      inputFieldValue={inputFieldValue}
      inputMode="text"
      type="password"
      saveInputData={saveInputData}
      isMandatory={isMandatory}
      errorMessage={errorMessage}
      onFocus={onFocus}
      tailwindProperties={tailwindProperties}
    />
  );
};
