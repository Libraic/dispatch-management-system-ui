import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { PageTitleBar } from "#/shared/ui/PageTitleBar/PageTitleBar";
import { DRIVERS } from "#/shared/routes/routes";
import type { DriverRegistrationData } from "#/features/drivers/components/Registration/types/driverRegistration.types";
import { getDriverById } from "#/features/drivers/api/drivers.api";
import { createDriverRegistrationDataFromGetDriverByIdResponse } from "#/features/drivers/mappers/driverRegistration.mapper";
import { ToastContext } from "#/shared/ui/Toast/context/ToastContext";
import { DriverRegistrationForm } from "#/features/drivers/components/Registration/ui/DriverRegistrationForm";

export const DriverRegistrationPage = () => {
  const { companyUuid, driverId } = useParams();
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
      <PageTitleBar title="Driver Profile" backRoute={driversRoute} />
      <DriverRegistrationForm
        driverRegistrationData={driverRegistrationData}
        setDriverRegistrationData={setDriverRegistrationData}
        companyUuid={companyUuid!!}
      />
    </div>
  );
};
