export type UpsertTrailerRequest = {
  /** Present when updating an existing trailer; omitted when creating one. */
  id?: string;
  companyUuid?: string;
  trailerNumber?: string;
  vinNumber?: string;
  trailerYear?: string;
  trailerMake?: string;
  trailerType?: string;
  equipmentSize?: string;
  palletCapacity?: string;
  maxWeight?: string;
  tireSize?: string;
};

export type UpsertTrailerResponse = {
  id: string;
};

export type GetTrailerByIdResponse = {
  id: string;
  trailerNumber: string;
  vinNumber: string;
  trailerYear?: number;
  trailerMake?: string;
  trailerType?: string;
  equipmentSize?: number;
  palletCapacity?: number;
  maxWeight?: number;
  tireSize?: string;
  createdAt: string;
};

export type TrailerData = {
  uuid: string;
  trailerNumber: string;
  vinNumber: string;
  trailerYear: number;
  trailerMake: string;
  trailerType: string;
  createdAt: string;
};
