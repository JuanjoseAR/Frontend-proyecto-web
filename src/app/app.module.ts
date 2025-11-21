import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { JwtInterceptor } from './core/interceptors/jwtInterceptor';
import { AuthService } from './core/services/auth.service';
import { TripService } from './core/services/trip.service';
import { TicketService } from './core/services/tickets.service';
import { RouteService } from './core/services/route.service';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [ // Interceptor para agregar JWT a las peticiones
    {
      provide: HTTP_INTERCEPTORS,
      useClass: JwtInterceptor,
      multi: true
    },
    // Services
    AuthService,
    TripService,
    TicketService,
    RouteService],
  bootstrap: [AppComponent]
})
export class AppModule { }
