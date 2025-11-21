import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/authguard';

const routes: Routes = [
  // Ruta raíz - redirige según autenticación
  {
    path: '',
    redirectTo: '/trips/search',
    pathMatch: 'full'
  },

  // Rutas públicas (sin autenticación)
  {
    path: 'login',
    loadChildren: () => import('./feature/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'register',
    loadChildren: () => import('./feature/auth/auth.module').then(m => m.AuthModule)
  },

  // Rutas de viajes (públicas para búsqueda, protegidas para compra)
  {
    path: 'trips',
    loadChildren: () => import('./feature/trips/trips.module').then(m => m.TripsModule)
  },

  // Rutas de pasajero (requiere autenticación)
  {
    path: 'my-tickets',
    canActivate: [AuthGuard],
    data: { roles: ['PASSENGER'] },
    loadChildren: () => import('./feature/tickets/tickets.module').then(m => m.TicketsModule)
  },

  // Rutas de taquillero (CLERK)
  {
    path: 'clerk',
    canActivate: [AuthGuard],
    data: { roles: ['CLERK', 'ADMIN'] },
    loadChildren: () => import('./feature/clerk/clerk.module').then(m => m.ClerkModule)
  },

  // Rutas de conductor (DRIVER)
  {
    path: 'driver',
    canActivate: [AuthGuard],
    data: { roles: ['DRIVER', 'ADMIN'] },
    loadChildren: () => import('./feature/driver/driver.module').then(m => m.DriverModule)
  },

  // Rutas de despachador (DISPATCHER)
  {
    path: 'dispatch',
    canActivate: [AuthGuard],
    data: { roles: ['DISPATCHER', 'ADMIN'] },
    loadChildren: () => import('./feature/dispatch/dispatch.module').then(m => m.DispatchModule)
  },

  // Rutas de encomiendas
  {
    path: 'parcels',
    loadChildren: () => import('./feature/parcels/parcels.module').then(m => m.ParcelsModule)
  },

  // Rutas de administración (ADMIN)
  {
    path: 'admin',
    canActivate: [AuthGuard],
    data: { roles: ['ADMIN'] },
    loadChildren: () => import('./feature/admin/admin.module').then(m => m.AdminModule)
  },

  // Ruta de no autorizado
  {
    path: 'unauthorized',
    loadChildren: () => import('./shared/components/unauthorized/unauthorized.module').then(m => m.UnauthorizedModule)
  },

  // Ruta 404
  {
    path: '**',
    redirectTo: '/trips/search'
  },

    // Tickets (requiere autenticación)
  { 
    path: 'my-tickets', 
    canActivate: [AuthGuard],
    data: { roles: ['PASSENGER'] },
    loadChildren: () => import('./feature/tickets/tickets.module').then(m => m.TicketsModule) 
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
