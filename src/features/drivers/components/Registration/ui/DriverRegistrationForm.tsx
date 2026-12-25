import { TextualInputField } from "#/shared/ui/InputField/components/public/TextualInputField";
import type {
  DriverRegistrationData,
  DriverRegistrationError,
} from "#/features/drivers/components/Registration/types/driverRegistration.types";
import { setObjectStringField } from "#/shared/utils/registrationUtils";
import { useNavigate } from "react-router-dom";
import {
  type Dispatch,
  type SetStateAction,
  useContext,
  useState,
} from "react";
import { SearchSelectField } from "#/shared/ui/SearchSelectField/SearchSelectField";
import {
  DISPATCHER_SEARCH_SOURCE,
  TRAILER_SEARCH_SOURCE,
  TRUCK_SEARCH_SOURCE,
} from "#/shared/ui/SearchSelectField/searchSources";
import { getDriverRegistrationErrors } from "#/features/drivers/validators/driverRegistration.validator";
import {
  deleteDriverAvatar,
  uploadDriverAvatar,
  upsertDriver,
} from "#/features/drivers/api/drivers.api";
import { SubmitButton } from "#/shared/ui/Buttons/SubmitButton";
import { DriverProfileRenderer } from "#/features/drivers/components/Registration/ui/DriverProfileRenderer";
import { CancelButton } from "#/shared/ui/Buttons/CancelButton";
import { PhoneNumberInputField } from "#/shared/ui/InputField/components/public/PhoneNumberInputField/PhoneNumberInputField";
import { filterByCompany } from "#/shared/utils/apiQueryUtils";
import { ToastContext } from "#/shared/ui/Toast/context/ToastContext";
import { ToastType } from "#/shared/ui/Toast/types";
import type { UploadDriverAvatarResponse } from "#/features/drivers/api/api.types";
import { type ApiResponse, ErrorType } from "#/shared/types/api.types";
import { ActionType } from "#/shared/types/ui.types";
import type { AvatarChange } from "#/shared/ui/Avatar/Avatar.types";
import { DRIVERS, getDriverEditorRoute } from "#/shared/routes/routes";

type RegistrationFormProps = {
  driverRegistrationData: DriverRegistrationData;
  setDriverRegistrationData: Dispatch<SetStateAction<DriverRegistrationData>>;
  companyUuid: string;
};

export function DriverRegistrationForm({
  driverRegistrationData,
  setDriverRegistrationData,
  companyUuid,
}: RegistrationFormProps) {
  const actionType =
    driverRegistrationData.id !== undefined
      ? ActionType.Edit
      : ActionType.Registration;
  const navigate = useNavigate();
  const [driverRegistrationErrors, setDriverRegistrationErrors] =
    useState<DriverRegistrationError>({});
  const [avatarChange, setAvatarChange] = useState<AvatarChange>();
  const [isSaving, setIsSaving] = useState(false);
  const { showToast } = useContext(ToastContext);
  const driversRoute = `/${companyUuid!}${DRIVERS}`;

  /**
   * Returns whether the avatar is up to date. A failed change is kept, so saving again retries it.
   */
  const saveAvatar = async (driverId: string): Promise<boolean> => {
    if (avatarChange === undefined) {
      return true;
    }

    const response: Awaited<ApiResponse<Partial<UploadDriverAvatarResponse>>> =
      avatarChange
        ? await uploadDriverAvatar(driverId, avatarChange)
        : await deleteDriverAvatar(driverId);
    if (!response.ok) {
      showToast(
        `The driver was saved, but the photo was not: ${response.error.message}`,
      );
      return false;
    }

    const avatarUrl = response.data.avatarUrl;
    setDriverRegistrationData((prev) => ({ ...prev, avatarUrl }));
    setAvatarChange(undefined);
    return true;
  };

  const registerDriver = async () => {
    const registrationErrors = getDriverRegistrationErrors(
      driverRegistrationData,
    );
    setDriverRegistrationErrors(registrationErrors);
    if (Object.keys(registrationErrors).length > 0) {
      return;
    }

    setIsSaving(true);
    await saveDriver();
    setIsSaving(false);
  };

  const saveDriver = async () => {
    const response = await upsertDriver(driverRegistrationData, companyUuid!);
    if (response.ok) {
      const driverId = response.data.id;
      const isAvatarSaved = await saveAvatar(driverId);
      if (actionType === ActionType.Registration) {
        // From here on the driver exists, so saving again has to update it instead of registering it twice.
        navigate(`/${companyUuid}${getDriverEditorRoute(driverId)}`, {
          replace: true,
        });
      }
      if (!isAvatarSaved) {
        return;
      }

      const message =
        actionType === ActionType.Edit
          ? "The driver was successfully updated"
          : "The driver was successfully registered";
      showToast(message, ToastType.Success);
      return;
    }

    const error = response.error;
    if (error.type === ErrorType.Validation && error.errors) {
      setDriverRegistrationErrors(error.errors);
    } else {
      showToast(error.message);
    }
  };

  const companySearchFilters = [filterByCompany(companyUuid!)];

  return (
    <div className="flex flex-1 min-h-0">
      <div className="flex-1 flex flex-col gap-y-2 px-6 py-6">
        <section className="flex flex-col gap-y-5">
          <h2 className="text-[1rem] font-semibold tracking-wide text-sidebar-item-hover">
            Driver Information
          </h2>
          <div className="grid grid-cols-2 gap-x-10 gap-y-5 w-fit">
            <TextualInputField
              label="First Name"
              errorMessage={driverRegistrationErrors.firstName}
              placeholder="John"
              inputFieldValue={driverRegistrationData.firstName}
              isMandatory={true}
              saveInputData={(firstName: string) =>
                setObjectStringField(
                  setDriverRegistrationData,
                  "firstName",
                  firstName,
                )
              }
            />
            <TextualInputField
              label="Last Name"
              errorMessage={driverRegistrationErrors.lastName}
              placeholder="Doe"
              inputFieldValue={driverRegistrationData.lastName}
              isMandatory={true}
              saveInputData={(lastName: string) =>
                setObjectStringField(
                  setDriverRegistrationData,
                  "lastName",
                  lastName,
                )
              }
            />
          </div>
        </section>
        <section className="flex flex-col gap-y-5">
          <h2 className="text-[1rem] font-semibold tracking-wide text-sidebar-item-hover">
            Contact Details
          </h2>
          <div className="grid grid-cols-2 gap-x-10 gap-y-5 w-fit">
            <PhoneNumberInputField
              label="Phone Number"
              errorMessage={driverRegistrationErrors.phoneNumber}
              phoneNumber={driverRegistrationData.phoneNumber}
              isMandatory={true}
              onPhoneNumberChange={(phoneNumber: string) =>
                setObjectStringField(
                  setDriverRegistrationData,
                  "phoneNumber",
                  phoneNumber,
                )
              }
            />
            <TextualInputField
              label="E-mail"
              errorMessage={driverRegistrationErrors.email}
              placeholder="john.doe@gmail.com"
              inputFieldValue={driverRegistrationData.email}
              isMandatory={true}
              saveInputData={(email: string) =>
                setObjectStringField(setDriverRegistrationData, "email", email)
              }
            />
          </div>
        </section>
        <section className="flex flex-col gap-y-5">
          <h2 className="text-[1rem] font-semibold tracking-wide text-sidebar-item-hover">
            Assignments
          </h2>
          <div className="grid grid-cols-3 gap-x-10 gap-y-5 w-fit">
            <SearchSelectField
              label="Dispatcher"
              errorMessage={driverRegistrationErrors.dispatcher}
              placeholder="John Doe"
              source={DISPATCHER_SEARCH_SOURCE}
              searchFilters={companySearchFilters}
              isMandatory={true}
              selectedLabel={
                driverRegistrationData.dispatcherAssignmentData?.name
              }
              onSelect={(dispatcher) =>
                setDriverRegistrationData((prev) => ({
                  ...prev,
                  dispatcherAssignmentData: {
                    uuid: dispatcher.id,
                    name: dispatcher.name,
                  },
                }))
              }
              onClear={() =>
                setDriverRegistrationData((prev) => ({
                  ...prev,
                  dispatcherAssignmentData: undefined,
                }))
              }
            />
            <SearchSelectField
              label="Truck"
              errorMessage={driverRegistrationErrors.truckNumber}
              placeholder="RK-2021"
              source={TRUCK_SEARCH_SOURCE}
              searchFilters={companySearchFilters}
              selectedLabel={
                driverRegistrationData.truckAssignmentData?.truckNumber
              }
              onSelect={(truck) =>
                setDriverRegistrationData((prev) => ({
                  ...prev,
                  truckAssignmentData: {
                    truckUuid: truck.uuid,
                    truckNumber: truck.truckNumber,
                  },
                }))
              }
              onClear={() =>
                setDriverRegistrationData((prev) => ({
                  ...prev,
                  truckAssignmentData: undefined,
                }))
              }
            />
            <SearchSelectField
              label="Trailer"
              errorMessage={driverRegistrationErrors.trailerNumber}
              placeholder="TK-2013"
              source={TRAILER_SEARCH_SOURCE}
              searchFilters={companySearchFilters}
              selectedLabel={
                driverRegistrationData.trailerAssignmentData?.trailerNumber
              }
              onSelect={(trailer) =>
                setDriverRegistrationData((prev) => ({
                  ...prev,
                  trailerAssignmentData: {
                    trailerUuid: trailer.uuid,
                    trailerNumber: trailer.trailerNumber,
                  },
                }))
              }
              onClear={() =>
                setDriverRegistrationData((prev) => ({
                  ...prev,
                  trailerAssignmentData: undefined,
                }))
              }
            />
          </div>
        </section>
        <div className="flex gap-x-3 pt-2">
          <CancelButton
            actionText="Cancel"
            action={() => navigate(driversRoute)}
          />
          <SubmitButton
            actionText="Save"
            action={registerDriver}
            isInteractable={!isSaving}
          />
        </div>
      </div>
      <aside className="w-[18rem] shrink-0 flex justify-center px-6 py-8 border-l border-sidebar-divider">
        <DriverProfileRenderer
          driver={driverRegistrationData}
          avatarChange={avatarChange}
          onAvatarChange={setAvatarChange}
        />
      </aside>
    </div>
  );
}
