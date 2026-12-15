/** The operations the backend's search endpoints support. */
export enum SearchOperation {
  Equals = "equals",
  StartsWith = "startsWith",
  Contains = "contains",
  IsNull = "isNull",
}

/** One condition of a search; nested fields use dots, e.g. "company.uuid". */
export type SearchFilter = {
  field: string;
  operation: SearchOperation;
  value?: string;
};

/** The body of a POST <entity>/search request; all filters must match. */
export type SearchCriteria = {
  filters: SearchFilter[];
};

export type PaginationData = {
  size: number;
  pages: number;
};

export enum Entity {
  DISPATCHER = "Dispatcher",
  DRIVER = "Driver",
  TRUCK = "Truck",
  TRAILER = "Trailer",
  CITY = "City",
}
