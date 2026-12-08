import { getBlankTruckRegistrationErrors } from "#/features/trucks/utils/truck-utils";
import { useState } from "react";
import { TRUCK_CREATION_HEADER } from "#/shared/constants/header-constants";
import { PageHeader } from "#/shared/ui/PageHeader/PageHeader";
import { TruckRegistrationFormInputData } from "#/features/trucks/components/Registration/TruckRegistrationFormInputData";
import { SubmitButton } from "#/shared/ui/Buttons/SubmitButton";
import { validateTruckRegistrationData } from "#/features/trucks/validators/truck-validators";
import { saveTruck } from "#/features/trucks/api/trucks.api";
import { handleApiError } from "#/shared/api/utils/api.utils";
import { CancelButton } from "#/shared/ui/Buttons/CancelButton";
import { ToastRenderer } from "#/shared/ui/Toast/ToastRenderer";
import { useToast } from "#/shared/ui/Toast/useToast";
import { useNavigate, useParams } from "react-router-dom";
import type {
  TruckRegistrationData,
  TruckRegistrationError,
} from "#/features/trucks/types/truck-registration-types";
import { TRUCKS } from "#/shared/routes/routes";

export const TruckRegistrationPage = () => {
  const [truckData, setTruckData] = useState<TruckRegistrationData>({});
  const [truckErrorData, setTruckErrorData] = useState<TruckRegistrationError>(
    getBlankTruckRegistrationErrors(),
  );
  const toastData = useToast();
  const { companyUuid } = useParams();
  const baseRoute = `/${companyUuid}${TRUCKS}`;
  const navigate = useNavigate();
  return (
    <>
      <PageHeader headerInfo={TRUCK_CREATION_HEADER} />
      <TruckRegistrationFormInputData
        truckData={truckData}
        setTruckData={setTruckData}
        truckErrorData={truckErrorData}
      />
      <div className="flex items-center justify-center gap-x-10 mt-[6rem]">
        <SubmitButton
          actionText="Submit"
          action={async () => {
            const errorsPriorApiCall = validateTruckRegistrationData(truckData);
            if (errorsPriorApiCall !== null) {
              setTruckErrorData(errorsPriorApiCall);
              return;
            }

            const response = await saveTruck(truckData, companyUuid!!);
            if (response.ok) {
              setTruckErrorData(getBlankTruckRegistrationErrors());
              setTruckData({});
              navigate(baseRoute);
              return;
            }

            setTruckErrorData(getBlankTruckRegistrationErrors());
            handleApiError<TruckRegistrationError>({
              error: response.error,
              setFieldErrors: (fieldErrors) =>
                setTruckErrorData({
                  ...getBlankTruckRegistrationErrors(),
                  ...fieldErrors,
                }),
              showToast: toastData.withErrorMessage,
            });
          }}
        />
        <CancelButton actionText="Quit" action={() => navigate(baseRoute)} />
      </div>
      <ToastRenderer toast={toastData} />
    </>
  );
};
