import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { interval, Subscription } from 'rxjs';
import { TripService } from '../../../core/services/trip.service';
import { RouteService } from '../../../core/services/route.service';
import { AuthService } from '../../../core/services/auth.service';
import { Trip} from '../../../core/models/trip';
import { SeatAvailability } from '../../../core/models/seat_hodl';
import {  Stop, } from '../../../core/models/ruotes';
import { TicketService } from 'src/app/core/services/tickets.service';
import { PaymentMethod } from 'src/app/core/models/emuns';
@Component({
  selector: 'app-seat-selection',
  templateUrl: './seat-selection.component.html',
  styleUrls: ['./seat-selection.component.css']
})
export class SeatSelectionComponent implements OnInit, OnDestroy {
  tripId!: number;
  trip: Trip | null = null;
  stops: Stop[] = [];
  seats: any[] = [];
  seatAvailability: SeatAvailability[] = [];
  
  selectedFromStop: number | null = null;
  selectedToStop: number | null = null;
  selectedSeat: number | null = null;
  selectedPaymentMethod= PaymentMethod.CASH;
  
  holdId: number | undefined;
  holdExpiresAt: Date | null = null;
  
  isLoading = false;
  isProcessing = false;
  errorMessage = '';
  
  private timerSubscription?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private tripService: TripService,
    private ticketService: TicketService,
    private routeService: RouteService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.tripId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadTripData();
  }

  ngOnDestroy(): void {
    this.timerSubscription?.unsubscribe();
  }

  /**
   * Cargar datos del viaje
   */
  private loadTripData(): void {
    this.isLoading = true;
    
    this.tripService.getTripById(this.tripId).subscribe({
      next: (trip) => {
        this.trip = trip;
        this.loadStops(trip.route.id);
        this.loadSeats();
      },
      error: (error) => {
        console.error('Error cargando viaje:', error);
        this.errorMessage = 'No se pudo cargar el viaje';
        this.isLoading = false;
      }
    });
  }

  /**
   * Cargar paradas de la ruta
   */
  private loadStops(routeId: number): void {
    this.routeService.getRouteStops(routeId).subscribe({
      next: (stops) => {
        this.stops = stops;
      },
      error: (error) => {
        console.error('Error cargando paradas:', error);
      }
    });
  }

  /**
   * Cargar asientos del bus
   */
  private loadSeats(): void {
    if (!this.trip?.bus.id) return;
    
    // Generar asientos basados en la capacidad
    this.seats = Array.from({ length: this.trip.bus.capacity }, (_, i) => ({
      number: i + 1,
      type: (i + 1) <= 4 ? 'PREFERENTIAL' : 'STANDARD'
    }));
    
    this.loadSeatAvailability();
  }

  /**
   * Cargar disponibilidad de asientos
   */
  private loadSeatAvailability(): void {
    this.tripService.getSeatAvailability(this.tripId).subscribe({
      next: (availability) => {
        this.seatAvailability = availability;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error cargando disponibilidad:', error);
        this.isLoading = false;
      }
    });
  }

  /**
   * Verificar si un asiento está disponible
   */
  isSeatAvailable(seatNumber: number): boolean {
    const seat = this.seatAvailability.find(s => s.seatNumber === seatNumber);
    return seat ? seat.status === 'AVAILABLE' : true;
  }

  /**
   * Seleccionar asiento
   */
  selectSeat(seatNumber: number): void {
    if (!this.isSeatAvailable(seatNumber)) return;
    
    this.selectedSeat = seatNumber;
    this.errorMessage = '';
    
    // Hacer hold del asiento
    this.holdSeat(seatNumber);
  }

  /**
   * Hacer hold temporal del asiento
   */
  private holdSeat(seatNumber: number): void {
    const user = this.authService.getCurrentUser();
    if (!user) {
      this.errorMessage = 'Debes iniciar sesión para reservar';
      this.router.navigate(['/login']);
      return;
    }

    const holdRequest = {
      tripId: this.tripId,
      seatNumber: seatNumber,
      userId: user.id
    };

    this.ticketService.holdSeat(holdRequest).subscribe({
      next: (response) => {
        this.holdId = response.id;
        this.holdExpiresAt = new Date(response.expiresAt);
        this.startTimer();
      },
      error: (error) => {
        console.error('Error haciendo hold:', error);
        this.errorMessage = 'No se pudo reservar el asiento';
        this.selectedSeat = null;
      }
    });
  }

  /**
   * Iniciar timer de expiración
   */
  private startTimer(): void {
    this.timerSubscription?.unsubscribe();
    this.timerSubscription = interval(1000).subscribe(() => {
      if (this.holdExpiresAt && new Date() >= this.holdExpiresAt) {
        this.errorMessage = 'El tiempo de reserva expiró';
        this.selectedSeat = null;
        this.holdId = undefined;
        this.timerSubscription?.unsubscribe();
      }
    });
  }

  /**
   * Obtener tiempo restante
   */
  getRemainingTime(): string {
    if (!this.holdExpiresAt) return '';
    
    const now = new Date();
    const diff = this.holdExpiresAt.getTime() - now.getTime();
    
    if (diff <= 0) return '0:00';
    
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  /**
   * Comprar ticket
   */
  purchaseTicket(): void {
    if (!this.selectedSeat || !this.selectedFromStop || !this.selectedToStop) {
      this.errorMessage = 'Datos incompletos';
      return;
    }

    const user = this.authService.getCurrentUser();
    if (!user) {
      this.router.navigate(['/login']);
      return;
    }

    this.isProcessing = true;
    this.errorMessage = '';

    const ticketRequest = {
      tripId: this.tripId,
      passengerId: user.id,
      seatNumber: this.selectedSeat,
      fromStopId: this.selectedFromStop,
      toStopId: this.selectedToStop,
      price: this.calculatePrice(),
      paymentMethod: this.selectedPaymentMethod,
      holdId: this.holdId
    };

    this.ticketService.createTicket(ticketRequest).subscribe({
      next: (ticket) => {
        console.log('Ticket comprado:', ticket);
        this.router.navigate(['/my-tickets'], {
          queryParams: { success: true, ticketId: ticket.id }
        });
      },
      error: (error) => {
        console.error('Error comprando ticket:', error);
        this.isProcessing = false;
        this.errorMessage = error.error?.message || 'Error al comprar el ticket';
      }
    });
  }

  /**
   * Calcular precio (simplificado)
   */
  calculatePrice(): number {
    // En producción, esto debería venir de un servicio de tarifas
    // Por ahora, precio base según distancia
    return 50000;
  }

  /**
   * Obtener nombre de parada
   */
  getStopName(stopId: number | null): string {
    if (!stopId) return '';
    const stop = this.stops.find(s => s.id === stopId);
    return stop?.name || '';
  }

  /**
   * Calcular columna del asiento en el grid
   */
  getSeatColumn(seatNumber: number): number {
    // Layout: 2 asientos | pasillo | 2 asientos
    const position = (seatNumber - 1) % 4;
    if (position < 2) return position + 1;
    return position + 2; // +2 para saltar el pasillo (columna 3)
  }

  /**
   * Calcular fila del asiento en el grid
   */
  getSeatRow(seatNumber: number): number {
    return Math.floor((seatNumber - 1) / 4) + 1;
  }

  /**
   * Manejar cambio de paradas
   */
  onStopChange(): void {
    this.selectedSeat = null;
    this.holdId = undefined;
    this.errorMessage = '';
    this.loadSeatAvailability();
  }

  /**
   * Volver a búsqueda
   */
  goBack(): void {
    this.router.navigate(['/trips/search']);
  }
}