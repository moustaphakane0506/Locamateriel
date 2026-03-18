import { Routes } from '@angular/router';
import { ReservationComponent } from './components/reservation/reservation';
import { HistoriqueReservationsComponent } from './components/historique-reservations/historique-reservations';

export const routes: Routes = [
  { path: '', redirectTo: 'reserver', pathMatch: 'full' },
  { path: 'reserver', component: ReservationComponent },
  { path: 'historique', component: HistoriqueReservationsComponent }
];
