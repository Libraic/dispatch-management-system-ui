import type {
  DispatcherRegistrationData,
  GetDispatcherByIdResponse,
} from "#/features/dispatchers/api/dispatcher.api.types";

export const createDispatcherRegistrationDataFromGetDispatcherByIdResponse = (
  dispatcher: GetDispatcherByIdResponse,
): DispatcherRegistrationData => ({
  id: dispatcher.id,
  name: dispatcher.name,
  phoneNumber: dispatcher.phoneNumber,
  email: dispatcher.email,
  avatarUrl: dispatcher.avatarUrl,
});
