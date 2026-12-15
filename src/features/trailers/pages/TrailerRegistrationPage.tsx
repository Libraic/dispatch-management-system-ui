import { useParams } from "react-router-dom";
import { PageTitleBar } from "#/shared/ui/PageTitleBar/PageTitleBar";
import { TRAILERS } from "#/shared/routes/routes";
import { TrailerRegistration } from "#/features/trailers/components/TrailerRegistration";

export const TrailerRegistrationPage = () => {
  const { companyUuid, trailerId } = useParams();
  const backRoute = `/${companyUuid!}${TRAILERS}`;

  return (
    <div className="flex flex-col h-full">
      <PageTitleBar
        title={trailerId ? "Edit Trailer" : "Trailer Registration"}
        backRoute={backRoute}
      />
      <TrailerRegistration
        companyUuid={companyUuid!}
        backRoute={backRoute}
        trailerId={trailerId}
      />
    </div>
  );
};
