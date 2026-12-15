import type { BaseInputFieldProps } from "#/shared/ui/InputField/types/InputField.types";

export interface InputFieldContainerProps extends BaseInputFieldProps {
  inputMode: InputMode;
  type: string;
  inputPreprocessor?: (value: string) => string;
  isReadOnly?: boolean;
}

export enum InputMode {
  None = "none",
  Text = "text",
  Tel = "tel",
  Url = "url",
  Email = "email",
  Numeric = "numeric",
  Decimal = "decimal",
  Search = "search",
}
