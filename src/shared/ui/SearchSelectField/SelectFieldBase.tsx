import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import { InputFieldLabel } from "#/shared/ui/InputField/components/public/InputFieldLabel";
import { ErrorContainer } from "#/shared/ui/ErrorContainer/ErrorContainer";
import { useOverflowTooltip } from "#/shared/ui/Tooltip/useOverflowTooltip";
import { BLANK_STRING } from "#/shared/constants/globalConstants";
import { Z_INDEX_6 } from "#/shared/constants/tailwind/tailwindLayout.constants";

type SelectFieldBaseProps<T> = {
  label: string;
  options: T[];
  isLoading?: boolean;
  /** A stable, unique key for an option. */
  getOptionKey: (option: T) => string;
  /** What is shown for an option in the list. */
  renderOption: (option: T) => ReactNode;
  /** The typed text the options are searched by. */
  query: string;
  onQueryChange: (query: string) => void;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  /** The label of the selected option; empty when nothing is selected. */
  selectedLabel?: string;
  onSelect: (option: T) => void;
  onClear: () => void;
  isMandatory?: boolean;
  errorMessage?: string;
};

/**
 * The look and behavior shared by the select fields. Where the options come from is up to the caller.
 */
export const SelectFieldBase = <T,>({
  label,
  options,
  isLoading = false,
  getOptionKey,
  renderOption,
  query,
  onQueryChange,
  isOpen,
  onOpenChange,
  selectedLabel,
  onSelect,
  onClear,
  isMandatory,
  errorMessage,
}: SelectFieldBaseProps<T>) => {
  const [isFocused, setIsFocused] = useState(false);
  const inputId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const hasSelection = Boolean(selectedLabel);
  const {
    textRef: inputRef,
    hoverProps,
    tooltip,
  } = useOverflowTooltip<HTMLInputElement>(selectedLabel);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        onOpenChange(false);
      }
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, [isOpen, onOpenChange]);

  const selectOption = (option: T) => {
    onSelect(option);
    onQueryChange(BLANK_STRING);
    onOpenChange(false);
  };

  const clearSelection = () => {
    onClear();
    onQueryChange(BLANK_STRING);
    onOpenChange(true);
    inputRef.current?.focus();
  };

  const isHighlighted = isOpen && !hasSelection;
  // The error border is slightly thinner, so the red reads less heavy.
  const borderColor = errorMessage
    ? "border-[1.5px] border-error-red"
    : isHighlighted
      ? "border-2 border-light-blue"
      : "border-2 border-light-grey";

  return (
    <div className="flex flex-col min-h-[5.5rem]">
      <div
        ref={containerRef}
        className={`group/field relative flex items-center max-w-[20rem] pl-3.5 pr-3 bg-white rounded-[0.6rem] transition-colors ${borderColor}`}
      >
        <InputFieldLabel
          label={label}
          isFocused={isHighlighted}
          isFloating={
            isHighlighted || isFocused || hasSelection || Boolean(query)
          }
          htmlFor={inputId}
          isMandatory={isMandatory}
          isError={Boolean(errorMessage)}
        />

        <input
          ref={inputRef}
          {...hoverProps}
          id={inputId}
          className={`flex-1 min-w-0 py-[0.8rem] leading-none font-light text-[0.85rem] text-sidebar-item-hover bg-transparent border-none focus:outline-none truncate ${hasSelection ? "cursor-default" : BLANK_STRING}`}
          type="text"
          autoComplete="off"
          readOnly={hasSelection}
          value={hasSelection ? selectedLabel : query}
          onFocus={() => {
            setIsFocused(true);
            if (!hasSelection) {
              onOpenChange(true);
            }
          }}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => {
            onQueryChange(e.target.value);
            onOpenChange(true);
          }}
          onKeyDown={(e) => e.key === "Escape" && onOpenChange(false)}
        />

        {/* The slot is always there, so selecting a value doesn't resize the field. */}
        <div className="flex items-center justify-center w-6 h-6 shrink-0">
          {hasSelection && (
            <button
              type="button"
              aria-label={`Clear ${label}`}
              onClick={clearSelection}
              className="flex items-center justify-center w-6 h-6 rounded-full text-sidebar-item hover:bg-sidebar-item-hover-background hover:text-sidebar-item-hover hover:cursor-pointer"
            >
              <X size={14} strokeWidth={2} />
            </button>
          )}
        </div>

        {isHighlighted && (
          <ul
            role="listbox"
            className={`absolute left-0 top-full mt-1 w-full max-h-[15rem] overflow-y-auto py-1 bg-white border border-sidebar-divider rounded-[0.6rem] shadow-[0_4px_12px_rgba(16,24,40,0.08)] ${Z_INDEX_6}`}
          >
            {isLoading && options.length === 0 ? (
              <li className="px-4 py-2 text-[0.85rem] font-light text-sidebar-item">
                Searching…
              </li>
            ) : options.length === 0 ? (
              <li className="px-4 py-2 text-[0.85rem] font-light text-sidebar-item">
                No results
              </li>
            ) : (
              options.map((option) => (
                <li
                  key={getOptionKey(option)}
                  role="option"
                  aria-selected={false}
                  onClick={() => selectOption(option)}
                  className="px-4 py-2 text-[0.85rem] font-light text-sidebar-item-hover truncate hover:bg-sidebar-item-hover-background hover:cursor-pointer"
                >
                  {renderOption(option)}
                </li>
              ))
            )}
          </ul>
        )}
      </div>

      {tooltip}
      {errorMessage && <ErrorContainer errorMessage={errorMessage} />}
    </div>
  );
};
