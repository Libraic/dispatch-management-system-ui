export interface ToastData {
  getMessage: () => string;
  getIdentifier: () => string | null;
  withErrorMessage: (message: string) => void;
  withSuccessMessage: (message: string) => void;
  getOperationResult: () => ToastType;
}

export enum ToastType {
  Error = "ERROR",
  Success = "SUCCESS",
}
