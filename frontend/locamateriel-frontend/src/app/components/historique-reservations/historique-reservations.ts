import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservationService, Reservation } from '../../services/reservation.service';

@Component({
  selector: 'app-historique-reservations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './historique-reservations.html'
})
export class HistoriqueReservationsComponent {
  reservations: Reservation[] = [];

  constructor(private reservationService: ReservationService) {
    this.reservations = reservationService.getAll();
  }

  annuler(reservation: Reservation) {
    if (confirm('Voulez-vous vraiment annuler cette réservation ?')) {
      const element = document.getElementById('res-' + this.reservations.indexOf(reservation));
      if (element) {
        element.classList.add('fade-out');
        setTimeout(() => {
          this.reservationService.annuler(reservation);
          this.reservations = this.reservationService.getAll();
        }, 500);
      } else {
        this.reservationService.annuler(reservation);
        this.reservations = this.reservationService.getAll();
      }
    }
  }
}
