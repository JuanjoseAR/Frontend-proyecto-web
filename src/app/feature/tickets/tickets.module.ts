import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TicketsRoutingModule } from './tickets-routing.module';
import { TicketsPassengerComponent } from './tickets-passenger/tickets-passenger.component';


@NgModule({
  declarations: [
    TicketsPassengerComponent
  ],
  imports: [
    CommonModule,
    TicketsRoutingModule
  ]
})
export class TicketsModule { }
