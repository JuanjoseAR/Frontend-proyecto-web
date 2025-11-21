import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip, TripSearchRequest } from '../models/trip';
import { SeatAvailability } from '../models/seat_hodl';

@Injectable({
  providedIn: 'root'
})
export class TripService {
  private readonly API_URL = 'http://localhost:8080/api/trips';

  constructor(private http: HttpClient) {}

  /**
   * Buscar viajes disponibles
   */
  searchTrips(searchParams: TripSearchRequest): Observable<Trip[]> {
    let params = new HttpParams();
    
    if (searchParams.routeId) {
      params = params.set('routeId', searchParams.routeId.toString());
    }
    if (searchParams.date) {
      params = params.set('date', searchParams.date);
    }
    if (searchParams.status) {
      params = params.set('status', searchParams.status);
    }

    return this.http.get<Trip[]>(this.API_URL, { params });
  }

  /**
   * Obtener un viaje por ID
   */
  getTripById(id: number): Observable<Trip> {
    return this.http.get<Trip>(`${this.API_URL}/${id}`);
  }

  /**
   * Obtener disponibilidad de asientos de un viaje
   */
  getSeatAvailability(tripId: number): Observable<SeatAvailability[]> {
    return this.http.get<SeatAvailability[]>(`http://localhost:8080/api/seat-holds/trips/${tripId}/seats/availability`);
  }

  /**
   * Crear un nuevo viaje (ADMIN/DISPATCHER)
   */
  createTrip(trip: any): Observable<Trip> {
    return this.http.post<Trip>(this.API_URL, trip);
  }

  /**
   * Actualizar un viaje (ADMIN/DISPATCHER)
   */
  updateTrip(id: number, trip: any): Observable<Trip> {
    return this.http.put<Trip>(`${this.API_URL}/${id}`, trip);
  }

  /**
   * Eliminar un viaje (ADMIN)
   */
  deleteTrip(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }

  /**
   * Abrir abordaje (DISPATCHER)
   */
  openBoarding(tripId: number): Observable<Trip> {
    return this.http.post<Trip>(`${this.API_URL}/${tripId}/boarding/open`, {});
  }

  /**
   * Cerrar abordaje (DISPATCHER)
   */
  closeBoarding(tripId: number): Observable<Trip> {
    return this.http.post<Trip>(`${this.API_URL}/${tripId}/boarding/close`, {});
  }

  /**
   * Marcar salida del viaje (DRIVER/DISPATCHER)
   */
  departTrip(tripId: number): Observable<Trip> {
    return this.http.post<Trip>(`${this.API_URL}/${tripId}/depart`, {});
  }
}