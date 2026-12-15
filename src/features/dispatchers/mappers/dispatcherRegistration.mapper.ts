import type {
  DispatcherRegistrationData,
  GetDispatcherByIdResponse,
} from "#/features/dispatchers/api/dispatcher.api.types";

export const createDispatcherRegistrationDataFromGetDispatcherByIdResponse = (
  dispatcher: GetDispatcherByIdResponse,
): DispatcherRegistrationData => ({
  name: dispatcher.name,
  phoneNumber: dispatcher.phoneNumber,
  phoneCountryCode: dispatcher.phoneCountryCode,
});
