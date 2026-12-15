import { SearchOperation } from "#/shared/types/apiQueryTypes";
import type { ApiResponse, Page } from "#/shared/types/api.types";
import { searchByCriteria } from "#/shared/api/searchByCriteria";
import type {
  SearchOptionsQuery,
  SearchSource,
} from "#/shared/ui/SearchSelectField/SearchSelectField.types";

export const fetchSearchOptions = <T>(
  source: SearchSource<T>,
  { value, size, searchFilters = [] }: SearchOptionsQuery,
): ApiResponse<Page<T>> =>
  searchByCriteria<T>(
    source.endpoint,
    [
      ...searchFilters,
      ...(value.trim()
        ? [
            {
              field: source.searchField,
              operation: SearchOperation.StartsWith,
              value: value.trim(),
            },
          ]
        : []),
    ],
    { size },
  );
