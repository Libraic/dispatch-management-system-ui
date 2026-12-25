import * as React from "react";
import { Asterisk } from "lucide-react";

type InputFieldLabelProps = {
  label: string;
  isFocused: boolean;
  /** Whether the label sits on the top border. Otherwise it rests inside the field, like a placeholder. */
  isFloating?: boolean;
  /** The id of the input described by the label. */
  htmlFor?: string;
  isMandatory?: boolean;
  isError?: boolean;
};

export const InputFieldLabel: React.FC<InputFieldLabelProps> = ({
  label,
  isFocused,
  isFloating = true,
  htmlFor,
  isMandatory,
  isError = false,
}) => {
  const textColor = isError
    ? "text-error-red"
    : isFocused
      ? "text-light-blue"
      : "text-sidebar-item";
  // The browser can autofill an input without notifying React, so that case is detected through CSS.
  const position = isFloating
    ? "top-0 scale-80"
    : "top-1/2 scale-100 group-has-[input:autofill]/field:top-0 group-has-[input:autofill]/field:scale-80";
  const gapScale = isFloating
    ? "scale-x-100"
    : "scale-x-0 group-has-[input:autofill]/field:scale-x-100";
  const transition =
    "transition-all duration-200 ease-in-out motion-reduce:transition-none";

  return (
    <>
      {/* Opens a gap in the top border. It never moves, so only the text is seen traveling.
          The hidden copy of the label gives the gap its width. */}
      <span
        aria-hidden
        className={`
          absolute left-2.5 -top-0.5 h-1 px-1 z-1 overflow-hidden bg-white
          text-[0.68rem] whitespace-nowrap pointer-events-none
          ${gapScale} ${transition}
        `}
      >
        <span className="invisible flex items-center gap-x-[0.1rem]">
          {isMandatory && <Asterisk size={9} className="shrink-0" />}
          {label}
        </span>
      </span>

      <label
        htmlFor={htmlFor}
        className={`
          absolute left-3.5 z-1 -translate-y-1/2 origin-left ${position} ${transition}
          ${isFocused ? "font-normal" : "font-light"} text-[0.85rem] leading-none ${textColor}
          flex items-center gap-x-[0.1rem] whitespace-nowrap pointer-events-none
        `}
      >
        {isMandatory && (
          <Asterisk
            size={11}
            strokeWidth={3}
            className="text-error-red shrink-0"
          />
        )}
        {label}
      </label>
    </>
  );
};
