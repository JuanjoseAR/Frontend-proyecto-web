import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TicketsPassengerComponent } from './tickets-passenger/tickets-passenger.component';

const routes: Routes = [
  { path: '', component: TicketsPassengerComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TicketsRoutingModule { }
