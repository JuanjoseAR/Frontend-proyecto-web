import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SeatHoldRequest, SeatHoldResponse } from '../models/seat_hodl';
import { Ticket, TicketCreateRequest } from '../models/tickets';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  private readonly API_URL = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // ============================================
  // SEAT HOLDS
  // ============================================

  /**
   * Reservar un asiento temporalmente (hold por 10 minutos)
   */
  holdSeat(request: SeatHoldRequest): Observable<SeatHoldResponse> {
    return this.http.post<SeatHoldResponse>(
      `${this.API_URL}/seat-holds/trips/${request.tripId}/seats/${request.seatNumber}/hold?userId=${request.userId}`,
      request
    );
  }

  /**
   * Liberar un hold manualmente
   */
  releaseHold(holdId: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/seat-holds/${holdId}`);
  }

  /**
   * Obtener holds activos de un trip
   */
  getActiveHolds(tripId: number): Observable<SeatHoldResponse[]> {
    return this.http.get<SeatHoldResponse[]>(`${this.API_URL}/seat-holds/trip/${tripId}`);
  }

  // ============================================
  // TICKETS
  // ============================================

  /**
   * Comprar un ticket (convierte hold en ticket vendido)
   */
  createTicket(request: TicketCreateRequest): Observable<Ticket> {
    return this.http.post<Ticket>(`${this.API_URL}/tickets`, request);
  }

  /**
   * Obtener ticket por ID
   */
  getTicketById(id: number): Observable<Ticket> {
    return this.http.get<Ticket>(`${this.API_URL}/tickets/${id}`);
  }

  /**
   * Obtener tickets del usuario actual (PASSENGER)
   */
  getMyTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(`${this.API_URL}/tickets/my-tickets`);
  }

  /**
   * Obtener todos los tickets de un pasajero (CLERK/ADMIN)
   */
  getTicketsByPassenger(passengerId: number): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(`${this.API_URL}/tickets/passengers/${passengerId}`);
  }

  /**
   * Obtener tickets de un viaje (DISPATCHER/DRIVER)
   */
  getTicketsByTrip(tripId: number): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(`${this.API_URL}/tickets/trip/${tripId}`);
  }

  /**
   * Cancelar ticket
   */
  cancelTicket(ticketId: number): Observable<Ticket> {
    return this.http.post<Ticket>(`${this.API_URL}/tickets/${ticketId}/cancel`, {});
  }

  /**
   * Validar QR de ticket (DRIVER)
   */
  validateTicketQR(qrCode: string): Observable<Ticket> {
    return this.http.post<Ticket>(`${this.API_URL}/tickets/validate-qr`, { qrCode });
  }

  /**
   * Marcar ticket como NO_SHOW (DRIVER/DISPATCHER)
   */
  markAsNoShow(ticketId: number): Observable<Ticket> {
    return this.http.post<Ticket>(`${this.API_URL}/tickets/${ticketId}/no-show`, {});
  }
}