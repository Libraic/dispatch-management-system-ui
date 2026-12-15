import { useCallback } from "react";
import { useParams } from "react-router-dom";
import { PaginationBar } from "#/shared/ui/PaginationBar/public/PaginationBar";
import { TableHeader } from "#/shared/ui/Table/public/TableHeader";
import { DISPATCHER_REGISTRATION } from "#/shared/routes/routes";
import { DISPATCHERS_PAGE_HEADER } from "#/shared/constants/header-constants";
import { usePagination } from "#/shared/hooks/usePagination";
import { usePage } from "#/shared/hooks/usePage";
import { getDispatchersByCriteria } from "#/features/dispatchers/api/dispatchers.api";
import type { GetDispatcherByCriteriaResponse } from "#/features/dispatchers/api/dispatcher.api.types";
import {
  DispatchersTableContext,
  type DispatchersTableContextData,
} from "#/features/dispatchers/context/DispatchersTableContext";
import { DispatchersTable } from "#/features/dispatchers/components/DispatchersTable";

export const DispatchersPage = () => {
  const { companyUuid } = useParams();
  const fetchDispatchers = useCallback(
    (pageNumber?: number) => getDispatchersByCriteria(companyUuid!, pageNumber),
    [companyUuid],
  );
  const { data, loadPage } =
    usePage<GetDispatcherByCriteriaResponse>(fetchDispatchers);
  const pagination = usePagination(data.page);

  const context: DispatchersTableContextData = {
    pagination,
    dispatchers: data,
    fetchFn: loadPage,
  };

  return (
    <div className="flex flex-col justify-center gap-y-[1.5rem] mx-[4rem]">
      <TableHeader
        companyUuid={companyUuid!}
        headerData={DISPATCHERS_PAGE_HEADER}
        buttonSubroute={DISPATCHER_REGISTRATION}
        buttonLabel="Add Dispatcher"
      />
      <DispatchersTableContext value={context}>
        <DispatchersTable />
      </DispatchersTableContext>
      <PaginationBar pagination={pagination} fetchFn={loadPage} />
    </div>
  );
};
