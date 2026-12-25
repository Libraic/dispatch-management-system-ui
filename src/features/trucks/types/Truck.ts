import type { Renderable } from "#/shared/types/Renderable";
import type { TruckData } from "#/features/trucks/types/truckApiResponseTypes";

export class Truck implements Renderable {
  uuid: string;
  truckNumber: string;
  vinNumber?: string;
  model: string;
  truckMake: string;

  constructor(truckData: TruckData) {
    this.uuid = truckData.uuid;
    this.truckNumber = truckData.truckNumber;
    this.vinNumber = truckData.vinNumber;
    this.model = truckData.model;
    this.truckMake = truckData.truckMake;
  }

  renderOnList(): string {
    return this.truckNumber;
  }
  renderOnForm(): string {
    return this.renderOnList();
  }
  getUuid(): string {
    return this.uuid;
  }
}
