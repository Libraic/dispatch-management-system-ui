import { BLANK_STRING } from "#/shared/constants/globalConstants";
import * as React from "react";
import {
  type TrailerRegistrationData,
  type TrailerRegistrationError,
} from "#/features/trailers/types/trailer.types";
import { TRAILER_TYPES } from "#/features/trailers/constants/trailer.constants";
import type { UpsertTrailerRequest } from "#/features/trailers/api/trailer.api.types";

export const getBlankTrailerRegistrationErrors =
  (): TrailerRegistrationError => {
    return {
      trailerNumber: BLANK_STRING,
      vinNumber: BLANK_STRING,
      trailerYear: BLANK_STRING,
      equipmentSize: BLANK_STRING,
      trailerType: BLANK_STRING,
      palletCapacity: BLANK_STRING,
      maxWeight: BLANK_STRING,
    };
  };

export const setTrailerDataField = (
  setTrailerData: React.Dispatch<React.SetStateAction<TrailerRegistrationData>>,
  field: keyof TrailerRegistrationData,
  value: string | number,
) => {
  setTrailerData((prev) => ({ ...prev, [field]: value }));
};

export const getUpsertTrailerRequest = (
  trailerData: TrailerRegistrationData,
  companyUuid: string,
): UpsertTrailerRequest => {
  return {
    id: trailerData.id,
    companyUuid: companyUuid,
    trailerNumber: trailerData.trailerNumber,
    vinNumber: trailerData.vinNumber,
    trailerYear: trailerData.trailerYear,
    trailerMake: trailerData.trailerMake,
    trailerType: trailerData.trailerType,
    equipmentSize: trailerData.equipmentSize,
    palletCapacity: trailerData.palletCapacity,
    maxWeight: trailerData.maxWeight,
    tireSize: trailerData.tireSize,
  };
};

/** Falls back to the type itself when it isn't one of the TRAILER_TYPES. */
export const getTrailerTypeInitials = (
  trailerType?: string,
): string | undefined =>
  TRAILER_TYPES.find(({ type }) => type === trailerType)?.initials ??
  trailerType;
