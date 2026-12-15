import type { Column } from "#/shared/types/view.types";

export const DISPATCHERS_VIEW_COLUMNS: Column[] = [
  { key: "name", label: "Name" },
  { key: "phoneNumber", label: "Phone Number" },
];

export const DISPATCHERS_VIEW_COLUMNS_LAYOUT =
  "grid-cols-[minmax(12rem,1.6fr)_minmax(10rem,1fr)] gap-x-6 px-6";
