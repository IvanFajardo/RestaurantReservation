import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { IRegion } from '../types/region.model';
import { RouterLink } from '@angular/router';
import { AppService } from '../services/app';

@Component({
  selector: 'app-main',
  imports: [MatButtonModule, MatGridListModule, MatIconModule, RouterLink],
  templateUrl: './main.html',
  styleUrl: './main.scss',
})
export class MainComponent {
  constructor(private readonly app: AppService) {}

  get regionDetails(): Array<IRegion> {
    return this.app.details.regions;
  }
}
