/**
 * 全局统一接口响应结构
 */
export interface ApiResponse<T = any> {
  code: number;
  msg: string;
  data: T;
}
/**
 * 点赞/收藏/操作通用响应
 */
export interface ToggleActionRes {
  liked?: boolean;
  collected?: boolean;
  count: number;
}
