export type UpsertTrailerResponse = {
  id: string;
};

export type GetTrailerByIdResponse = {
  id: string;
  trailerNumber: string;
  vinNumber: string;
  trailerYear?: number;
  trailerMake?: string;
  equipmentType?: string;
  equipmentSize?: number;
  palletCapacity?: number;
  maxWeight?: number;
  tireSize?: string;
  createdAt: string;
};
