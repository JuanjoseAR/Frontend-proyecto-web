import { BusStatus, SeatType } from "./emuns";

export interface Seat {
  id: number;
  number: number;
  type: SeatType;
}

export interface Bus {
  id: number;
  plate: string;
  capacity: number;
  amenities: string;
  status: BusStatus;
  seats: Seat[];
}

export interface BusInfo {
  id: number;
  plate: string;
  capacity: number;
}