export type CreateDriverRequest = {
  id?: string;
  firstName?: string;
  lastName?: string;
  phoneCountryCode?: string;
  phoneNumber?: string;
  email?: string;
  companyUuid?: string;
  truckUuid?: string;
  trailerUuid?: string;
  dispatcherUuid?: string;
};

export type UpsertDriverResponse = {
  id: string;
};

export type GetDriverByCriteriaResponse = {
  id: string;
  fullName: string;
  dispatcherName?: string;
  truckNumber?: string;
  trailerNumber?: string;
};

export type GetDispatcherData = {
  id: string;
  name: string;
};

export type GetTruckData = {
  id: string;
  truckNumber: string;
};

export type GetTrailerData = {
  id: string;
  trailerNumber: string;
};

export type GetDriverByIdResponse = {
  id: string;
  firstName: string;
  lastName: string;
  countryCode: string;
  phoneNumber: string;
  email: string;
  dispatcher?: GetDispatcherData;
  trailer?: GetTrailerData;
  truck?: GetTruckData;
};

export type DriverData = {
  uuid: string;
  firstName: string;
  lastName: string;
  fullName: string;
  truckNumber: string;
  trailerNumber: string;
  phoneCountryCode: string;
  phoneNumber: string;
  state: string;
  city: string;
};
