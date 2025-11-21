import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TripSearchComponent } from './trip-search/trip.component';
import { SeatSelectionComponent } from './seat-selection/seat-selection.component';

const routes: Routes = [
  { path: '', redirectTo: 'search', pathMatch: 'full' },
  { path: 'search', component: TripSearchComponent },
  { path: ':id/seats', component: SeatSelectionComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TripsRoutingModule { }
