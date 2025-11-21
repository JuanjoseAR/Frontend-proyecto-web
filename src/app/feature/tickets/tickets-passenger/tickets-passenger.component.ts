import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Ticket } from 'src/app/core/models/tickets';
import { AuthService } from 'src/app/core/services/auth.service';
import { TicketService } from 'src/app/core/services/tickets.service';

@Component({
  selector: 'app-tickets-passenger',
  templateUrl: './tickets-passenger.component.html',
  styleUrls: ['./tickets-passenger.component.css']
})
export class TicketsPassengerComponent implements OnInit {
  tickets: Ticket[] = [];
  isLoading = false;
  isCancelling = false;
  showSuccessMessage = false;
  
  // Modals
  showQRModal = false;
  showDetailsModal = false;
  selectedTicket: Ticket | null = null;

  constructor(
    private ticketService: TicketService,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadTickets();
    this.checkSuccessMessage();
  }

  /**
   * Verificar si viene de una compra exitosa
   */
  private checkSuccessMessage(): void {
    this.route.queryParams.subscribe(params => {
      if (params['success'] === 'true') {
        this.showSuccessMessage = true;
        setTimeout(() => {
          this.showSuccessMessage = false;
          // Limpiar query params
          this.router.navigate([], {
            relativeTo: this.route,
            queryParams: {}
          });
        }, 5000);
      }
    });
  }

  /**
   * Cargar tickets del usuario
   */
  loadTickets(): void {
    this.isLoading = true;
    const user = this.authService.getCurrentUser();
    this.ticketService.getTicketsByPassenger(user!.id).subscribe({
      next: (tickets) => {
        this.tickets = tickets;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error cargando tickets:', error);
        this.isLoading = false;
      }
    });
  }

  /**
   * Ver detalles del ticket
   */
  viewTicketDetails(ticket: Ticket): void {
    this.selectedTicket = ticket;
    this.showDetailsModal = true;
  }

  /**
   * Mostrar QR del ticket
   */
  showQR(ticket: Ticket): void {
    this.selectedTicket = ticket;
    this.showQRModal = true;
  }

  /**
   * Cerrar modal QR
   */
  closeQRModal(): void {
    this.showQRModal = false;
    this.selectedTicket = null;
  }

  /**
   * Cerrar modal detalles
   */
  closeDetailsModal(): void {
    this.showDetailsModal = false;
    this.selectedTicket = null;
  }

  /**
   * Cancelar ticket
   */
  cancelTicket(ticket: Ticket): void {
    if (!confirm('¿Estás seguro de cancelar este ticket?')) {
      return;
    }

    this.isCancelling = true;

    this.ticketService.cancelTicket(ticket.id).subscribe({
      next: (updatedTicket) => {
        console.log('Ticket cancelado:', updatedTicket);
        // Actualizar el ticket en la lista
        const index = this.tickets.findIndex(t => t.id === ticket.id);
        if (index !== -1) {
          this.tickets[index] = updatedTicket;
        }
        this.isCancelling = false;
      },
      error: (error) => {
        console.error('Error cancelando ticket:', error);
        alert('No se pudo cancelar el ticket: ' + (error.error?.message || 'Error desconocido'));
        this.isCancelling = false;
      }
    });
  }

  /**
   * Verificar si se puede cancelar el ticket
   */
  canCancelTicket(ticket: Ticket): boolean {
    // Solo se pueden cancelar tickets en estado SOLD
    if (ticket.status !== 'SOLD') {
      return false;
    }

    // Verificar que el viaje no haya partido (simplificado)
    // En producción, verificarías la fecha/hora del viaje
    return true;
  }

  /**
   * Obtener fecha del viaje (del ticket o del trip)
   */
  getTripDate(ticket: Ticket): string {
    // Por ahora retornamos la fecha de creación del ticket
    // En producción, esto vendría del objeto Trip
    return ticket.createdAt;
  }

  /**
   * Obtener hora del viaje
   */
  getTripTime(ticket: Ticket): string {
    // Similar a getTripDate
    return ticket.createdAt;
  }

  /**
   * Obtener etiqueta de estado
   */
  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      'SOLD': 'Activo',
      'CANCELLED': 'Cancelado',
      'NO_SHOW': 'No abordó'
    };
    return labels[status] || status;
  }

  /**
   * Obtener etiqueta de método de pago
   */
  getPaymentMethodLabel(method: string): string {
    const labels: { [key: string]: string } = {
      'CASH': 'Efectivo',
      'CARD': 'Tarjeta',
      'TRANSFER': 'Transferencia',
      'QR': 'Código QR'
    };
    return labels[method] || method;
  }
}



