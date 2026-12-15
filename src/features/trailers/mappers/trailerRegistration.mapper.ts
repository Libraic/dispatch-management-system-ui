import type { GetTrailerByIdResponse } from "#/features/trailers/api/trailer.api.types";
import type { TrailerRegistrationData } from "#/features/trailers/types/trailer-registration-types";

const toOptionalString = (value?: number) =>
  value === undefined || value === null ? undefined : String(value);

export const createTrailerRegistrationDataFromGetTrailerByIdResponse = (
  trailer: GetTrailerByIdResponse,
): TrailerRegistrationData => ({
  id: trailer.id,
  trailerNumber: trailer.trailerNumber,
  vinNumber: trailer.vinNumber,
  trailerYear: toOptionalString(trailer.trailerYear),
  trailerMake: trailer.trailerMake,
  equipmentType: trailer.equipmentType,
  equipmentSize: toOptionalString(trailer.equipmentSize),
  palletCapacity: toOptionalString(trailer.palletCapacity),
  maxWeight: toOptionalString(trailer.maxWeight),
  tireSize: trailer.tireSize,
});
