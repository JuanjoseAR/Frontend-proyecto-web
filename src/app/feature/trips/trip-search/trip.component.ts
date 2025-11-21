import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TripService } from '../../../core/services/trip.service';
import { RouteService } from '../../../core/services/route.service';
import { Route } from '../../../core/models/ruotes';
import { Trip } from 'src/app/core/models/trip';
import { TripStatus } from 'src/app/core/models/emuns';


@Component({
  selector: 'app-trip-search',
  templateUrl: './trip-search.component.html',
  styleUrls: ['./trip-search.component.css']
})
export class TripSearchComponent implements OnInit {
  searchForm!: FormGroup;
  routes: Route[] = [];
  trips: Trip[] = [];
  isLoading = false;
  searched = false;
  today = new Date().toISOString().split('T')[0];

  constructor(
    private fb: FormBuilder,
    private tripService: TripService,
    private routeService: RouteService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadRoutes();
  }

  /**
   * Inicializar formulario
   */
  private initForm(): void {
    this.searchForm = this.fb.group({
      routeId: ['', Validators.required],
      date: [this.today, Validators.required]
    });
  }

  /**
   * Cargar rutas disponibles
   */
  private loadRoutes(): void {
    this.routeService.getAllRoutes().subscribe({
      next: (routes) => {
        this.routes = routes;
      },
      error: (error) => {
        console.error('Error cargando rutas:', error);
      }
    });
  } 

  /**
   * Buscar viajes
   */
  searchTrips(): void {
    if (this.searchForm.invalid) {
      return;
    }

    this.isLoading = true;
    this.searched = true;

    const searchParams = {
      routeId: this.searchForm.value.routeId,
      date: this.searchForm.value.date,
      status: TripStatus.SCHEDULED
    };

    this.tripService.searchTrips(searchParams).subscribe({
      next: (trips) => {
        this.trips = trips;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error buscando viajes:', error);
        this.trips = [];
        this.isLoading = false;
      }
    });
  }

  /**
   * Ver detalles del viaje
   */
  viewTripDetails(tripId: number): void {
    this.router.navigate(['/trips', tripId]);
  }

  /**
   * Seleccionar viaje y pasar a selección de asientos
   */
  selectTrip(trip: Trip): void {
    this.router.navigate(['/trips', trip.id, 'seats']);
  }

  /**
   * Obtener etiqueta de estado
   */
  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      'SCHEDULED': 'Programado',
      'BOARDING': 'Abordando',
      'DEPARTED': 'En viaje',
      'ARRIVED': 'Llegado',
      'CANCELLED': 'Cancelado'
    };
    return labels[status] || status;
  }
}