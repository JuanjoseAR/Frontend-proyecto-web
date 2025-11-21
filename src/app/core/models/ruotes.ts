
export interface Stop {
  id: number;
  name: string;
  orderIndex: number;
  lat: number;
  lng: number;
}

export interface Route {
  id: number;
  code: string;
  name: string;
  origin: string;
  destination: string;
  distanceKm: number;
  durationMin: number;
  stops: Stop[];
}

export interface RouteInfo {
  id: number;
  code: string;
  name: string;
  origin: string;
  destination: string;
}

export interface StopInfo {
  id: number;
  name: string;
}