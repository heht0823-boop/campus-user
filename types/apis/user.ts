import type { PaginatedResponse, ClassInfo } from "../model";

export interface GetUserCommentsRes extends PaginatedResponse<{
  id: number;
  content: string;
  targetType: 1 | 2 | 3;
  targetId: number;
  targetTitle: string;
  targetTypeText: "失物招领" | "跑腿" | "二手交易";
  time: string;
}> {}

export interface GetProfileRes {
  id: number;
  avatar: string;
  nickname: string;
  stuId: string | null;
  college: string | null;
  major: string | null;
  phone: string | null;
  authStatus: 0 | 1 | 2 | 3;
  stats: {
    publishCount: number;
    collectCount: number;
    browseCount: number;
  };
}

export interface GetIdentifyStatusRes {
  authStatus: 0 | 1 | 2 | 3;
  rejectReason: string | null;
}

export interface GetStatsRes {
  publishCount: number;
  collectCount: number;
  browseCount: number;
}

export type GetClassInfoRes = ClassInfo;
