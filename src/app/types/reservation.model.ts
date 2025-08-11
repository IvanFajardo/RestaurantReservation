import { EnumRegion } from './region-enum.model';

export interface IReservation {
  reservationDateTime: string;
  region: EnumRegion;
  partySize: number;
  hasChildren: boolean;
  hasSmoker: boolean;
  name: string;
  email: string;
  phoneNumber: string;
  dateReserved: string;
}
