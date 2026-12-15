import { type FC, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextualInputField } from "#/shared/ui/InputField/components/public/TextualInputField";
import type {
  DispatcherRegistrationData,
  DispatcherRegistrationErrorData,
} from "#/features/dispatchers/api/dispatcher.api.types";
import { getDispatcherRegistrationErrors } from "#/features/dispatchers/validators/dispatcherRegistration.validator";
import {
  getDispatcherById,
  saveDispatcher,
} from "#/features/dispatchers/api/dispatchers.api";
import { createDispatcherRegistrationDataFromGetDispatcherByIdResponse } from "#/features/dispatchers/mappers/dispatcherRegistration.mapper";
import { DispatcherProfileRenderer } from "#/features/dispatchers/components/DispatcherProfileRenderer";
import { ToastContext } from "#/shared/ui/Toast/context/ToastContext";
import { SubmitButton } from "#/shared/ui/Buttons/SubmitButton";
import { CancelButton } from "#/shared/ui/Buttons/CancelButton";
import { setObjectStringField } from "#/shared/utils/registration-utils";
import { PhoneNumberInputField } from "#/shared/ui/InputField/components/public/PhoneNumberInputField/PhoneNumberInputField";
import {
  DEFAULT_PHONE_COUNTRY,
  PHONE_COUNTRIES,
} from "#/shared/ui/InputField/components/public/PhoneNumberInputField/PhoneNumberInputField.constants";

type DispatcherRegistrationProps = {
  companyUuid: string;
  backRoute: string;
  /** When given, the dispatcher is loaded and the form works in edit mode. */
  dispatcherId?: string;
};

/**
 * The dispatcher registration form, its live profile preview and the submit / cancel actions.
 */
export const DispatcherRegistration: FC<DispatcherRegistrationProps> = ({
  companyUuid,
  backRoute,
  dispatcherId,
}) => {
  const isEditMode = dispatcherId !== undefined;
  const [dispatcherRegistrationData, setDispatcherRegistrationData] =
    useState<DispatcherRegistrationData>({
      phoneCountryCode: DEFAULT_PHONE_COUNTRY.isoCode,
    });
  const [dispatcherRegistrationErrors, setDispatcherRegistrationErrors] =
    useState<DispatcherRegistrationErrorData>({});
  const navigate = useNavigate();
  const { showToast } = useContext(ToastContext);

  useEffect(() => {
    if (!dispatcherId) {
      return;
    }

    let isCancelled = false;
    void getDispatcherById(dispatcherId).then((response) => {
      if (isCancelled) {
        return;
      }
      if (response.ok) {
        setDispatcherRegistrationData(
          createDispatcherRegistrationDataFromGetDispatcherByIdResponse(
            response.data,
          ),
        );
      } else {
        showToast(response.error.message);
      }
    });

    return () => {
      isCancelled = true;
    };
  }, [dispatcherId, showToast]);

  const registerDispatcher = async () => {
    if (isEditMode) {
      // TODO: call the update endpoint once dispatchers.api.ts exposes one.
      showToast("Updating dispatchers is not available yet.");
      return;
    }

    const registrationErrors = getDispatcherRegistrationErrors(
      dispatcherRegistrationData,
    );
    setDispatcherRegistrationErrors(registrationErrors);
    if (Object.keys(registrationErrors).length > 0) {
      return;
    }

    const response = await saveDispatcher(
      dispatcherRegistrationData,
      companyUuid,
    );
    if (response.ok) {
      const message = isEditMode
        ? "The dispatcher was successfully updated"
        : "The dispatcher was successfully registered";
      showToast(message, "SUCCESS");
      return;
    }

    showToast(response.error.message);
  };

  const phoneCountry =
    PHONE_COUNTRIES.find(
      (country) =>
        country.isoCode === dispatcherRegistrationData.phoneCountryCode,
    ) ?? DEFAULT_PHONE_COUNTRY;

  return (
    <div className="flex flex-1 min-h-0">
      <div className="flex-1 flex flex-col gap-y-2 px-6 py-6">
        <section className="flex flex-col gap-y-5">
          <h2 className="text-[1rem] font-semibold tracking-wide text-sidebar-item-hover">
            Dispatcher Information
          </h2>
          <div className="grid grid-cols-2 gap-x-10 gap-y-5 w-fit">
            <TextualInputField
              label="Name"
              errorMessage={dispatcherRegistrationErrors.name}
              placeholder="John Doe"
              inputFieldValue={dispatcherRegistrationData.name}
              isMandatory={true}
              saveInputData={(name: string) =>
                setObjectStringField(
                  setDispatcherRegistrationData,
                  "name",
                  name,
                )
              }
            />
            <PhoneNumberInputField
              label="Phone Number"
              errorMessage={dispatcherRegistrationErrors.phoneNumber}
              country={phoneCountry}
              phoneNumber={dispatcherRegistrationData.phoneNumber}
              isMandatory={true}
              onCountryChange={(country) =>
                setObjectStringField(
                  setDispatcherRegistrationData,
                  "phoneCountryCode",
                  country.isoCode,
                )
              }
              onPhoneNumberChange={(phoneNumber: string) =>
                setObjectStringField(
                  setDispatcherRegistrationData,
                  "phoneNumber",
                  phoneNumber,
                )
              }
            />
          </div>
        </section>
        <div className="flex gap-x-3 pt-2">
          <CancelButton
            actionText="Cancel"
            action={() => navigate(backRoute)}
          />
          <SubmitButton
            actionText={isEditMode ? "Save" : "Register"}
            action={registerDispatcher}
          />
        </div>
      </div>
      <aside className="w-[18rem] shrink-0 flex justify-center px-6 py-8 border-l border-sidebar-divider">
        <DispatcherProfileRenderer dispatcher={dispatcherRegistrationData} />
      </aside>
    </div>
  );
};
