import { useContext } from "react";
import { CompanyRegistrationContext } from "#/features/companies/context/CompanyRegistrationContext";
import { DateSelectorField } from "#/shared/ui/Selectors/DateSelectorField";

export const CompanyStartAndServiceDateSelector = () => {
  const context = useContext(CompanyRegistrationContext)!;
  const registrationData = context.registrationData;
  const setRegistrationData = context.setRegistrationData;
  return (
    <div className="flex flex-row gap-x-10 items-center">
      <DateSelectorField
        label="Service Date"
        setDate={(date: string) => {
          setRegistrationData((prevData) => ({
            ...prevData,
            serviceDate: date,
          }));
        }}
        date={registrationData.serviceDate}
      />
      <DateSelectorField
        label="Start Date"
        setDate={(date: string) => {
          setRegistrationData((prevData) => ({
            ...prevData,
            startDate: date,
          }));
        }}
        date={registrationData.startDate}
      />
    </div>
  );
};
