import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TripsRoutingModule } from './trips-routing.module';
import { TripSearchComponent } from './trip-search/trip.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SeatSelectionComponent } from './seat-selection/seat-selection.component';


@NgModule({
  declarations: [
    TripSearchComponent,
    SeatSelectionComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TripsRoutingModule,
    FormsModule
  ]
})
export class TripsModule { }
