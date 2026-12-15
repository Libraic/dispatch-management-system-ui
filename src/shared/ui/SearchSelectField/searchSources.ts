import type { GetDispatcherByCriteriaResponse } from "#/features/dispatchers/api/dispatcher.api.types";
import {
  DISPATCHERS_BASE_URL,
  TRAILERS_BASE_URL,
  TRUCKS_BASE_URL,
} from "#/shared/api/constants/apiPaths.constants";
import type { SearchSource } from "#/shared/ui/SearchSelectField/SearchSelectField.types";
import type { TruckData } from "#/features/trucks/types/truck-api-response-types";
import type { TrailerData } from "#/features/trailers/types/trailer-api-response-types";

export const TRUCK_SEARCH_SOURCE: SearchSource<TruckData> = {
  endpoint: TRUCKS_BASE_URL,
  searchField: "truckNumber",
  getOptionKey: (truck) => truck.uuid,
  getOptionLabel: (truck) => truck.truckNumber,
};

export const TRAILER_SEARCH_SOURCE: SearchSource<TrailerData> = {
  endpoint: TRAILERS_BASE_URL,
  searchField: "trailerNumber",
  getOptionKey: (trailer) => trailer.uuid,
  getOptionLabel: (trailer) => trailer.trailerNumber,
};

export const DISPATCHER_SEARCH_SOURCE: SearchSource<GetDispatcherByCriteriaResponse> =
  {
    endpoint: DISPATCHERS_BASE_URL,
    searchField: "name",
    getOptionKey: (dispatcher) => dispatcher.id,
    getOptionLabel: (dispatcher) => dispatcher.name,
  };
