import { LoadStatus } from "#/features/planner/types/plannerTypes";
import type { LoadBlockStyleRecord } from "#/features/planner/components/internal/blocks/LoadBlock/LoadBlock.types";

export const LOAD_STATUS_COLORS: LoadBlockStyleRecord = {
  [LoadStatus.Booked]: {
    textColor: "text-load-booked",
    backgroundColor: "bg-load-booked-bg",
    borderColor: "border-load-booked",
  },
  [LoadStatus.Dispatched]: {
    textColor: "text-load-dispatched",
    backgroundColor: "bg-load-dispatched-bg",
    borderColor: "border-load-dispatched",
  },
  [LoadStatus.Transit]: {
    textColor: "text-load-transit",
    backgroundColor: "bg-load-transit-bg",
    borderColor: "border-load-transit",
  },
  [LoadStatus.Delivered]: {
    textColor: "text-load-delivered",
    backgroundColor: "bg-load-delivered-bg",
    borderColor: "border-load-delivered",
  },
  [LoadStatus.DocsSent]: {
    textColor: "text-load-docs-sent",
    backgroundColor: "bg-load-docs-sent-bg",
    borderColor: "border-load-docs-sent",
  },
  [LoadStatus.Invoiced]: {
    textColor: "text-load-invoiced",
    backgroundColor: "bg-load-invoiced-bg",
    borderColor: "border-load-invoiced",
  },
  [LoadStatus.Paid]: {
    textColor: "text-load-paid",
    backgroundColor: "bg-load-paid-bg",
    borderColor: "border-load-paid",
  },
};
