import { createContext } from "react";
import type { Pagination } from "#/shared/hooks/usePagination";
import type { Page } from "#/shared/types/api.types";
import type { GetDispatcherByCriteriaResponse } from "#/features/dispatchers/api/dispatcher.api.types";

export type DispatchersTableContextData = {
  pagination: Pagination;
  dispatchers: Page<GetDispatcherByCriteriaResponse>;
  fetchFn: (pageNumber: number) => void;
};

export const DispatchersTableContext = createContext<
  DispatchersTableContextData | undefined
>(undefined);
