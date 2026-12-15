import { InputMode } from "#/shared/ui/InputField/components/internal/InputFieldContainer/InputFieldContainer.types";
import * as React from "react";
import { InputField } from "#/shared/ui/InputField/components/internal/InputFieldContainer/InputField";
import { PASSWORD_PLACEHOLDER } from "#/shared/constants/placeholderConstants";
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
      inputMode={InputMode.Text}
      type="password"
      saveInputData={saveInputData}
      isMandatory={isMandatory}
      errorMessage={errorMessage}
      onFocus={onFocus}
      tailwindProperties={tailwindProperties}
    />
  );
};
