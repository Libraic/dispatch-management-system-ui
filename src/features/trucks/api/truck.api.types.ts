export type UpsertTruckResponse = {
  id: string;
};

export type GetTruckByIdResponse = {
  id: string;
  truckNumber: string;
  vinNumber: string;
  model?: string;
  truckYear?: number;
  truckMake?: string;
  fuelType?: string;
  color?: string;
  weight?: number;
  createdAt: string;
};
