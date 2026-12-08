import { searchByCriteria } from "#/shared/api/searchByCriteria";
import type {
  ApiResponse,
  NoContentResponse,
  Page,
} from "#/shared/types/api.types";
import type { CompanySettings } from "#/features/companies/components/CompanySettings/Settings/Settings.types";
import type {
  GetCompanySettingsResponse,
  UpdateCompanySettingsRequest,
} from "#/features/companies/api/api.types";
import {
  COMPANIES_BASE_URL,
  COMPANIES_SETTINGS_URL,
  COMPANY_REGISTRATION_URL,
  COMPANY_TOKEN_REGISTRATION_VALIDATION,
} from "#/shared/api/constants/apiPaths.constants";
import type { CompanyData } from "#/features/companies/types/company-api-response-types";
import { createCreateCompanyRequestFromCompanyRegistrationData } from "#/features/companies/utils/company-registration-utils";
import type { CompanyRegistrationData } from "#/features/companies/types/company-registration-data";
import api from "#/shared/api/client/apiClient";
import type { AuthenticationResponse } from "#/features/authentication/api/api.types";

export const getCompanies = (page?: number): ApiResponse<Page<CompanyData>> =>
  searchByCriteria<CompanyData>(COMPANIES_BASE_URL, [], { page });

export const getCompanyByUuid = async (
  companyUuid: string,
): ApiResponse<CompanyData> => {
  const url = `${COMPANIES_BASE_URL}/${companyUuid}`;
  return api.get<CompanyData>(url);
};

export const saveCompany = async (
  companyRegistrationData: CompanyRegistrationData,
  invitationToken?: string,
): ApiResponse<AuthenticationResponse> => {
  const createCompanyRequest =
    createCreateCompanyRequestFromCompanyRegistrationData(
      companyRegistrationData,
      invitationToken,
    );
  return api.post<AuthenticationResponse>(
    COMPANY_REGISTRATION_URL,
    createCompanyRequest,
  );
};

export const changeSettings = async (
  companyId: string,
  settings: CompanySettings,
): ApiResponse<NoContentResponse> => {
  const request: UpdateCompanySettingsRequest = {
    timezone: settings.timezone.value,
  };

  const url = getCompanySettingsUrl(companyId);
  return api.put<NoContentResponse>(url, request);
};

export const getSettings = async (
  companyId: string,
): ApiResponse<GetCompanySettingsResponse> => {
  const url = getCompanySettingsUrl(companyId);
  return api.get<GetCompanySettingsResponse>(url);
};

export const validateToken = async (
  token?: string | null,
): ApiResponse<NoContentResponse> => {
  return api.get<NoContentResponse>(COMPANY_TOKEN_REGISTRATION_VALIDATION, {
    params: { token },
  });
};

const getCompanySettingsUrl = (uuid: string) =>
  `${COMPANIES_BASE_URL}/${uuid}${COMPANIES_SETTINGS_URL}`;
