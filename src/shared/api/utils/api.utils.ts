import { AxiosError } from "axios";
import {
  FORBIDDEN_ERROR,
  HTTP_STATUS_FORBIDDEN,
  UNKNOWN_ERROR,
} from "#/shared/api/constants/api.constants";
import type { ApiError, HandleApiErrorOptions } from "#/shared/types/api.types";
import { ErrorType } from "#/shared/types/api.types";

/**
 * Converts any request failure (HTTP error response, network error, cancelled request) into an {@link ApiError}.
 */
export const toApiError = (error: unknown): ApiError => {
  const axiosError = error as AxiosError<{
    message: string;
    status: string;
    errorType: ErrorType;
    errors?: Record<string, string>;
  }>;
  const httpStatus = axiosError.response?.status;
  const fallbackMessage =
    httpStatus === HTTP_STATUS_FORBIDDEN ? FORBIDDEN_ERROR : UNKNOWN_ERROR;
  const message = axiosError.response?.data?.message || fallbackMessage;
  const type = axiosError.response?.data?.errorType || ErrorType.General;
  const errors = axiosError.response?.data?.errors;
  return { message, type, httpStatus, errors };
};

export const isForbiddenError = (error: ApiError) =>
  error.httpStatus === HTTP_STATUS_FORBIDDEN;

export function handleApiError<TFieldErrors extends Record<string, string>>({
  error,
  setFieldErrors,
  showToast,
}: HandleApiErrorOptions<TFieldErrors>) {
  if (isForbiddenError(error)) {
    showToast(error.message);
    return null;
  }

  if (error.type === ErrorType.Validation && error.errors && setFieldErrors) {
    setFieldErrors(error.errors as TFieldErrors);
    return error.errors as TFieldErrors;
  }

  showToast(error.message);
  return null;
}
