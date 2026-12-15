export type UpsertTruckRequest = {
  /** Present when updating an existing truck; omitted when creating one. */
  id?: string;
  companyUuid?: string;
  truckNumber?: string;
  vinNumber?: string;
  model?: string;
  truckYear?: string;
  truckMake?: string;
  fuelType?: string;
  color?: string;
  weight?: string;
};
