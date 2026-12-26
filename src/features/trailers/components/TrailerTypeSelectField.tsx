import { type FC, useState } from "react";
import { TrailerTypeOption } from "#/features/trailers/components/TrailerTypeOption";
import { TRAILER_TYPES } from "#/features/trailers/constants/trailer.constants";
import { BLANK_STRING } from "#/shared/constants/globalConstants";
import { SelectFieldBase } from "#/shared/ui/SearchSelectField/SelectFieldBase";

type TrailerTypeSelectFieldProps = {
  trailerType?: string;
  onChange: (trailerType: string) => void;
  errorMessage?: string;
};

/**
 * Selects one of the TRAILER_TYPES. They can be searched by either their type or their initials.
 */
export const TrailerTypeSelectField: FC<TrailerTypeSelectFieldProps> = ({
  trailerType,
  onChange,
  errorMessage,
}) => {
  const [query, setQuery] = useState(BLANK_STRING);
  const [isOpen, setIsOpen] = useState(false);

  const searchedText = query.trim().toLowerCase();
  const options = TRAILER_TYPES.filter(
    ({ type, initials }) =>
      type.toLowerCase().includes(searchedText) ||
      initials.toLowerCase().startsWith(searchedText),
  );

  return (
    <SelectFieldBase
      label="Trailer Type"
      options={options}
      getOptionKey={({ type }) => type}
      renderOption={(option) => <TrailerTypeOption trailerType={option} />}
      query={query}
      onQueryChange={setQuery}
      isOpen={isOpen}
      onOpenChange={setIsOpen}
      selectedLabel={trailerType}
      onSelect={({ type }) => onChange(type)}
      onClear={() => onChange(BLANK_STRING)}
      isMandatory={true}
      errorMessage={errorMessage}
    />
  );
};
