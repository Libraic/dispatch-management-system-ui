import * as React from "react";
import { Asterisk } from "lucide-react";

type InputFieldLabelProps = {
  label: string;
  isFocused: boolean;
  isMandatory?: boolean;
  isError?: boolean;
};

export const InputFieldLabel: React.FC<InputFieldLabelProps> = ({
  label,
  isFocused,
  isMandatory,
  isError = false,
}) => {
  const textColor = isError
    ? "text-error-red"
    : isFocused
      ? "text-light-blue"
      : "text-sidebar-item";
  return (
    <label
      className={`
        absolute left-3 transition-all duration-200 ease-in-out 
        ${isFocused ? "font-normal" : "font-light"} text-[0.68rem] ${textColor}
        -top-[0.38rem]
        flex items-center gap-x-1
      `}
    >
      <div className="flex flex-row items-center justify-center gap-x-[0.1rem] bg-white z-1 w-fit px-[0.5rem]">
        {isMandatory && (
          <Asterisk
            size={9}
            strokeWidth={3}
            className="text-error-red shrink-0"
          />
        )}
        <p className="leading-none">{label}</p>
      </div>
    </label>
  );
};
