export interface TruckAssignmentData {
  truckUuid: string;
  truckNumber: string;
}

export interface TrailerAssignmentData {
  trailerUuid: string;
  trailerNumber: string;
}

export interface DispatcherAssignmentData {
  uuid: string;
  name: string;
}

export interface DriverRegistrationData {
  id?: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  email?: string;
  avatarUrl?: string;
  truckAssignmentData?: TruckAssignmentData;
  trailerAssignmentData?: TrailerAssignmentData;
  dispatcherAssignmentData?: DispatcherAssignmentData;
}

export interface DriverRegistrationError {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  email?: string;
  truckNumber?: string;
  trailerNumber?: string;
  dispatcher?: string;
}
