import { useMemo, useState } from "react";
import { BLANK_STRING } from "#/shared/constants/globalConstants";
import type { ToastData } from "#/shared/ui/Toast/types";
import { ToastType } from "#/shared/ui/Toast/types";

export const useToast = (): ToastData => {
  const [message, setMessage] = useState<string>(BLANK_STRING);
  const [toastId, setToastId] = useState<string | null>(null);
  const [toastType, setToastType] = useState<ToastType>(ToastType.Error);

  return useMemo(
    () => ({
      getMessage: () => message,
      getIdentifier: () => toastId,
      withErrorMessage: (msg: string) => {
        setMessage(msg);
        setToastType(ToastType.Error);
        setToastId(Date.now().toString());
      },
      withSuccessMessage: (msg: string) => {
        setMessage(msg);
        setToastType(ToastType.Success);
        setToastId(Date.now().toString());
      },
      getOperationResult: () => toastType,
    }),
    [message, toastId, toastType],
  );
};
