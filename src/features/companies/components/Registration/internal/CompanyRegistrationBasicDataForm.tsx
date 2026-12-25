import { TextualInputField } from "#/shared/ui/InputField/components/public/TextualInputField";
import { setCompanyStringField } from "#/features/companies/utils/companyRegistrationUtils";
import { BLANK_STRING } from "#/shared/constants/globalConstants";
import { useContext } from "react";
import { CompanyRegistrationContext } from "#/features/companies/context/CompanyRegistrationContext";

export const CompanyRegistrationBasicDataForm = () => {
  const context = useContext(CompanyRegistrationContext)!;
  const companyRegistrationData = context.registrationData;
  const companyRegistrationErrors = context.registrationDataError;
  const setCompanyRegistrationData = context.setRegistrationData;
  return (
    <div className="flex flex-row gap-5.5 mb-10">
      <TextualInputField
        label="Name"
        inputFieldValue={companyRegistrationData.name}
        isMandatory={true}
        errorMessage={companyRegistrationErrors.name}
        saveInputData={(companyName: string) =>
          setCompanyStringField(setCompanyRegistrationData, "name", companyName)
        }
      />
      <TextualInputField
        label="MC Number"
        inputFieldValue={companyRegistrationData?.mcNumber ?? BLANK_STRING}
        saveInputData={(mcNumber: string) =>
          setCompanyStringField(
            setCompanyRegistrationData,
            "mcNumber",
            mcNumber,
          )
        }
      />
      <TextualInputField
        label="Address"
        inputFieldValue={companyRegistrationData?.address ?? BLANK_STRING}
        saveInputData={(address: string) =>
          setCompanyStringField(setCompanyRegistrationData, "address", address)
        }
      />
    </div>
  );
};
