import { IRegion } from './region.model';

export interface IApp {
  minDate: string;
  maxDate: string;
  minTime: string;
  maxTime: string;
  regions: Array<IRegion>;
}
