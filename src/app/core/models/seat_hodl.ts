import { SeatHoldStatus } from "./emuns";

export interface SeatHoldRequest {
  tripId: number;
  seatNumber: number;
  userId: number;
}

export interface SeatHoldResponse {
  id: number;
  tripId: number;
  seatNumber: number;
  userId: number;
  expiresAt: string;
  status: SeatHoldStatus;
  createdAt: string;
  updatedAt: string;
}

export interface SeatAvailability {
  seatNumber: number;
  status: 'AVAILABLE' | 'HOLD' | 'SOLD';
  expiresAt?: string;
}

