import type { ToastType } from "#/shared/ui/Toast/types";

export interface ToastDetails {
  borderColor: string;
  backgroundColor: string;
  iconCode: string;
  svgColor: string;
  headerMessage: string;
}

export type ToastProps = { message: string; type: ToastType };
