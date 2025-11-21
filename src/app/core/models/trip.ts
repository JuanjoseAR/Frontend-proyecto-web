import { BusInfo } from "./bus";
import { TripStatus } from "./emuns";
import { RouteInfo } from "./ruotes";

export interface Trip {
  id: number;
  route: RouteInfo;
  bus: BusInfo;
  date: string;
  departureAt: string;
  arrivalEta: string;
  status: TripStatus;
  createdAt: string;
  updatedAt: string;
}

export interface TripSearchRequest {
  routeId?: number;
  date?: string;
  status?: TripStatus;
}