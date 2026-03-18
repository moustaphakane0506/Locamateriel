import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HistoriqueReservations } from './historique-reservations';

describe('HistoriqueReservations', () => {
  let component: HistoriqueReservations;
  let fixture: ComponentFixture<HistoriqueReservations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoriqueReservations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HistoriqueReservations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
