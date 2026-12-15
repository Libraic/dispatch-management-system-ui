export interface ApiError {
  message: string;
  type: ErrorType;
  httpStatus?: number;
  errors?: Record<string, string>;
}

export enum ErrorType {
  Validation = "VALIDATION",
  General = "GENERAL",
  System = "SYSTEM",
}

export interface HandleApiErrorOptions<TFieldErrors> {
  error: ApiError;
  setFieldErrors?: (errors: TFieldErrors) => void;
  showToast: (message: string) => void;
}

type Result<T, E> = { ok: true; data: T } | { ok: false; error: E };

export type ApiResponse<T> = Promise<Result<T, ApiError>>;

export type NoContentResponse = {};

export interface PageDetails {
  size: number; // How many items per page
  number: number; // The page number
  totalElements: number;
  totalPages: number;
}

export interface Page<T> {
  content: T[];
  page: PageDetails;
}
