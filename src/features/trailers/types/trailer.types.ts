export type TrailerRegistrationData = {
  id?: string;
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

export type TrailerRegistrationError = {
  trailerNumber: string;
  vinNumber: string;
  trailerYear: string;
  equipmentSize: string;
  trailerType: string;
  palletCapacity: string;
  maxWeight: string;
};

export type TrailerType = {
  type: string;
  initials: string;
};
