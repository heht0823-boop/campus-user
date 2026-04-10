import type { PaginatedResponse } from "../model";

export interface GetLostFoundListRes extends PaginatedResponse<{
  id: number;
  title: string;
  time: string;
  place: string;
  desc: string;
  statusText: string;
}> {}

export interface GetLostFoundDetailRes {
  id: number;
  type: 0 | 1;
  title: string;
  desc: string;
  price: number | string | null;
  avatar: string;
  nickname: string;
  time: string;
  images: string[];
  contact: string;
  location: string;
  status: 0 | 1 | 2;
  comments: {
    id: number;
    nickname: string;
    avatar: string;
    content: string;
    time: string;
    likeCount: number;
    replyCount: number;
  }[];
}
