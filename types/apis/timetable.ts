import type { TimetableItem } from "../model";

export type GetTimetableListRes = TimetableItem[];
export type GetTodayTimetableRes = TimetableItem[];

export interface GetWeekDatesRes {
  dates: string[];
}
