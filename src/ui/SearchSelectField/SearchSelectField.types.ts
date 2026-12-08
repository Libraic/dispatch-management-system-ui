import type { SearchFilter } from "#/types/api/common/api-query-types";

/**
 * Describes where a SearchSelectField fetches its options from and how it shows them.
 * Plain functions replace the old Renderable classes: no constructor is needed.
 */
export type SearchSource<T> = {
  /** The endpoint returning a Page<T>. */
  endpoint: string;
  /** The field the typed text is matched against. */
  searchField: string;
  /** A stable, unique key for an option (usually its uuid). */
  getOptionKey: (option: T) => string;
  /** The text shown for an option, in the list and once selected. */
  getOptionLabel: (option: T) => string;
};

export type SearchOptionsQuery = {
  value: string;
  size: number;
  searchFilters?: SearchFilter[];
};
