
export enum Role {
  PASSENGER = 'PASSENGER',
  CLERK = 'CLERK',
  DRIVER = 'DRIVER',
  DISPATCHER = 'DISPATCHER',
  ADMIN = 'ADMIN'
}

export enum TripStatus {
  SCHEDULED = 'SCHEDULED',
  BOARDING = 'BOARDING',
  DEPARTED = 'DEPARTED',
  ARRIVED = 'ARRIVED',
  CANCELLED = 'CANCELLED'
}

export enum TicketStatus {
  SOLD = 'SOLD',
  CANCELLED = 'CANCELLED',
  NO_SHOW = 'NO_SHOW'
}

export enum PaymentMethod {
  CASH = 'CASH',
  TRANSFER = 'TRANSFER',
  QR = 'QR',
  CARD = 'CARD'
}

export enum ParcelStatus {
  CREATED = 'CREATED',
  IN_TRANSIT = 'IN_TRANSIT',
  DELIVERED = 'DELIVERED',
  FAILED = 'FAILED'
}

export enum SeatHoldStatus {
  HOLD = 'HOLD',
  EXPIRED = 'EXPIRED'
}

export enum BusStatus {
  ACTIVE = 'ACTIVE',
  MAINTENANCE = 'MAINTENANCE',
  INACTIVE = 'INACTIVE'
}

export enum SeatType {
  STANDARD = 'STANDARD',
  PREFERENTIAL = 'PREFERENTIAL'
}
