import type { Score } from "../model";

export type GetScoreListRes = Score[];

export interface GetScoreSummaryRes {
  averageScore: number;
  totalGpa: number;
  totalCredits: number;
}
