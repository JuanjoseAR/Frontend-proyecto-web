import { PaymentMethod, TicketStatus } from "./emuns";
import { StopInfo } from "./ruotes";

export interface PassengerInfo {
  id: number;
  name: string;
  email: string;
  phone: string;
}

export interface TicketCreateRequest {
  tripId: number;
  passengerId: number;
  seatNumber: number;
  fromStopId: number;
  toStopId: number;
  price: number;
  paymentMethod: PaymentMethod;
  holdId?: number;
}

export interface Ticket {
  id: number;
  tripId: number;
  passenger: PassengerInfo;
  seatNumber: number;
  fromStop: StopInfo;
  toStop: StopInfo;
  price: number;
  paymentMethod: PaymentMethod;
  status: TicketStatus;
  qrCode: string;
  createdAt: string;
  updatedAt: string;
}