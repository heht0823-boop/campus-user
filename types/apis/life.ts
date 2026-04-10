import type { LifeFeedItem, PaginatedResponse } from "../model";

export type GetLifeFeedRes = PaginatedResponse<LifeFeedItem>;

export interface PublishRes {
  id: number;
  type: string;
}
