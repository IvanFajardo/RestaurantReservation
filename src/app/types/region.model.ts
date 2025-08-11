import { EnumRegion } from './region-enum.model';

export interface IRegion {
  name: EnumRegion;
  maxSize: number;
  isChildrenAllowed: boolean;
  isSmokingAllowed: boolean;
}
