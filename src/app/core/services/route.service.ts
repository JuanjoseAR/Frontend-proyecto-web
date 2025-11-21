import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Route, Stop } from '../models/ruotes';

@Injectable({
  providedIn: 'root'
})
export class RouteService {
  private readonly API_URL = 'http://localhost:8080/api/routes';

  constructor(private http: HttpClient) {}

  /**
   * Obtener todas las rutas
   */
  getAllRoutes(): Observable<Route[]> {
    return this.http.get<Route[]>(this.API_URL);
  }

  /**
   * Obtener ruta por ID
   */
  getRouteById(id: number): Observable<Route> {
    return this.http.get<Route>(`${this.API_URL}/${id}`);
  }

  /**
   * Obtener paradas de una ruta
   */
  getRouteStops(routeId: number): Observable<Stop[]> {
    return this.http.get<Stop[]>(`${this.API_URL}/${routeId}/stops`);
  }

  /**
   * Crear una ruta (ADMIN)
   */
  createRoute(route: any): Observable<Route> {
    return this.http.post<Route>(this.API_URL, route);
  }

  /**
   * Actualizar una ruta (ADMIN)
   */
  updateRoute(id: number, route: any): Observable<Route> {
    return this.http.put<Route>(`${this.API_URL}/${id}`, route);
  }

  /**
   * Eliminar una ruta (ADMIN)
   */
  deleteRoute(id: number): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }
}