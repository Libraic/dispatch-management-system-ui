import { type ChangeEvent, forwardRef, useState } from "react";
import { ErrorContainer } from "#/shared/ui/ErrorContainer/ErrorContainer";
import { BLANK_STRING } from "#/shared/constants/global-constants";
import { InputFieldLabel } from "#/shared/ui/InputField/components/public/InputFieldLabel";
import type { InputFieldContainerProps } from "#/shared/ui/InputField/components/internal/InputFieldContainer/InputFieldContainer.types";
import { getInputTagNameFromLabel } from "#/shared/ui/InputField/components/internal/InputFieldContainer/InputFieldContainer.utils";

export const InputField = forwardRef<HTMLDivElement, InputFieldContainerProps>(
  (
    {
      label,
      placeholder,
      inputFieldValue,
      inputMode,
      type,
      saveInputData,
      isMandatory,
      onFocus,
      errorMessage,
      inputPreprocessor,
      tailwindProperties,
      isReadOnly,
      formatter,
      validator,
    },
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const handleFocus = () => {
      setIsFocused(true);
      if (onFocus) {
        onFocus();
      }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      const isValid = !validator || (validator && validator(e.target.value));
      if (isValid) {
        const input = inputPreprocessor
          ? inputPreprocessor(e.target.value)
          : e.target.value;
        saveInputData(input);
      }
    };

    // The error border is slightly thinner, so the red reads less heavy.
    const borderColor = errorMessage
      ? "border-[1.5px] border-error-red"
      : isFocused
        ? "border-2 border-light-blue"
        : "border-2 border-light-grey";

    const inputFieldPlaceholder =
      !isFocused && (!inputFieldValue || inputFieldValue === BLANK_STRING)
        ? placeholder
        : BLANK_STRING;

    return (
      <div
        className={`
        flex flex-col 
        ${tailwindProperties?.minHeight ?? "min-h-[5.5rem]"}
      `}
      >
        <div
          ref={ref}
          className={`
            relative px-5 bg-white rounded-[0.6rem] 
            ${tailwindProperties?.width || "max-w-[20rem]"} 
            ${borderColor}
          `}
        >
          <InputFieldLabel
            label={label}
            isFocused={isFocused}
            isMandatory={isMandatory}
            isError={Boolean(errorMessage)}
          />

          <input
            disabled={isReadOnly}
            className={`
              py-[0.8rem] leading-none font-light text-[0.85rem] 
              bg-transparent rounded-sm border-none focus:outline-none w-full
              ${!isFocused ? "truncate" : BLANK_STRING}
              ${isReadOnly ? "cursor-not-allowed text-text-disabled" : "text-sidebar-item-hover"}
            `}
            inputMode={inputMode}
            type={type}
            autoComplete="off"
            name={getInputTagNameFromLabel(label)}
            placeholder={inputFieldPlaceholder}
            value={
              inputFieldValue
                ? formatter
                  ? formatter(inputFieldValue)
                  : inputFieldValue
                : BLANK_STRING
            }
            onFocus={handleFocus}
            onBlur={() => setIsFocused(false)}
            onChange={handleChange}
          />
        </div>

        {errorMessage && <ErrorContainer errorMessage={errorMessage} />}
      </div>
    );
  },
);
