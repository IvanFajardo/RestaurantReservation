import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog } from '@angular/material/dialog';
import { TableDialog } from '../table/table';
import { Router } from '@angular/router';
import { ConfirmationDialog } from '../confirmation/confirmation';
import { AppService } from '../services/app';

@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatButtonModule, MatMenuModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent {
  constructor(
    private readonly dialog: MatDialog,
    private readonly router: Router,
    private readonly app: AppService,
  ) {}

  toHome() {
    this.router.navigateByUrl('/');
  }

  openReservationList() {
    this.dialog.open(TableDialog, {
      maxWidth: '100%',
      maxHeight: '400px',
    });
  }

  resetReservation() {
    const dialogRef = this.dialog.open(ConfirmationDialog);
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 'CONFIRM') {
        this.app.resetReservation();
      }
    });
  }
}
