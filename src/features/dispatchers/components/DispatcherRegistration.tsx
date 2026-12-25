import { ToastType } from "#/shared/ui/Toast/types";
import { type FC, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextualInputField } from "#/shared/ui/InputField/components/public/TextualInputField";
import type {
  DispatcherRegistrationData,
  DispatcherRegistrationErrorData,
  UploadDispatcherAvatarResponse,
} from "#/features/dispatchers/api/dispatcher.api.types";
import { getDispatcherRegistrationErrors } from "#/features/dispatchers/validators/dispatcherRegistration.validator";
import {
  deleteDispatcherAvatar,
  getDispatcherById,
  uploadDispatcherAvatar,
  upsertDispatcher,
} from "#/features/dispatchers/api/dispatchers.api";
import { createDispatcherRegistrationDataFromGetDispatcherByIdResponse } from "#/features/dispatchers/mappers/dispatcherRegistration.mapper";
import { DispatcherProfileRenderer } from "#/features/dispatchers/components/DispatcherProfileRenderer";
import { ToastContext } from "#/shared/ui/Toast/context/ToastContext";
import { SubmitButton } from "#/shared/ui/Buttons/SubmitButton";
import { CancelButton } from "#/shared/ui/Buttons/CancelButton";
import { setObjectStringField } from "#/shared/utils/registrationUtils";
import { type ApiResponse, ErrorType } from "#/shared/types/api.types";
import type { AvatarChange } from "#/shared/ui/Avatar/Avatar.types";
import { getDispatcherEditorRoute } from "#/shared/routes/routes";
import { PhoneNumberInputField } from "#/shared/ui/InputField/components/public/PhoneNumberInputField/PhoneNumberInputField";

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
    useState<DispatcherRegistrationData>({});
  const [dispatcherRegistrationErrors, setDispatcherRegistrationErrors] =
    useState<DispatcherRegistrationErrorData>({});
  const [avatarChange, setAvatarChange] = useState<AvatarChange>();
  const [isSaving, setIsSaving] = useState(false);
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

  /**
   * Returns whether the avatar is up to date. A failed change is kept, so saving again retries it.
   */
  const saveAvatar = async (savedDispatcherId: string): Promise<boolean> => {
    if (avatarChange === undefined) {
      return true;
    }

    const response: Awaited<
      ApiResponse<Partial<UploadDispatcherAvatarResponse>>
    > = avatarChange
      ? await uploadDispatcherAvatar(savedDispatcherId, avatarChange)
      : await deleteDispatcherAvatar(savedDispatcherId);
    if (!response.ok) {
      showToast(
        `The dispatcher was saved, but the photo was not: ${response.error.message}`,
      );
      return false;
    }

    const avatarUrl = response.data.avatarUrl;
    setDispatcherRegistrationData((prev) => ({ ...prev, avatarUrl }));
    setAvatarChange(undefined);
    return true;
  };

  const registerDispatcher = async () => {
    const registrationErrors = getDispatcherRegistrationErrors(
      dispatcherRegistrationData,
    );
    setDispatcherRegistrationErrors(registrationErrors);
    if (Object.keys(registrationErrors).length > 0) {
      return;
    }

    setIsSaving(true);
    await saveDispatcher();
    setIsSaving(false);
  };

  const saveDispatcher = async () => {
    const response = await upsertDispatcher(
      dispatcherRegistrationData,
      companyUuid,
    );
    if (response.ok) {
      const savedDispatcherId = response.data.id;
      const isAvatarSaved = await saveAvatar(savedDispatcherId);
      if (!isEditMode) {
        // From here on the dispatcher exists, so saving again has to update it instead of registering it twice.
        navigate(
          `/${companyUuid}${getDispatcherEditorRoute(savedDispatcherId)}`,
          { replace: true },
        );
      }
      if (!isAvatarSaved) {
        return;
      }

      const message = isEditMode
        ? "The dispatcher was successfully updated"
        : "The dispatcher was successfully registered";
      showToast(message, ToastType.Success);
      return;
    }

    const error = response.error;
    if (error.type === ErrorType.Validation && error.errors) {
      setDispatcherRegistrationErrors(error.errors);
    } else {
      showToast(error.message);
    }
  };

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
            <div className="col-start-1">
              <PhoneNumberInputField
                label="Phone Number"
                errorMessage={dispatcherRegistrationErrors.phoneNumber}
                phoneNumber={dispatcherRegistrationData.phoneNumber}
                isMandatory={true}
                onPhoneNumberChange={(phoneNumber: string) =>
                  setObjectStringField(
                    setDispatcherRegistrationData,
                    "phoneNumber",
                    phoneNumber,
                  )
                }
              />
            </div>
            <TextualInputField
              label="E-mail"
              errorMessage={dispatcherRegistrationErrors.email}
              placeholder="john.doe@gmail.com"
              inputFieldValue={dispatcherRegistrationData.email}
              saveInputData={(email: string) =>
                setObjectStringField(
                  setDispatcherRegistrationData,
                  "email",
                  email,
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
            actionText="Save"
            action={registerDispatcher}
            isInteractable={!isSaving}
          />
        </div>
      </div>
      <aside className="w-[18rem] shrink-0 flex justify-center px-6 py-8 border-l border-sidebar-divider">
        <DispatcherProfileRenderer
          dispatcher={dispatcherRegistrationData}
          avatarChange={avatarChange}
          onAvatarChange={setAvatarChange}
        />
      </aside>
    </div>
  );
};
