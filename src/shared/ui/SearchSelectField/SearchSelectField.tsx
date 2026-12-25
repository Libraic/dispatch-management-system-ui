import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import { InputFieldLabel } from "#/shared/ui/InputField/components/public/InputFieldLabel";
import { ErrorContainer } from "#/shared/ui/ErrorContainer/ErrorContainer";
import { BLANK_STRING } from "#/shared/constants/globalConstants";
import { DEFAULT_PAGE_SIZE } from "#/shared/api/constants/api.constants";
import { Z_INDEX_6 } from "#/shared/constants/tailwind/tailwindLayout.constants";
import type { SearchFilter } from "#/shared/types/apiQueryTypes";
import type { SearchSource } from "#/shared/ui/SearchSelectField/SearchSelectField.types";
import { useSearchOptions } from "#/shared/ui/SearchSelectField/useSearchOptions";

type SearchSelectFieldProps<T> = {
  label: string;
  source: SearchSource<T>;
  /** The label of the selected option; empty when nothing is selected. */
  selectedLabel?: string;
  onSelect: (option: T) => void;
  onClear: () => void;
  /** Extra filters, e.g. filterByCompany(companyUuid). */
  searchFilters?: SearchFilter[];
  /** How many options are fetched at once. Defaults to 10. */
  pageSize?: number;
  isMandatory?: boolean;
  errorMessage?: string;
};

export const SearchSelectField = <T,>({
  label,
  source,
  selectedLabel,
  onSelect,
  onClear,
  searchFilters,
  pageSize = DEFAULT_PAGE_SIZE,
  isMandatory,
  errorMessage,
}: SearchSelectFieldProps<T>) => {
  const [query, setQuery] = useState(BLANK_STRING);
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const inputId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasSelection = Boolean(selectedLabel);

  const { options, isLoading } = useSearchOptions({
    source,
    value: query,
    size: pageSize,
    isEnabled: isOpen && !hasSelection,
    searchFilters,
  });

  useEffect(() => {
    if (!isOpen) return;
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, [isOpen]);

  const selectOption = (option: T) => {
    onSelect(option);
    setQuery(BLANK_STRING);
    setIsOpen(false);
  };

  const clearSelection = () => {
    onClear();
    setQuery(BLANK_STRING);
    setIsOpen(true);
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
          id={inputId}
          className={`flex-1 min-w-0 py-[0.8rem] leading-none font-light text-[0.85rem] text-sidebar-item-hover bg-transparent border-none focus:outline-none truncate ${hasSelection ? "cursor-default" : BLANK_STRING}`}
          type="text"
          autoComplete="off"
          readOnly={hasSelection}
          value={hasSelection ? selectedLabel : query}
          onFocus={() => {
            setIsFocused(true);
            if (!hasSelection) {
              setIsOpen(true);
            }
          }}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={(e) => e.key === "Escape" && setIsOpen(false)}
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
                  key={source.getOptionKey(option)}
                  role="option"
                  aria-selected={false}
                  onClick={() => selectOption(option)}
                  className="px-4 py-2 text-[0.85rem] font-light text-sidebar-item-hover truncate hover:bg-sidebar-item-hover-background hover:cursor-pointer"
                >
                  {source.getOptionLabel(option)}
                </li>
              ))
            )}
          </ul>
        )}
      </div>

      {errorMessage && <ErrorContainer errorMessage={errorMessage} />}
    </div>
  );
};
