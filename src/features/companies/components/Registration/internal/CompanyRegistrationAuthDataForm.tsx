import { TextualInputField } from "#/shared/ui/InputField/components/public/TextualInputField";
import { COMPANY_EMAIL_PLACEHOLDER } from "#/shared/constants/placeholder-constants";
import { setCompanyStringField } from "#/features/companies/utils/company-registration-utils";
import { useContext } from "react";
import { CompanyRegistrationContext } from "#/features/companies/context/CompanyRegistrationContext";
import { PasswordInputField } from "#/shared/ui/InputField/components/public/PasswordInputField";

export const CompanyRegistrationAuthDataForm = () => {
  const context = useContext(CompanyRegistrationContext)!;
  const companyRegistrationData = context.registrationData;
  const companyRegistrationErrors = context.registrationDataError;
  const setCompanyRegistrationData = context.setRegistrationData;

  return (
    <div className="flex flex-row gap-5.5 mb-10">
      <TextualInputField
        label="E-mail"
        placeholder={COMPANY_EMAIL_PLACEHOLDER}
        inputFieldValue={companyRegistrationData.email}
        isMandatory={true}
        errorMessage={companyRegistrationErrors.email}
        saveInputData={(value: string) =>
          setCompanyStringField(setCompanyRegistrationData, "email", value)
        }
      />
      <PasswordInputField
        label="Password"
        inputFieldValue={companyRegistrationData.password}
        isMandatory={true}
        errorMessage={companyRegistrationErrors.password}
        saveInputData={(value: string) =>
          setCompanyStringField(setCompanyRegistrationData, "password", value)
        }
      />
      <PasswordInputField
        label="Confirm Password"
        inputFieldValue={companyRegistrationData.confirmPassword}
        isMandatory={true}
        errorMessage={companyRegistrationErrors.confirmPassword}
        saveInputData={(value: string) =>
          setCompanyStringField(
            setCompanyRegistrationData,
            "confirmPassword",
            value,
          )
        }
      />
    </div>
  );
};
