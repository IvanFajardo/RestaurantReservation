import { Component } from '@angular/core';
import { AppService } from '../services/app';
import { IReservation } from '../types/reservation.model';
import { MatTableModule } from '@angular/material/table';
import { DatePipe } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-table',
  imports: [MatTableModule, DatePipe, MatDialogModule],
  templateUrl: './table.html',
  styleUrl: './table.scss',
})
export class TableDialog {
  constructor(private readonly app: AppService) {}

  columns: Array<string> = [
    'name',
    'phoneNumber',
    'email',
    'region',
    'date',
    'time',
    'partySize',
    'hasChildren',
    'hasSmoker',
    'dateReserved',
  ];

  get list(): Array<IReservation> {
    return this.app.list;
  }
}
