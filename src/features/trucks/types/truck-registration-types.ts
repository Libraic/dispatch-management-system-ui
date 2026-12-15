export type TruckRegistrationData = {
  id?: string;
  truckNumber?: string;
  vinNumber?: string;
  model?: string;
  truckYear?: string;
  truckMake?: string;
  fuelType?: string;
  color?: string;
  weight?: string;
};

export type TruckRegistrationError = {
  truckNumber: string;
  vinNumber: string;
  truckYear: string;
  weight: string;
};
