import type { Column } from "#/shared/types/view.types";

export const TRUCKS_VIEW_COLUMNS: Column[] = [
  { key: "truckNumber", label: "Truck Number" },
  { key: "vinNumber", label: "VIN Number" },
  { key: "model", label: "Model" },
  { key: "truckMake", label: "Truck Make" },
  { key: "fuelType", label: "Fuel Type" },
];

export const TRUCKS_VIEW_COLUMNS_LAYOUT =
  "grid-cols-[minmax(8rem,1fr)_minmax(12rem,1.6fr)_minmax(7rem,1fr)_minmax(7rem,1fr)_minmax(8rem,1fr)_2.5rem] gap-x-6 px-6";
