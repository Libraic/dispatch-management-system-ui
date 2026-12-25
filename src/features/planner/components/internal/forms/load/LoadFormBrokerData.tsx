import { useContext } from "react";
import { TextualInputField } from "#/shared/ui/InputField/components/public/TextualInputField";
import { setObjectStringField } from "#/shared/utils/registrationUtils";
import { BLANK_STRING } from "#/shared/constants/globalConstants";
import { PhoneNumberInputField } from "#/shared/ui/InputField/components/public/PhoneNumberInputField/PhoneNumberInputField";
import { LoadContext } from "#/features/planner/context/LoadContext";

export const LoadFormBrokerData = () => {
  const loadContext = useContext(LoadContext)!!;
  return (
    <div className="flex flex-row gap-x-5">
      <TextualInputField
        label="Broker"
        placeholder="Degiro"
        inputFieldValue={loadContext.loadData.broker}
        saveInputData={(broker: string) =>
          setObjectStringField(loadContext.setLoadData, "broker", broker)
        }
        isMandatory={true}
        errorMessage={loadContext.loadDataErrors.brokerError}
        tailwindProperties={{ maxWidth: "max-w-[11.40rem]" }}
      />
      <TextualInputField
        label="Representative"
        placeholder="C. H. Robinson"
        inputFieldValue={loadContext.loadData.representative ?? BLANK_STRING}
        saveInputData={(representative: string) =>
          setObjectStringField(
            loadContext.setLoadData,
            "representative",
            representative,
          )
        }
        tailwindProperties={{ maxWidth: "max-w-[11.40rem]" }}
      />
      <PhoneNumberInputField
        label="Contact Number"
        phoneNumber={loadContext.loadData.representativeContactNumber}
        onPhoneNumberChange={(representativeContactNumber: string) =>
          setObjectStringField(
            loadContext.setLoadData,
            "representativeContactNumber",
            representativeContactNumber,
          )
        }
        errorMessage={
          loadContext.loadDataErrors.representativeContactNumberError
        }
      />
    </div>
  );
};
