import type {
  DriverWorkforce,
  LoadData,
  LoadStatus,
} from "#/features/planner/types/plannerTypes";

export enum DisplayMode {
  Full = "full",
  Compact = "compact",
  Minimal = "minimal",
  Hidden = "hidden",
}

export type LoadBlockProps = {
  driverLoadData: DriverWorkforce;
  load: LoadData;
};

export type LoadBlockStyle = {
  textColor: string;
  backgroundColor: string;
  borderColor: string;
};

export type LoadBlockStyleRecord = Record<LoadStatus, LoadBlockStyle>;
