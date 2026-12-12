export type CreateDriverRequest = {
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

export type GetDriverByCriteriaResponse = {
  id: string;
  fullName: string;
  dispatcherName?: string;
  truckNumber?: string;
  trailerNumber?: string;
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
