import type { LostFound, Errand, Secondhand } from "../model";

export interface SearchRes {
  lostFound: LostFound[];
  errands: Errand[];
  secondhands: Secondhand[];
}
