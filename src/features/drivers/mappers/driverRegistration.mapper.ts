import type { DriverRegistrationData } from "#/features/drivers/components/Registration/types/driverRegistration.types";
import type {
  CreateDriverRequest,
  GetDriverByIdResponse,
} from "#/features/drivers/api/api.types";
import { cleanPhoneNumber } from "#/shared/utils/inputField.utils";

export const createCreateDriverRequestFromDriverRegistrationData = (
  driverRegistrationData: DriverRegistrationData,
  companyUuid: string,
): CreateDriverRequest => {
  return {
    id: driverRegistrationData.id,
    firstName: driverRegistrationData.firstName,
    lastName: driverRegistrationData.lastName,
    phoneCountryCode: driverRegistrationData.phoneCountryCode,
    phoneNumber: driverRegistrationData.phoneNumber
      ? cleanPhoneNumber(driverRegistrationData.phoneNumber)
      : undefined,
    email: driverRegistrationData.email,
    companyUuid: companyUuid,
    trailerUuid: driverRegistrationData.trailerAssignmentData?.trailerUuid,
    truckUuid: driverRegistrationData.truckAssignmentData?.truckUuid,
    dispatcherUuid: driverRegistrationData.dispatcherAssignmentData?.uuid,
  };
};

export const createDriverRegistrationDataFromGetDriverByIdResponse = (
  driver: GetDriverByIdResponse,
): DriverRegistrationData => ({
  id: driver.id,
  firstName: driver.firstName,
  lastName: driver.lastName,
  email: driver.email,
  phoneCountryCode: driver.countryCode,
  phoneNumber: driver.phoneNumber,
  dispatcherAssignmentData: driver.dispatcher
    ? { uuid: driver.dispatcher.id, name: driver.dispatcher.name }
    : undefined,
  truckAssignmentData: driver.truck
    ? { truckUuid: driver.truck.id, truckNumber: driver.truck.truckNumber }
    : undefined,
  trailerAssignmentData: driver.trailer
    ? {
        trailerUuid: driver.trailer.id,
        trailerNumber: driver.trailer.trailerNumber,
      }
    : undefined,
});
