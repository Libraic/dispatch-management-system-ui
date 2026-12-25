export type TruckRegistrationData = {
  id?: string;
  truckNumber?: string;
  vinNumber?: string;
  model?: string;
  truckYear?: string;
  truckMake?: string;
  color?: string;
};

export type TruckRegistrationError = {
  truckNumber: string;
  vinNumber: string;
  truckYear: string;
  truckMake: string;
};
