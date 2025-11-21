import { ParcelStatus } from "./emuns";
import { StopInfo } from "./ruotes";

export interface ParcelCreateRequest {
  senderName: string;
  senderPhone: string;
  receiverName: string;
  receiverPhone: string;
  fromStopId: number;
  toStopId: number;
  tripId: number;
  price: number;
}

export interface Parcel {
  id: number;
  code: string;
  senderName: string;
  senderPhone: string;
  receiverName: string;
  receiverPhone: string;
  fromStop: StopInfo;
  toStop: StopInfo;
  tripId: number;
  price: number;
  status: ParcelStatus;
  proofPhotoUrl?: string;
  deliveryOtp?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ParcelTrackingResponse {
  code: string;
  status: ParcelStatus;
  senderName: string;
  receiverName: string;
  fromStopName: string;
  toStopName: string;
}