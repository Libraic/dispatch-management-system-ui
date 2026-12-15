import { InputMode } from "#/shared/ui/InputField/components/internal/InputFieldContainer/InputFieldContainer.types";
import { forwardRef } from "react";
import { InputField } from "#/shared/ui/InputField/components/internal/InputFieldContainer/InputField";
import type { BaseInputFieldProps } from "#/shared/ui/InputField/types/InputField.types";

interface TextualInputFieldProps extends BaseInputFieldProps {}

export const TextualInputField = forwardRef<
  HTMLDivElement,
  TextualInputFieldProps
>(
  (
    {
      label,
      placeholder,
      inputFieldValue,
      isMandatory,
      onFocus,
      errorMessage,
      saveInputData,
      tailwindProperties,
      formatter,
      validator,
    },
    ref,
  ) => {
    return (
      <InputField
        label={label}
        placeholder={placeholder}
        inputFieldValue={inputFieldValue}
        inputMode={InputMode.Text}
        type="text"
        saveInputData={saveInputData}
        isMandatory={isMandatory}
        errorMessage={errorMessage}
        onFocus={onFocus}
        tailwindProperties={tailwindProperties}
        formatter={formatter}
        validator={validator}
        ref={ref}
      />
    );
  },
);
