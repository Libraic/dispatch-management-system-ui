import type { Column } from "#/shared/types/view.types";

export const DRIVERS_VIEW_COLUMNS: Column[] = [
  { key: "name", label: "Name" },
  { key: "dispatcherName", label: "Dispatcher" },
  { key: "truckNumber", label: "Truck" },
  { key: "trailerNumber", label: "Trailer" },
];

export const DRIVERS_VIEW_COLUMNS_LAYOUT =
  "grid-cols-[minmax(12rem,1.6fr)_minmax(10rem,1.4fr)_minmax(7rem,1fr)_minmax(7rem,1fr)_2.5rem] gap-x-6 px-6";
