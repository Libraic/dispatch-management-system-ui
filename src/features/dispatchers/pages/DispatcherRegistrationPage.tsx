import { useParams } from "react-router-dom";
import { PageTitleBar } from "#/shared/ui/PageTitleBar/PageTitleBar";
import { DISPATCHERS } from "#/shared/routes/routes";
import { DispatcherRegistration } from "#/features/dispatchers/components/DispatcherRegistration";

export const DispatcherRegistrationPage = () => {
  const { companyUuid, dispatcherId } = useParams();
  const backRoute = `/${companyUuid!}${DISPATCHERS}`;

  return (
    <div className="flex flex-col h-full">
      <PageTitleBar
        title={dispatcherId ? "Edit Dispatcher" : "Dispatcher Registration"}
        backRoute={backRoute}
      />
      <DispatcherRegistration
        companyUuid={companyUuid!}
        backRoute={backRoute}
        dispatcherId={dispatcherId}
      />
    </div>
  );
};
