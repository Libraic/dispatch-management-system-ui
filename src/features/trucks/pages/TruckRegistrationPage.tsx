import { useParams } from "react-router-dom";
import { PageTitleBar } from "#/shared/ui/PageTitleBar/PageTitleBar";
import { TRUCKS } from "#/shared/routes/routes";
import { TruckRegistration } from "#/features/trucks/components/TruckRegistration";

export const TruckRegistrationPage = () => {
  const { companyUuid, truckId } = useParams();
  const backRoute = `/${companyUuid!}${TRUCKS}`;

  return (
    <div className="flex flex-col h-full">
      <PageTitleBar
        title={truckId ? "Edit Truck" : "Truck Registration"}
        backRoute={backRoute}
      />
      <TruckRegistration
        companyUuid={companyUuid!}
        backRoute={backRoute}
        truckId={truckId}
      />
    </div>
  );
};
