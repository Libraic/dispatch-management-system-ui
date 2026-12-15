import { ToastType } from "#/shared/ui/Toast/types";
import { ErrorType } from "#/shared/types/api.types";
import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { PageTitleBar } from "#/shared/ui/PageTitleBar/PageTitleBar";
import { TextualInputField } from "#/shared/ui/InputField/components/public/TextualInputField";
import { DRIVERS } from "#/shared/routes/routes";
import { DriverProfileRenderer } from "#/features/drivers/components/Registration/public/DriverProfileRenderer";
import type {
  DriverRegistrationData,
  DriverRegistrationError,
} from "#/features/drivers/components/Registration/types/driverRegistration.types";
import { getDriverRegistrationErrors } from "#/features/drivers/validators/driverRegistration.validator";
import {
  getDriverById,
  upsertDriver,
} from "#/features/drivers/api/drivers.api";
import { createDriverRegistrationDataFromGetDriverByIdResponse } from "#/features/drivers/mappers/driverRegistration.mapper";
import { ToastContext } from "#/shared/ui/Toast/context/ToastContext";
import { SubmitButton } from "#/shared/ui/Buttons/SubmitButton";
import { CancelButton } from "#/shared/ui/Buttons/CancelButton";
import { setObjectStringField } from "#/shared/utils/registrationUtils";
import { SearchSelectField } from "#/shared/ui/SearchSelectField/SearchSelectField";
import {
  DISPATCHER_SEARCH_SOURCE,
  TRAILER_SEARCH_SOURCE,
  TRUCK_SEARCH_SOURCE,
} from "#/shared/ui/SearchSelectField/searchSources";
import { filterByCompany } from "#/shared/utils/apiQueryUtils";
import { PhoneNumberInputField } from "#/shared/ui/InputField/components/public/PhoneNumberInputField/PhoneNumberInputField";
import {
  DEFAULT_PHONE_COUNTRY,
  PHONE_COUNTRIES,
} from "#/shared/ui/InputField/components/public/PhoneNumberInputField/PhoneNumberInputField.constants";

export const DriverRegistrationPage = () => {
  const { companyUuid, driverId } = useParams();
  const isEditMode = driverId !== undefined;
  const [driverRegistrationData, setDriverRegistrationData] =
    useState<DriverRegistrationData>({
      phoneCountryCode: DEFAULT_PHONE_COUNTRY.isoCode,
    });
  const [driverRegistrationErrors, setDriverRegistrationErrors] =
    useState<DriverRegistrationError>({});
  const navigate = useNavigate();
  const { showToast } = useContext(ToastContext);
  const driversRoute = `/${companyUuid!}${DRIVERS}`;

  useEffect(() => {
    if (!driverId) {
      return;
    }

    let isCancelled = false;
    void getDriverById(driverId).then((response) => {
      if (isCancelled) {
        return;
      }
      if (response.ok) {
        setDriverRegistrationData(
          createDriverRegistrationDataFromGetDriverByIdResponse(response.data),
        );
      } else {
        showToast(response.error.message);
      }
    });

    return () => {
      isCancelled = true;
    };
  }, [driverId, showToast]);

  const registerDriver = async () => {
    const registrationErrors = getDriverRegistrationErrors(
      driverRegistrationData,
    );
    setDriverRegistrationErrors(registrationErrors);
    if (Object.keys(registrationErrors).length > 0) {
      return;
    }

    const response = await upsertDriver(driverRegistrationData, companyUuid!);
    if (response.ok) {
      const message = isEditMode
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
  const phoneCountry =
    PHONE_COUNTRIES.find(
      (country) => country.isoCode === driverRegistrationData.phoneCountryCode,
    ) ?? DEFAULT_PHONE_COUNTRY;

  return (
    <div className="flex flex-col h-full">
      <PageTitleBar
        title={isEditMode ? "Edit Driver" : "Driver Registration"}
        backRoute={driversRoute}
      />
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
              <TextualInputField
                label="E-mail"
                errorMessage={driverRegistrationErrors.email}
                placeholder="john.doe@gmail.com"
                inputFieldValue={driverRegistrationData.email}
                isMandatory={true}
                saveInputData={(email: string) =>
                  setObjectStringField(
                    setDriverRegistrationData,
                    "email",
                    email,
                  )
                }
              />
              <PhoneNumberInputField
                label="Phone Number"
                errorMessage={
                  driverRegistrationErrors.phoneNumber ??
                  driverRegistrationErrors.phoneCountryCode
                }
                country={phoneCountry}
                phoneNumber={driverRegistrationData.phoneNumber}
                isMandatory={true}
                onCountryChange={(country) =>
                  setObjectStringField(
                    setDriverRegistrationData,
                    "phoneCountryCode",
                    country.isoCode,
                  )
                }
                onPhoneNumberChange={(phoneNumber: string) =>
                  setObjectStringField(
                    setDriverRegistrationData,
                    "phoneNumber",
                    phoneNumber,
                  )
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
              actionText={isEditMode ? "Save" : "Register"}
              action={registerDriver}
            />
          </div>
        </div>
        <aside className="w-[18rem] shrink-0 flex justify-center px-6 py-8 border-l border-sidebar-divider">
          <DriverProfileRenderer driver={driverRegistrationData} />
        </aside>
      </div>
    </div>
  );
};
