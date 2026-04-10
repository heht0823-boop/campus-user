import type { Card, CardRecord, PaginatedResponse } from "../model";

export type GetCardInfoRes = Card;
export type GetCardRecordsRes = PaginatedResponse<CardRecord>;

export interface GetMonthlyStatisticsRes {
  totalExpense: number;
  dailyStats: { date: string; amount: number }[];
}

export interface RechargeRes {
  success: boolean;
  newBalance: number;
}
