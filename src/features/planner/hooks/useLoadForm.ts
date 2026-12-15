import { LoadCreationType } from "#/features/planner/types/plannerTypes";
import React, { useContext, useEffect, useImperativeHandle } from "react";
import type { SchedulableFormProps } from "#/features/planner/types/plannerTypes";
import { SubmitSuccess } from "#/features/planner/types/plannerTypes";
import {
  getStartingPointLocation,
  ingestDocument,
  upsertLoad,
} from "#/features/planner/api/loads.api";
import { getErrorsIfPresent } from "#/features/planner/utils/loadsErrors.utils";
import { DispatchingContext } from "#/features/planner/context/DispatchingContext";
import { useLoadData } from "#/features/planner/hooks/useLoadData";
import { ToastContext } from "#/shared/ui/Toast/context/ToastContext";
import type { LocationDetails } from "#/features/planner/types/location.types";
import {
  fromGetLoadResponseToLoadData,
  getBlankLoadData,
} from "#/features/planner/utils/loads.utils";
import { MISSING_DOCUMENT_ERROR } from "#/features/planner/constants/validationMessages.constants";

export function useLoadForm(
  loadFormProps: SchedulableFormProps,
  ref: React.Ref<any>,
) {
  const { day, workforce, id } = loadFormProps;
  const { showToast } = useContext(ToastContext);
  const {
    loadData,
    loadDataErrors,
    setLoadData,
    file,
    setFile,
    loadCreationType,
    setLoadCreationType,
    setLoadDataErrors,
  } = useLoadData(workforce, day, id);

  const context = useContext(DispatchingContext)!;

  const handleIngestion = async (): Promise<SubmitSuccess> => {
    if (!file) {
      setLoadDataErrors({
        ingestionError: MISSING_DOCUMENT_ERROR,
      });
      return SubmitSuccess.StayOpen;
    }

    const response = await ingestDocument(file);

    if (!response.ok) {
      throw new Error(response.error.message);
    }

    const ingestedLoadData = fromGetLoadResponseToLoadData(
      response.data,
      undefined,
      LoadCreationType.Ingestion,
    );

    setLoadData(ingestedLoadData);
    setLoadCreationType(LoadCreationType.Manual);

    return SubmitSuccess.StayOpen;
  };

  const handleManualSubmit = async (): Promise<SubmitSuccess> => {
    const loadErrors = getErrorsIfPresent(loadData);

    if (Object.keys(loadErrors).length !== 0) {
      setLoadDataErrors(loadErrors);
      return SubmitSuccess.StayOpen;
    }

    const response = await upsertLoad(loadData, workforce.relationId);

    if (!response.ok) {
      throw new Error(response.error.message);
    }

    const upsertedLoadData = fromGetLoadResponseToLoadData(response.data);

    context.upsertLoadFn(workforce, upsertedLoadData);

    return SubmitSuccess.CloseModal;
  };

  const submit = async (): Promise<SubmitSuccess> => {
    if (loadCreationType === LoadCreationType.Ingestion) {
      return handleIngestion();
    }

    return handleManualSubmit();
  };

  useImperativeHandle(ref, () => ({
    submit,
  }));

  useEffect(() => {
    const fetchData = async () => {
      if (!day) return;

      const response = await getStartingPointLocation(
        workforce.relationId,
        day,
      );

      if (!response.ok) {
        showToast(response.error.message);
        return;
      }

      const locationDetails: LocationDetails = {
        location: response.data.location,
        timezone: response.data.timezone,
        address: response.data.address,
      };
      setLoadData(getBlankLoadData(day, locationDetails));
    };

    fetchData().then(() => {});
  }, [day, setLoadData, showToast, workforce.relationId]);

  return {
    loadData,
    loadDataErrors,
    setLoadData,
    file,
    setFile,
    loadCreationType,
    setLoadCreationType,
  };
}
