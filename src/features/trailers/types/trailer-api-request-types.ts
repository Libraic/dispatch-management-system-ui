export type UpsertTrailerRequest = {
  /** Present when updating an existing trailer; omitted when creating one. */
  id?: string;
  companyUuid?: string;
  trailerNumber?: string;
  vinNumber?: string;
  trailerYear?: string;
  trailerMake?: string;
  equipmentType?: string;
  equipmentSize?: string;
  palletCapacity?: string;
  maxWeight?: string;
  tireSize?: string;
};
