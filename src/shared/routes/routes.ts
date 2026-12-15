export const LANDING = "/";
export const LOGIN = "/login";
export const HOME = "/home";
export const DASHBOARD = "/dashboard";

export const COMPANY_BASE_ROUTE = "/:companyUuid";
export const COMPANY_REGISTRATION = "/company/registration";
export const COMPANIES_LIST = "/companies";

export const PLANNER = "/planner";

export const DRIVER_REGISTRATION = "/driver/registration";
export const DRIVERS = "/drivers";
export const DRIVER_EDITOR = "/driver/:driverId";
export const getDriverEditorRoute = (driverId: string) =>
  `/driver/${encodeURIComponent(driverId)}`;

export const DISPATCHERS = "/dispatchers";
export const DISPATCHER_REGISTRATION = "/dispatcher/registration";
export const DISPATCHER_EDITOR = "/dispatcher/:dispatcherId";
export const getDispatcherEditorRoute = (dispatcherId: string) =>
  `/dispatcher/${encodeURIComponent(dispatcherId)}`;

export const LOADS = "/loads";

export const SETTINGS = "/settings";

export const TRUCKS = "/trucks";
export const TRUCK_REGISTRATION = `${TRUCKS}/registration`;
export const TRUCK_EDITOR = "/truck/:truckId";
export const getTruckEditorRoute = (truckId: string) =>
  `/truck/${encodeURIComponent(truckId)}`;

export const TRAILERS = "/trailers";
export const TRAILER_REGISTRATION = `${TRAILERS}/registration`;
export const TRAILER_EDITOR = "/trailer/:trailerId";
export const getTrailerEditorRoute = (trailerId: string) =>
  `/trailer/${encodeURIComponent(trailerId)}`;
