import { Routes } from '@angular/router';
import { MainComponent } from './main/main';
import { ReservationComponent } from './reservation/reservation';

export const routes: Routes = [
  {
    path: 'reservation',
    component: ReservationComponent,
  },
  {
    path: '',
    component: MainComponent,
  },
];
