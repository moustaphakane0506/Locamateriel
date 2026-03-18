import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ReservationService, Reservation } from '../../services/reservation.service';

@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './reservation.html'
})
export class ReservationComponent {
  equipmentId!: number;
  dateDebut!: string;
  dateFin!: string;
  prixJournalier = 100;

  constructor(private reservationService: ReservationService) {}

  reserver() {
    if (!this.equipmentId || !this.dateDebut || !this.dateFin) {
      alert('Veuillez remplir tous les champs !');
      return;
    }

    const montant = this.calculMontant();
    const reservation: Reservation = {
      equipmentId: this.equipmentId,
      dateDebut: this.dateDebut,
      dateFin: this.dateFin,
      montant
    };

    this.reservationService.ajouter(reservation);
    alert(`Réservation ajoutée ! Montant: ${montant} FCFA`);

    this.equipmentId = 0;
    this.dateDebut = '';
    this.dateFin = '';
  }

  calculMontant(): number {
    if (!this.dateDebut || !this.dateFin) return 0;
    const debut = new Date(this.dateDebut);
    const fin = new Date(this.dateFin);
    const jours = Math.ceil((fin.getTime() - debut.getTime()) / (1000*60*60*24)) + 1;
    return jours * this.prixJournalier;
  }
}
