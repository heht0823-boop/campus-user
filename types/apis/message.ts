import type { Message, PaginatedResponse } from "../model";

export type GetMessageListRes = PaginatedResponse<Message>;

export interface GetUnreadCountRes {
  count: number;
}
