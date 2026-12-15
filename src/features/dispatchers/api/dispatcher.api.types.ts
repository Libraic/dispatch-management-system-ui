export type DispatcherRegistrationData = {
  id?: string;
  name?: string;
  phoneNumber?: string;
  phoneCountryCode?: string;
};

export type UpsertDispatcherResponse = {
  id: string;
};

export type GetDispatcherByIdResponse = {
  id: string;
  name: string;
  phoneNumber: string;
  phoneCountryCode: string;
};

export type DispatcherRegistrationErrorData = {
  name?: string;
  phoneNumber?: string;
};

export type GetDispatcherByCriteriaResponse = {
  id: string;
  name: string;
  phoneCountryCode?: string;
  phoneNumber?: string;
};
