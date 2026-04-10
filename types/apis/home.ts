import type { TimetableItem, ExamPlan, LifeFeedItem } from "../model";

export interface BannerItem {
  id: number;
  image: string;
  link?: string;
}
export type GetBannerRes = BannerItem[];

export interface NoticeBarItem {
  text: string;
  link?: string;
}
export type GetNoticeBarRes = NoticeBarItem[];

export type GetNewsFeedRes = LifeFeedItem[];

export interface GetHomeStatisticsRes {
  unreadMessages: number;
  pendingErrands: number;
}

export interface GetTodayEducationRes {
  courses: TimetableItem[];
  exams: ExamPlan[];
}
