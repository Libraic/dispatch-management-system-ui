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
  ApiError,
  NoContentResponse,
  Page,
  Result,
} from "#/shared/types/api.types";
import { getApiError } from "#/shared/api/utils/api.utils";
import { toUpsertLoadRequest } from "#/features/planner/utils/loads.transformer";

import type { Load } from "#/features/loads/components/View/view.types";
import type { Column } from "#/shared/types/view.types";
import api from "#/shared/api/client/apiClient";

export const upsertLoad = async (
  loadData: LoadData,
  relationId: string,
  loadStatus?: LoadStatus,
): Promise<Result<UpsertLoadResponse, ApiError>> => {
  const upsertRequest = toUpsertLoadRequest(loadData, relationId);
  if (loadStatus) {
    upsertRequest.loadStatus = loadStatus;
  }

  try {
    const response = await api.put(LOADS_BASE_URL, upsertRequest);
    return {
      ok: true,
      data: response.data,
    };
  } catch (error: unknown) {
    return getApiError(error);
  }
};

export const deleteLoadByUuid = async (
  loadUuid: string,
): Promise<Result<NoContentResponse, ApiError>> => {
  try {
    const response = await api.delete(LOADS_BASE_URL + `/${loadUuid}`);
    return {
      ok: true,
      data: response.data,
    };
  } catch (error: any) {
    return getApiError(error);
  }
};

export const getLoadData = async (
  relationId: string,
  startDate: string,
  endDate: string,
): Promise<Result<GetLoadResponse[], ApiError>> => {
  const url = LOADS_RELATIONS_URL + `/${relationId}`;
  const params = {
    startDate,
    endDate,
  };
  try {
    const response = await api.get(url, {
      params: params,
    });
    return {
      ok: true,
      data: response.data,
    };
  } catch (error: any) {
    return getApiError(error);
  }
};

export const ingestDocument = async (
  file: File,
): Promise<Result<GetLoadResponse, ApiError>> => {
  const formData = new FormData();
  formData.append("file", file);
  try {
    const ingestResponse = await api.post(LOADS_DOCUMENTS, formData);
    return {
      ok: true,
      data: ingestResponse.data,
    };
  } catch (error) {
    return getApiError(error);
  }
};

export const getStartingPointLocation = async (
  relationUuid: string,
  date: string,
): Promise<Result<GetLoadStartingPointResponse, ApiError>> => {
  const url =
    LOADS_RELATIONS_URL + `/${relationUuid}` + LOADS_STARTING_POINT_PATH;
  const params = {
    date,
  };
  try {
    const response = await api.get(url, {
      params: params,
    });
    return {
      ok: true,
      data: response.data,
    };
  } catch (error: any) {
    return getApiError(error);
  }
};

export const getLoads = (
  companyUuid: string,
  page?: number,
): Promise<Result<Page<Load>, ApiError>> =>
  searchByCriteria<Load>(LOADS_BASE_URL, [filterLoadsByCompany(companyUuid)], {
    page,
  });

export const getLoadsColumns = async (): Promise<
  Result<Column[], ApiError>
> => {
  try {
    const response = await api.get(LOADS_COLUMNS);
    return {
      ok: true,
      data: response.data,
    };
  } catch (error: any) {
    return getApiError(error);
  }
};
