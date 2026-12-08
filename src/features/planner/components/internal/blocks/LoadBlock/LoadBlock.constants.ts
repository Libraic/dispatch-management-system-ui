import type { LoadBlockStyleRecord } from "#/features/planner/components/internal/blocks/LoadBlock/LoadBlock.types";

export const LOAD_STATUS_COLORS: LoadBlockStyleRecord = {
  Booked: {
    textColor: "text-load-booked",
    backgroundColor: "bg-load-booked-bg",
    borderColor: "border-load-booked",
  },
  Dispatched: {
    textColor: "text-load-dispatched",
    backgroundColor: "bg-load-dispatched-bg",
    borderColor: "border-load-dispatched",
  },
  Transit: {
    textColor: "text-load-transit",
    backgroundColor: "bg-load-transit-bg",
    borderColor: "border-load-transit",
  },
  Delivered: {
    textColor: "text-load-delivered",
    backgroundColor: "bg-load-delivered-bg",
    borderColor: "border-load-delivered",
  },
  "Docs Sent": {
    textColor: "text-load-docs-sent",
    backgroundColor: "bg-load-docs-sent-bg",
    borderColor: "border-load-docs-sent",
  },
  Invoiced: {
    textColor: "text-load-invoiced",
    backgroundColor: "bg-load-invoiced-bg",
    borderColor: "border-load-invoiced",
  },
  Paid: {
    textColor: "text-load-paid",
    backgroundColor: "bg-load-paid-bg",
    borderColor: "border-load-paid",
  },
};
