import { createContext } from "react";
import type {
  CompanyRegistrationData,
  CompanyRegistrationError,
} from "#/features/companies/types/companyRegistrationData";
import type { RegistrationContextData } from "#/features/drivers/context/context.types";

export const CompanyRegistrationContext = createContext<
  | RegistrationContextData<CompanyRegistrationData, CompanyRegistrationError>
  | undefined
>(undefined);
