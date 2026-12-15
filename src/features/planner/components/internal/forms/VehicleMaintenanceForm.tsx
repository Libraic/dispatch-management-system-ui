import { forwardRef, useContext, useImperativeHandle, useState } from "react";
import type {
  CalendarBookFormHandler,
  DriverWorkforce,
  SchedulableFormProps,
  VehicleMaintenanceData,
  VehicleMaintenanceErrors,
} from "#/features/planner/types/plannerTypes";
import { SubmitSuccess } from "#/features/planner/types/plannerTypes";
import { LiveSearchInputField } from "#/shared/ui/LiveSearchInputField/public/LiveSearchInputField/LiveSearchInputField";
import type { Renderable } from "#/shared/types/Renderable";
import { Entity } from "#/shared/types/apiQueryTypes";
import { City } from "#/shared/types/City";
import { DateSelectorField } from "#/shared/ui/Selectors/DateSelectorField";
import { BLANK_STRING } from "#/shared/constants/globalConstants";
import { DispatchingContext } from "#/features/planner/context/DispatchingContext";
import { getBlankVehicleMaintenanceData } from "#/features/planner/utils/vehicleMaintenanceUtils";
import { LOCATION_REQUIRED } from "#/features/planner/constants/validationMessages.constants";

const getInitialData = (
  workforce: DriverWorkforce,
  id?: string,
  day?: string,
) => {
  if (!id) {
    return getBlankVehicleMaintenanceData(day);
  }

  return workforce.vehicleMaintenanceRecords.filter(
    (vehicleMaintenanceRecord) => vehicleMaintenanceRecord.id === id,
  )[0];
};

export const VehicleMaintenanceForm = forwardRef<
  CalendarBookFormHandler,
  SchedulableFormProps
>((vehicleMaintenanceProps, ref) => {
  const { workforce, day, id } = vehicleMaintenanceProps;
  const [shopErrors, setShopErrors] = useState<VehicleMaintenanceErrors>({});
  const [shopData, setShopData] = useState<VehicleMaintenanceData>(
    getInitialData(workforce, id, day),
  );
  const context = useContext(DispatchingContext);
  const submit = async (): Promise<SubmitSuccess> => {
    if (shopData.location === BLANK_STRING) {
      setShopErrors({ locationError: LOCATION_REQUIRED });
      return SubmitSuccess.StayOpen;
    }

    const errorMessage = await context!!.upsertVehicleMaintenanceRecordFn(
      shopData,
      workforce.driver.uuid,
      workforce.relationId,
    );

    if (errorMessage) {
      throw new Error(errorMessage);
    }

    return SubmitSuccess.CloseModal;
  };

  useImperativeHandle(ref, () => ({
    submit,
  }));

  return (
    <div className="flex flex-col items-center justify-center pt-5">
      <LiveSearchInputField
        label="Location"
        placeholder="Los Angeles, CA"
        value={shopData.location}
        saveData={(city: Renderable) => {
          setShopData((prevShopData) => ({
            ...prevShopData,
            location: city.renderOnForm(),
          }));
        }}
        entityType={Entity.CITY}
        constructor={City}
        isMandatory={true}
        errorMessage={shopErrors?.locationError}
        tailwindProperties={{ width: "w-[14.2rem]" }}
      />
      <div className="flex flex-row gap-x-5">
        <DateSelectorField
          label="Start Date"
          setDate={(date: string) => {
            setShopData((prevData) => ({
              ...prevData,
              startDate: date,
            }));
          }}
          date={shopData.startDate}
        />
        <DateSelectorField
          label="End Date"
          setDate={(date: string) => {
            setShopData((prevData) => ({
              ...prevData,
              endDate: date,
            }));
          }}
          date={shopData.endDate}
        />
      </div>
    </div>
  );
});
