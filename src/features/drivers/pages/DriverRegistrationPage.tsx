import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { PageTitleBar } from "#/shared/ui/PageTitleBar/PageTitleBar";
import { DRIVERS } from "#/shared/routes/routes";
import type { DriverRegistrationData } from "#/features/drivers/components/Registration/types/driverRegistration.types";
import { getDriverById } from "#/features/drivers/api/drivers.api";
import { createDriverRegistrationDataFromGetDriverByIdResponse } from "#/features/drivers/mappers/driverRegistration.mapper";
import { ToastContext } from "#/shared/ui/Toast/context/ToastContext";
import { RegistrationForm } from "#/features/drivers/components/Registration/ui/RegistrationForm";
import { ActionType } from "#/shared/types/ui.types";

export const DriverRegistrationPage = () => {
  const { companyUuid, driverId } = useParams();
  const actionType =
    driverId !== undefined ? ActionType.Edit : ActionType.Registration;
  const [driverRegistrationData, setDriverRegistrationData] =
    useState<DriverRegistrationData>({});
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

  return (
    <div className="flex flex-col h-full">
      <PageTitleBar
        title={
          actionType === ActionType.Edit ? "Edit Driver" : "Driver Registration"
        }
        backRoute={driversRoute}
      />
      <RegistrationForm
        driverRegistrationData={driverRegistrationData}
        setDriverRegistrationData={setDriverRegistrationData}
        companyUuid={companyUuid!!}
        actionType={actionType}
      />
    </div>
  );
};
