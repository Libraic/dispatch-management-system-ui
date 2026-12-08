import { searchByCriteria } from "#/shared/api/searchByCriteria";
import { filterLoadsByCompany } from "#/shared/utils/api-query-utils";
import type {
  LoadData,
  LoadStatus,
} from "#/features/planner/types/planner-types";
import type {
  GetLoadResponse,
  GetLoadStartingPointResponse,
  UpsertLoadResponse,
} from "#/features/planner/types/load.api.types";
import {
  LOADS_BASE_URL,
  LOADS_COLUMNS,
  LOADS_DOCUMENTS,
  LOADS_RELATIONS_URL,
  LOADS_STARTING_POINT_PATH,
} from "#/shared/api/constants/apiPaths.constants";
import type {
  ApiResponse,
  NoContentResponse,
  Page,
} from "#/shared/types/api.types";
import { toUpsertLoadRequest } from "#/features/planner/utils/loads.transformer";

import type { Load } from "#/features/loads/components/View/view.types";
import type { Column } from "#/shared/types/view.types";
import api from "#/shared/api/client/apiClient";

export const upsertLoad = async (
  loadData: LoadData,
  relationId: string,
  loadStatus?: LoadStatus,
): ApiResponse<UpsertLoadResponse> => {
  const upsertRequest = toUpsertLoadRequest(loadData, relationId);
  if (loadStatus) {
    upsertRequest.loadStatus = loadStatus;
  }

  return api.put<UpsertLoadResponse>(LOADS_BASE_URL, upsertRequest);
};

export const deleteLoadByUuid = async (
  loadUuid: string,
): ApiResponse<NoContentResponse> => {
  return api.delete<NoContentResponse>(LOADS_BASE_URL + `/${loadUuid}`);
};

export const getLoadData = async (
  relationId: string,
  startDate: string,
  endDate: string,
): ApiResponse<GetLoadResponse[]> => {
  const url = LOADS_RELATIONS_URL + `/${relationId}`;
  const params = {
    startDate,
    endDate,
  };
  return api.get<GetLoadResponse[]>(url, {
    params: params,
  });
};

export const ingestDocument = async (
  file: File,
): ApiResponse<GetLoadResponse> => {
  const formData = new FormData();
  formData.append("file", file);
  return api.post<GetLoadResponse>(LOADS_DOCUMENTS, formData);
};

export const getStartingPointLocation = async (
  relationUuid: string,
  date: string,
): ApiResponse<GetLoadStartingPointResponse> => {
  const url =
    LOADS_RELATIONS_URL + `/${relationUuid}` + LOADS_STARTING_POINT_PATH;
  const params = {
    date,
  };
  return api.get<GetLoadStartingPointResponse>(url, {
    params: params,
  });
};

export const getLoads = (
  companyUuid: string,
  page?: number,
): ApiResponse<Page<Load>> =>
  searchByCriteria<Load>(LOADS_BASE_URL, [filterLoadsByCompany(companyUuid)], {
    page,
  });

export const getLoadsColumns = async (): ApiResponse<Column[]> => {
  return api.get<Column[]>(LOADS_COLUMNS);
};
