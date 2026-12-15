import { ToastType } from "#/shared/ui/Toast/types";
import { type FC, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextualInputField } from "#/shared/ui/InputField/components/public/TextualInputField";
import type {
  TrailerRegistrationData,
  TrailerRegistrationError,
} from "#/features/trailers/types/trailerRegistrationTypes";
import {
  getBlankTrailerRegistrationErrors,
  setTrailerDataField,
} from "#/features/trailers/utils/trailerUtils";
import { validateTrailerRegistrationData } from "#/features/trailers/validators/trailerValidators";
import {
  getTrailerById,
  upsertTrailer,
} from "#/features/trailers/api/trailers.api";
import { createTrailerRegistrationDataFromGetTrailerByIdResponse } from "#/features/trailers/mappers/trailerRegistration.mapper";
import { TrailerProfileRenderer } from "#/features/trailers/components/TrailerProfileRenderer";
import { handleApiError } from "#/shared/api/utils/api.utils";
import { ToastContext } from "#/shared/ui/Toast/context/ToastContext";
import { SubmitButton } from "#/shared/ui/Buttons/SubmitButton";
import { CancelButton } from "#/shared/ui/Buttons/CancelButton";

type TrailerRegistrationProps = {
  companyUuid: string;
  backRoute: string;
  /** When given, the trailer is loaded and the form works in edit mode. */
  trailerId?: string;
};

/**
 * The trailer registration form, its live preview and the submit / cancel actions.
 */
export const TrailerRegistration: FC<TrailerRegistrationProps> = ({
  companyUuid,
  backRoute,
  trailerId,
}) => {
  const isEditMode = trailerId !== undefined;
  const [trailerRegistrationData, setTrailerRegistrationData] =
    useState<TrailerRegistrationData>({});
  const [trailerRegistrationErrors, setTrailerRegistrationErrors] =
    useState<TrailerRegistrationError>(getBlankTrailerRegistrationErrors());
  const navigate = useNavigate();
  const { showToast } = useContext(ToastContext);

  useEffect(() => {
    if (!trailerId) {
      return;
    }

    let isCancelled = false;
    void getTrailerById(trailerId).then((response) => {
      if (isCancelled) {
        return;
      }
      if (response.ok) {
        setTrailerRegistrationData(
          createTrailerRegistrationDataFromGetTrailerByIdResponse(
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
  }, [trailerId, showToast]);

  const registerTrailer = async () => {
    const registrationErrors = validateTrailerRegistrationData(
      trailerRegistrationData,
    );
    if (registrationErrors) {
      setTrailerRegistrationErrors(registrationErrors);
      return;
    }
    setTrailerRegistrationErrors(getBlankTrailerRegistrationErrors());

    const response = await upsertTrailer(trailerRegistrationData, companyUuid);
    if (response.ok) {
      const message = isEditMode
        ? "The trailer was successfully updated"
        : "The trailer was successfully registered";
      showToast(message, ToastType.Success);
      return;
    }

    handleApiError<TrailerRegistrationError>({
      error: response.error,
      setFieldErrors: (fieldErrors) =>
        setTrailerRegistrationErrors({
          ...getBlankTrailerRegistrationErrors(),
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
            Trailer Information
          </h2>
          <div className="grid grid-cols-3 gap-x-10 gap-y-5 w-fit">
            <TextualInputField
              label="Trailer Number"
              errorMessage={trailerRegistrationErrors.trailerNumber}
              placeholder="R12-3456"
              inputFieldValue={trailerRegistrationData.trailerNumber}
              isMandatory={true}
              saveInputData={(value: string) =>
                setTrailerDataField(
                  setTrailerRegistrationData,
                  "trailerNumber",
                  value,
                )
              }
            />
            <TextualInputField
              label="VIN Number"
              errorMessage={trailerRegistrationErrors.vinNumber}
              placeholder="1FTFW1E50JKC12345"
              inputFieldValue={trailerRegistrationData.vinNumber}
              isMandatory={true}
              saveInputData={(value: string) =>
                setTrailerDataField(
                  setTrailerRegistrationData,
                  "vinNumber",
                  value,
                )
              }
            />
            <TextualInputField
              label="Trailer Make"
              placeholder="Great Dane"
              inputFieldValue={trailerRegistrationData.trailerMake}
              isMandatory={false}
              saveInputData={(value: string) =>
                setTrailerDataField(
                  setTrailerRegistrationData,
                  "trailerMake",
                  value,
                )
              }
            />
            <TextualInputField
              label="Trailer Year"
              errorMessage={trailerRegistrationErrors.trailerYear}
              placeholder="2020"
              inputFieldValue={trailerRegistrationData.trailerYear}
              isMandatory={false}
              saveInputData={(value: string) =>
                setTrailerDataField(
                  setTrailerRegistrationData,
                  "trailerYear",
                  value,
                )
              }
            />
          </div>
        </section>
        <section className="flex flex-col gap-y-5">
          <h2 className="text-[1rem] font-semibold tracking-wide text-sidebar-item-hover">
            Equipment
          </h2>
          <div className="grid grid-cols-3 gap-x-10 gap-y-5 w-fit">
            <TextualInputField
              label="Equipment Type"
              errorMessage={trailerRegistrationErrors.equipmentType}
              placeholder="Flatbed"
              inputFieldValue={trailerRegistrationData.equipmentType}
              isMandatory={true}
              saveInputData={(value: string) =>
                setTrailerDataField(
                  setTrailerRegistrationData,
                  "equipmentType",
                  value,
                )
              }
            />
            <TextualInputField
              label="Equipment Size (ft)"
              errorMessage={trailerRegistrationErrors.equipmentSize}
              placeholder="48"
              inputFieldValue={trailerRegistrationData.equipmentSize}
              isMandatory={true}
              saveInputData={(value: string) =>
                setTrailerDataField(
                  setTrailerRegistrationData,
                  "equipmentSize",
                  value,
                )
              }
            />
            <TextualInputField
              label="Max Weight (lbs)"
              errorMessage={trailerRegistrationErrors.maxWeight}
              placeholder="10000"
              inputFieldValue={trailerRegistrationData.maxWeight}
              isMandatory={true}
              saveInputData={(value: string) =>
                setTrailerDataField(
                  setTrailerRegistrationData,
                  "maxWeight",
                  value,
                )
              }
            />
            <TextualInputField
              label="Pallet Capacity"
              errorMessage={trailerRegistrationErrors.palletCapacity}
              placeholder="24"
              inputFieldValue={trailerRegistrationData.palletCapacity}
              isMandatory={false}
              saveInputData={(value: string) =>
                setTrailerDataField(
                  setTrailerRegistrationData,
                  "palletCapacity",
                  value,
                )
              }
            />
            <TextualInputField
              label="Tire Size"
              placeholder="295/75R22.5"
              inputFieldValue={trailerRegistrationData.tireSize}
              isMandatory={false}
              saveInputData={(value: string) =>
                setTrailerDataField(
                  setTrailerRegistrationData,
                  "tireSize",
                  value,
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
            action={registerTrailer}
          />
        </div>
      </div>
      <aside className="w-[18rem] shrink-0 flex justify-center px-6 py-8 border-l border-sidebar-divider">
        <TrailerProfileRenderer trailer={trailerRegistrationData} />
      </aside>
    </div>
  );
};
