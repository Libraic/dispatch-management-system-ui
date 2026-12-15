import type { GetTruckByIdResponse } from "#/features/trucks/api/truck.api.types";
import type { TruckRegistrationData } from "#/features/trucks/types/truck-registration-types";

const toOptionalString = (value?: number) =>
  value === undefined || value === null ? undefined : String(value);

export const createTruckRegistrationDataFromGetTruckByIdResponse = (
  truck: GetTruckByIdResponse,
): TruckRegistrationData => ({
  id: truck.id,
  truckNumber: truck.truckNumber,
  vinNumber: truck.vinNumber,
  model: truck.model,
  truckYear: toOptionalString(truck.truckYear),
  truckMake: truck.truckMake,
  fuelType: truck.fuelType,
  color: truck.color,
  weight: toOptionalString(truck.weight),
});
