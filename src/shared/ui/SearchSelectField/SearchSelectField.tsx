import { useState } from "react";
import { BLANK_STRING } from "#/shared/constants/globalConstants";
import { DEFAULT_PAGE_SIZE } from "#/shared/api/constants/api.constants";
import type { SearchFilter } from "#/shared/types/apiQueryTypes";
import type { SearchSource } from "#/shared/ui/SearchSelectField/SearchSelectField.types";
import { SelectFieldBase } from "#/shared/ui/SearchSelectField/SelectFieldBase";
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

  const { options, isLoading } = useSearchOptions({
    source,
    value: query,
    size: pageSize,
    isEnabled: isOpen && !selectedLabel,
    searchFilters,
  });

  return (
    <SelectFieldBase
      label={label}
      options={options}
      isLoading={isLoading}
      getOptionKey={source.getOptionKey}
      renderOption={source.getOptionLabel}
      query={query}
      onQueryChange={setQuery}
      isOpen={isOpen}
      onOpenChange={setIsOpen}
      selectedLabel={selectedLabel}
      onSelect={onSelect}
      onClear={onClear}
      isMandatory={isMandatory}
      errorMessage={errorMessage}
    />
  );
};
