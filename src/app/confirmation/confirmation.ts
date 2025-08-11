import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-confirmation',
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './confirmation.html',
  styleUrl: './confirmation.scss',
})
export class ConfirmationDialog {
  constructor(private readonly mat: MatDialogRef<ConfirmationDialog>) {}

  onConfirm() {
    this.mat.close('CONFIRM');
  }
}
