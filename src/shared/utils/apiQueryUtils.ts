import { SearchOperation } from "#/shared/types/apiQueryTypes";
import {
  COMPANY_UUID_FIELD,
  LOAD_COMPANY_UUID_FIELD,
} from "#/shared/api/constants/apiQuery.constants";
import type { SearchFilter } from "#/shared/types/apiQueryTypes";

/** Limits a search of drivers, dispatchers, trucks or trailers to one company. */
export const filterByCompany = (companyUuid: string): SearchFilter => ({
  field: COMPANY_UUID_FIELD,
  operation: SearchOperation.Equals,
  value: companyUuid,
});

/** Limits a search of loads to one company (required by the backend). */
export const filterLoadsByCompany = (companyUuid: string): SearchFilter => ({
  field: LOAD_COMPANY_UUID_FIELD,
  operation: SearchOperation.Equals,
  value: companyUuid,
});
