export type UpsertDispatcherRequest = {
  /** Present when updating an existing dispatcher; omitted when creating one. */
  id?: string;
  name?: string;
  phoneCountryCode?: string;
  phoneNumber?: string;
  companyUuid?: string;
};
