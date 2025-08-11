import { Injectable } from '@angular/core';
import { IApp } from '../types/app.model';
import { EnumRegion } from '../types/region-enum.model';
import { IReservation } from '../types/reservation.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class AppService {
  constructor(private readonly snackBar: MatSnackBar) {
    if (localStorage.getItem('reservationDetails')) {
      this.reservationList = JSON.parse(
        localStorage.getItem('reservationDetails')!,
      );
    }
  }
  private reservationList: Array<IReservation> = [];
  get details(): IApp {
    return {
      minDate: '07/24/2025',
      maxDate: '07/31/2025',
      minTime: '18',
      maxTime: '22',
      regions: [
        {
          name: EnumRegion.MAIN_HALL,
          maxSize: 12,
          isChildrenAllowed: true,
          isSmokingAllowed: false,
        },
        {
          name: EnumRegion.BAR,
          maxSize: 4,
          isChildrenAllowed: false,
          isSmokingAllowed: false,
        },
        {
          name: EnumRegion.RIVERSIDE,
          maxSize: 8,
          isChildrenAllowed: true,
          isSmokingAllowed: false,
        },
        {
          name: EnumRegion.RIVERSIDE_SMOKING,
          maxSize: 6,
          isChildrenAllowed: false,
          isSmokingAllowed: true,
        },
      ],
    };
  }

  get list(): Array<IReservation> {
    const arr = [...this.reservationList];
    return arr;
  }

  showSnackbar(info: string) {
    this.snackBar.open(info, '', {
      horizontalPosition: 'end',
      verticalPosition: 'top',
      duration: 5000,
    });
  }

  addToList(reservation: IReservation) {
    this.reservationList.push(reservation);
    localStorage.setItem('reservationDetails', JSON.stringify(this.list));
    this.showSnackbar(
      `Reservation for ${reservation.name} has been added successfully.`,
    );
  }

  resetReservation() {
    this.reservationList = [];
    localStorage.setItem('reservationDetails', JSON.stringify(this.list));
    this.showSnackbar(`Reservation list has been reset.`);
  }
}
