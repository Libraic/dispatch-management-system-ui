import { useState } from "react";
import {
  type TrailerRegistrationData,
  type TrailerRegistrationError,
} from "#/features/trailers/types/trailer-registration-types";
import { getBlankTrailerRegistrationErrors } from "#/features/trailers/utils/trailer-utils";
import { TrailerRegistrationFormInputData } from "#/features/trailers/components/Registration/TrailerRegistrationFormInputData";
import { TRAILER_CREATION_HEADER } from "#/shared/constants/header-constants";
import { PageHeader } from "#/shared/ui/PageHeader/PageHeader";
import { SubmitButton } from "#/shared/ui/Buttons/SubmitButton";
import { handleApiError } from "#/shared/api/utils/api.utils";
import { validateTrailerRegistrationData } from "#/features/trailers/validators/trailer-validators";
import { saveTrailer } from "#/features/trailers/api/trailers.api";
import { CancelButton } from "#/shared/ui/Buttons/CancelButton";
import { ToastRenderer } from "#/shared/ui/Toast/ToastRenderer";
import { useToast } from "#/shared/ui/Toast/useToast";
import { useNavigate, useParams } from "react-router-dom";
import { TRAILERS } from "#/shared/routes/routes";

export const TrailerRegistrationPage = () => {
  const [trailerErrorData, setTrailerErrorData] =
    useState<TrailerRegistrationError>(getBlankTrailerRegistrationErrors());
  const [trailerData, setTrailerData] = useState<TrailerRegistrationData>({});
  const toastData = useToast();
  const { companyUuid } = useParams();
  const baseRoute = `/${companyUuid}${TRAILERS}`;
  const navigate = useNavigate();

  return (
    <>
      <PageHeader headerInfo={TRAILER_CREATION_HEADER} />
      <TrailerRegistrationFormInputData
        setTrailerData={setTrailerData}
        trailerErrorData={trailerErrorData}
        trailerData={trailerData}
      />
      <div className="flex flex-row items-center justify-center w-screen my-25 gap-x-10">
        <SubmitButton
          actionText="Submit"
          action={async () => {
            const errorsPriorApiCall =
              validateTrailerRegistrationData(trailerData);
            if (errorsPriorApiCall !== null) {
              setTrailerErrorData(errorsPriorApiCall);
              return;
            }

            const response = await saveTrailer(trailerData, companyUuid!!);
            if (response.ok) {
              setTrailerErrorData(getBlankTrailerRegistrationErrors());
              setTrailerData({});
              navigate(baseRoute);
              return;
            }

            setTrailerErrorData(getBlankTrailerRegistrationErrors());
            handleApiError<TrailerRegistrationError>({
              error: response.error,
              setFieldErrors: (fieldErrors) =>
                setTrailerErrorData({
                  ...getBlankTrailerRegistrationErrors(),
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
