import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketsPassengerComponent } from './tickets-passenger.component';

describe('TicketsPassengerComponent', () => {
  let component: TicketsPassengerComponent;
  let fixture: ComponentFixture<TicketsPassengerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TicketsPassengerComponent]
    });
    fixture = TestBed.createComponent(TicketsPassengerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
