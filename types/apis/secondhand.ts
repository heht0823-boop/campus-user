import type { PaginatedResponse } from "../model";

export interface GetSecondhandListRes extends PaginatedResponse<{
  id: number;
  name: string;
  cover: string;
  price: number | string;
  time: string;
  statusText: string;
}> {}

export interface GetSecondhandDetailRes {
  id: number;
  name: string;
  cover: string;
  price: number | string;
  status: string;
  time: string;
  desc: string;
  nickname: string;
  contactInfo: string;
  images: string[];
}
