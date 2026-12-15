import type { ToastDetails } from "#/shared/ui/Toast/ToastComponent/Toast.types";
import { ToastType } from "#/shared/ui/Toast/types";

export const TOAST_DATA: Record<ToastType, ToastDetails> = {
  [ToastType.Error]: {
    borderColor: "border-toast-error",
    backgroundColor: "bg-toast-error-bg",
    svgColor: "var(--color-toast-error)",
    iconCode: "info",
    headerMessage: "Something went wrong",
  },
  [ToastType.Success]: {
    borderColor: "border-toast-success",
    backgroundColor: "bg-toast-success-bg",
    svgColor: "var(--color-toast-success)",
    iconCode: "check_circle",
    headerMessage: "Action successfully completed",
  },
};
