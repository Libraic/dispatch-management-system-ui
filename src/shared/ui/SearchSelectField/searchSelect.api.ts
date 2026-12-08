import type { ApiError, Page, Result } from "#/shared/types/api.types";
import { searchByCriteria } from "#/shared/api/searchByCriteria";
import type {
  SearchOptionsQuery,
  SearchSource,
} from "#/shared/ui/SearchSelectField/SearchSelectField.types";

export const fetchSearchOptions = <T>(
  source: SearchSource<T>,
  { value, size, searchFilters = [] }: SearchOptionsQuery,
): Promise<Result<Page<T>, ApiError>> =>
  searchByCriteria<T>(
    source.endpoint,
    [
      ...searchFilters,
      ...(value.trim()
        ? [
            {
              field: source.searchField,
              operation: "startsWith" as const,
              value: value.trim(),
            },
          ]
        : []),
    ],
    { size },
  );
