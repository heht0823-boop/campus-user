/**
 * 通用分页参数
 */
export interface PaginationParams {
  page?: number;
  limit?: number;
}

/**
 * 通用分页响应
 */
export interface PaginatedResponse<T> {
  list: T[];
  total: number;
}

/**
 * 用户模型
 */
export interface User {
  id: number;
  openid: string;
  unionid?: string | null;
  avatar: string;
  nickname: string;
  stu_id?: string | null;
  real_name?: string | null;
  college?: string | null;
  major?: string | null;
  phone?: string | null;
  gender: 0 | 1 | 2;
  auth_status: 0 | 1 | 2 | 3;
  auth_reject_reason?: string | null;
  status: 0 | 1;
  publish_count: number;
  collect_count: number;
  browse_count: number;
  last_login_time?: Date | string | null;
  create_time: Date | string;
  update_time: Date | string;
}

/**
 * 管理员模型
 */
export interface Admin {
  id: number;
  username: string;
  real_name: string;
  permission: 1 | 2;
  status: 0 | 1;
  create_time: Date | string;
  update_time: Date | string;
}

/**
 * 评论模型
 */
export interface Comment {
  id: number;
  user_id: number;
  target_id: number;
  target_type: 1 | 2 | 3;
  content: string;
  parent_id?: number | null;
  like_count: number;
  reply_count: number;
  status: number;
  create_time: Date | string;
  update_time: Date | string;
  User?: Pick<User, "avatar" | "nickname">;
}

/**
 * 失物招领模型
 */
export interface LostFound {
  id: number;
  user_id: number;
  type: 0 | 1;
  title: string;
  desc_content: string;
  place: string;
  images?: string | string[];
  contact: string;
  contact_type: "phone" | "qq" | "wechat";
  category_tag?: string | null;
  reward_price?: number | string | null;
  status: 0 | 1 | 2;
  audit_status?: 0 | 1 | 2;
  view_count: number;
  comment_count: number;
  like_count: number;
  collect_count: number;
  lost_found_time?: Date | string | null;
  create_time: Date | string;
  update_time: Date | string;
  User?: Pick<User, "avatar" | "nickname">;
}

/**
 * 跑腿订单模型
 */
export interface Errand {
  id: number;
  user_id: number;
  runner_id?: number | null;
  title: string;
  content: string;
  errand_type: string;
  address: string;
  price: number | string;
  remark?: string | null;
  status: "pending" | "ongoing" | "completed" | "cancelled" | "closed";
  audit_status?: 0 | 1 | 2;
  deadline?: Date | string | null;
  accept_time?: Date | string | null;
  finish_time?: Date | string | null;
  cancel_time?: Date | string | null;
  cancel_reason?: string | null;
  create_time: Date | string;
  update_time: Date | string;
  User?: Pick<User, "avatar" | "nickname">;
  Runner?: Pick<User, "avatar" | "nickname">;
}

/**
 * 二手商品模型
 */
export interface Secondhand {
  id: number;
  user_id: number;
  buyer_id?: number | null;
  name: string;
  cover: string;
  images?: string | string[];
  price: number | string;
  original_price?: number | string | null;
  desc_content: string;
  category?: string | null;
  contact_info?: string | null;
  status: "on_sale" | "sold" | "off_shelf";
  audit_status?: 0 | 1 | 2;
  view_count: number;
  comment_count: number;
  like_count: number;
  collect_count: number;
  sold_time?: Date | string | null;
  create_time: Date | string;
  update_time: Date | string;
  User?: Pick<User, "nickname">;
}

/**
 * 校园卡模型
 */
export interface Card {
  id: number;
  user_id: number;
  card_no: string;
  balance: number | string;
  frozen_balance: number | string;
  status: "normal" | "lost" | "frozen" | "expired";
  password?: string | null;
  month_cost: number | string;
  eat_cost: number | string;
  market_cost: number | string;
  other_cost: number | string;
  month_recharge: number | string;
  issue_date?: Date | string | null;
  valid_date?: Date | string | null;
  create_time: Date | string;
  update_time: Date | string;
}

/**
 * 校园卡交易记录
 */
export interface CardRecord {
  id: number;
  card_id: number;
  user_id: number;
  trade_no: string;
  title: string;
  amount: number | string;
  type: 0 | 1 | 2 | 3;
  category: "canteen" | "supermarket" | "other";
  balance_after: number | string;
  terminal_no?: string | null;
  remark?: string | null;
  trade_time: Date | string;
  create_time: Date | string;
}

/**
 * 反馈模型
 */
export interface Feedback {
  id: number;
  user_id: number;
  title: string;
  content: string;
  images?: string | string[];
  category: "facility" | "food" | "network" | "teaching" | "safety" | "other";
  status: "pending" | "replied" | "resolved" | "closed";
  reply?: string | null;
  replier_id?: number | null;
  reply_time?: Date | string | null;
  satisfaction?: 1 | 2 | 3 | 4 | 5 | null;
  is_public: 0 | 1;
  create_time: Date | string;
  update_time: Date | string;
}

/**
 * 消息模型
 */
export interface Message {
  id: number;
  user_id: number;
  sender_id?: number | null;
  sender_type: "system" | "user" | "admin";
  type: "comment" | "notice" | "like" | "system";
  title: string;
  content: string;
  related_type?: string | null;
  related_id?: number | null;
  is_read: 0 | 1;
  read_time?: Date | string | null;
  extra_data?: any;
  create_time: Date | string;
}

/**
 * 课程表项
 */
export interface TimetableItem {
  id: number;
  user_id: number;
  course_name: string;
  teacher_name: string;
  classroom: string;
  day_of_week: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  section: string;
  start_time: string;
  end_time: string;
  weeks: number[];
  semester: string;
  color: string;
  create_time: Date | string;
  update_time: Date | string;
}

/**
 * 成绩模型
 */
export interface Score {
  id: number;
  user_id: number;
  course_name: string;
  course_type: string;
  credit: number;
  score: number;
  gpa?: number | null;
  semester: string;
  create_time: Date | string;
  update_time: Date | string;
}

/**
 * 考试计划
 */
export interface ExamPlan {
  id: number;
  user_id: number;
  course_name: string;
  exam_type: string;
  exam_start_time: Date | string;
  exam_end_time?: Date | string | null;
  exam_address: string;
  seat_no?: string | null;
  teacher_name?: string | null;
  duration: number;
  notice?: string | null;
  status: 0 | 1;
  score?: number | null;
  score_publish_time?: Date | string | null;
  semester?: string | null;
  create_time: Date | string;
  update_time: Date | string;
}

/**
 * 评教记录
 */
export interface Evaluate {
  id: number;
  user_id: number;
  course_id?: number | null;
  course_name: string;
  teacher_name: string;
  semester: string;
  q1_score?: string | null;
  q2_score?: string | null;
  q3_score?: string | null;
  q4_score?: string | null;
  overall_comment?: string | null;
  overall_score?: 1 | 2 | 3 | 4 | 5 | null;
  submit_time: Date | string;
  User?: Pick<User, "nickname" | "stu_id">;
}

/**
 * 公告模型
 */
export interface EduNotice {
  id: number;
  title: string;
  content: string;
  summary?: string | null;
  notice_type: string;
  publisher_id: number;
  publish_time: Date | string;
  is_top: 0 | 1;
  attachments?: string | null;
  read_count: number;
  status: 0 | 1 | 2;
  create_time: Date | string;
  update_time: Date | string;
}

/**
 * 班级模型
 */
export interface ClassInfo {
  id: number;
  college: string;
  major: string;
  class_name: string;
  grade: string;
  semester: string;
  counselor?: string | null;
  status: 0 | 1;
  create_time: Date | string;
  update_time: Date | string;
}

/**
 * 生活聚合流 Item
 */
export interface LifeFeedItem {
  id: number;
  type: "失物招领" | "校园跑腿" | "二手交易";
  title: string;
  desc: string;
  price: string | number;
  avatar: string;
  nickname: string;
  time: string;
  images: string[];
  contact: string;
  location: string;
  status: any;
}
