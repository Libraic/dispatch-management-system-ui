import { ToastType } from "#/shared/ui/Toast/types";
import { type FC, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextualInputField } from "#/shared/ui/InputField/components/public/TextualInputField";
import type {
  TruckRegistrationData,
  TruckRegistrationError,
} from "#/features/trucks/types/truckRegistrationTypes";
import {
  getBlankTruckRegistrationErrors,
  setTruckDataField,
} from "#/features/trucks/utils/truckUtils";
import { validateTruckRegistrationData } from "#/features/trucks/validators/truckValidators";
import { getTruckById, upsertTruck } from "#/features/trucks/api/trucks.api";
import { createTruckRegistrationDataFromGetTruckByIdResponse } from "#/features/trucks/mappers/truckRegistration.mapper";
import { TruckProfileRenderer } from "#/features/trucks/components/TruckProfileRenderer";
import { handleApiError } from "#/shared/api/utils/api.utils";
import { ToastContext } from "#/shared/ui/Toast/context/ToastContext";
import { SubmitButton } from "#/shared/ui/Buttons/SubmitButton";
import { CancelButton } from "#/shared/ui/Buttons/CancelButton";

type TruckRegistrationProps = {
  companyUuid: string;
  backRoute: string;
  /** When given, the truck is loaded and the form works in edit mode. */
  truckId?: string;
};

/**
 * The truck registration form, its live preview and the submit / cancel actions.
 */
export const TruckRegistration: FC<TruckRegistrationProps> = ({
  companyUuid,
  backRoute,
  truckId,
}) => {
  const isEditMode = truckId !== undefined;
  const [truckRegistrationData, setTruckRegistrationData] =
    useState<TruckRegistrationData>({});
  const [truckRegistrationErrors, setTruckRegistrationErrors] =
    useState<TruckRegistrationError>(getBlankTruckRegistrationErrors());
  const navigate = useNavigate();
  const { showToast } = useContext(ToastContext);

  useEffect(() => {
    if (!truckId) {
      return;
    }

    let isCancelled = false;
    void getTruckById(truckId).then((response) => {
      if (isCancelled) {
        return;
      }
      if (response.ok) {
        setTruckRegistrationData(
          createTruckRegistrationDataFromGetTruckByIdResponse(response.data),
        );
      } else {
        showToast(response.error.message);
      }
    });

    return () => {
      isCancelled = true;
    };
  }, [truckId, showToast]);

  const registerTruck = async () => {
    const registrationErrors = validateTruckRegistrationData(
      truckRegistrationData,
    );
    if (registrationErrors) {
      setTruckRegistrationErrors(registrationErrors);
      return;
    }
    setTruckRegistrationErrors(getBlankTruckRegistrationErrors());

    const response = await upsertTruck(truckRegistrationData, companyUuid);
    if (response.ok) {
      const message = isEditMode
        ? "The truck was successfully updated"
        : "The truck was successfully registered";
      showToast(message, ToastType.Success);
      return;
    }

    handleApiError<TruckRegistrationError>({
      error: response.error,
      setFieldErrors: (fieldErrors) =>
        setTruckRegistrationErrors({
          ...getBlankTruckRegistrationErrors(),
          ...fieldErrors,
        }),
      showToast,
    });
  };

  return (
    <div className="flex flex-1 min-h-0">
      <div className="flex-1 flex flex-col gap-y-2 px-6 py-6">
        <section className="flex flex-col gap-y-5">
          <h2 className="text-[1rem] font-semibold tracking-wide text-sidebar-item-hover">
            Truck Information
          </h2>
          <div className="grid grid-cols-3 gap-x-10 gap-y-5 w-fit">
            <TextualInputField
              label="Truck Number"
              errorMessage={truckRegistrationErrors.truckNumber}
              placeholder="R12-3456"
              inputFieldValue={truckRegistrationData.truckNumber}
              isMandatory={true}
              saveInputData={(value: string) =>
                setTruckDataField(
                  setTruckRegistrationData,
                  "truckNumber",
                  value,
                )
              }
            />
            <TextualInputField
              label="VIN Number"
              errorMessage={truckRegistrationErrors.vinNumber}
              placeholder="1FTFW1E50JKC12345"
              inputFieldValue={truckRegistrationData.vinNumber}
              isMandatory={true}
              saveInputData={(value: string) =>
                setTruckDataField(setTruckRegistrationData, "vinNumber", value)
              }
            />
            <TextualInputField
              label="Truck Make"
              placeholder="Freightliner"
              inputFieldValue={truckRegistrationData.truckMake}
              isMandatory={false}
              saveInputData={(value: string) =>
                setTruckDataField(setTruckRegistrationData, "truckMake", value)
              }
            />
            <TextualInputField
              label="Model"
              placeholder="Cascadia"
              inputFieldValue={truckRegistrationData.model}
              isMandatory={false}
              saveInputData={(value: string) =>
                setTruckDataField(setTruckRegistrationData, "model", value)
              }
            />
            <TextualInputField
              label="Truck Year"
              errorMessage={truckRegistrationErrors.truckYear}
              placeholder="2025"
              inputFieldValue={truckRegistrationData.truckYear}
              isMandatory={false}
              saveInputData={(value: string) =>
                setTruckDataField(setTruckRegistrationData, "truckYear", value)
              }
            />
          </div>
        </section>
        <section className="flex flex-col gap-y-5">
          <h2 className="text-[1rem] font-semibold tracking-wide text-sidebar-item-hover">
            Specifications
          </h2>
          <div className="grid grid-cols-3 gap-x-10 gap-y-5 w-fit">
            <TextualInputField
              label="Fuel Type"
              placeholder="Diesel"
              inputFieldValue={truckRegistrationData.fuelType}
              isMandatory={false}
              saveInputData={(value: string) =>
                setTruckDataField(setTruckRegistrationData, "fuelType", value)
              }
            />
            <TextualInputField
              label="Color"
              placeholder="White"
              inputFieldValue={truckRegistrationData.color}
              isMandatory={false}
              saveInputData={(value: string) =>
                setTruckDataField(setTruckRegistrationData, "color", value)
              }
            />
            <TextualInputField
              label="Weight (lbs)"
              errorMessage={truckRegistrationErrors.weight}
              placeholder="10000"
              inputFieldValue={truckRegistrationData.weight}
              isMandatory={false}
              saveInputData={(value: string) =>
                setTruckDataField(setTruckRegistrationData, "weight", value)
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
            action={registerTruck}
          />
        </div>
      </div>
      <aside className="w-[18rem] shrink-0 flex justify-center px-6 py-8 border-l border-sidebar-divider">
        <TruckProfileRenderer truck={truckRegistrationData} />
      </aside>
    </div>
  );
};
