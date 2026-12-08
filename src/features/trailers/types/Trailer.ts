import type { Renderable } from "#/shared/types/Renderable";
import type { TrailerData } from "#/features/trailers/types/trailer-api-response-types";

export class Trailer implements Renderable {
  trailerNumber: string;
  uuid: string;

  constructor(trailerData: TrailerData) {
    this.trailerNumber = trailerData.trailerNumber;
    this.uuid = trailerData.uuid;
  }
  renderOnList(): string {
    return this.trailerNumber;
  }
  renderOnForm(): string {
    return this.renderOnList();
  }
  getUuid(): string {
    return this.uuid;
  }
}
