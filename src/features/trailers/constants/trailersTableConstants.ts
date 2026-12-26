import type { Column } from "#/shared/types/view.types";

export const TRAILERS_VIEW_COLUMNS: Column[] = [
  { key: "trailerNumber", label: "Trailer Number" },
  { key: "trailerType", label: "Trailer Type" },
  { key: "trailerYear", label: "Trailer Year" },
  { key: "vinNumber", label: "VIN Number" },
  { key: "trailerMake", label: "Trailer Make" },
];

export const TRAILERS_VIEW_COLUMNS_LAYOUT =
  "grid-cols-[minmax(8rem,1fr)_minmax(7rem,1fr)_minmax(7rem,1fr)_minmax(12rem,1.6fr)_minmax(8rem,1fr)_2.5rem] gap-x-6 px-6";
