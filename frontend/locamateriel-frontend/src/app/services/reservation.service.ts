import { Injectable } from '@angular/core';

export interface Reservation {
  equipmentId: number;
  dateDebut: string;
  dateFin: string;
  montant?: number;
  statut?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private reservations: Reservation[] = [];

  ajouter(reservation: Reservation) {
    this.reservations.push({
      ...reservation,
      statut: reservation.statut || 'En attente',
      montant: reservation.montant || 0
    });
  }

  getAll(): Reservation[] {
    return this.reservations;
  }

  annuler(reservation: Reservation) {
    this.reservations = this.reservations.filter(r => r !== reservation);
  }
}
