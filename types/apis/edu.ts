export interface NoticeItem {
  id: number;
  title: string;
  date: string;
  isRead: boolean;
}
export type GetNoticeListRes = NoticeItem[];

export interface GetNoticeDetailRes {
  title: string;
  date: string;
  content: string;
}

export interface CourseItem {
  id: number;
  name: string;
  teacher: string;
  time: string;
  credit: number;
  selected: boolean;
  address: string;
  count: number;
}
export type GetCourseListRes = CourseItem[];

export interface GetCourseDetailRes extends CourseItem {
  college: string;
  btnText: string;
}

export interface NotificationItem {
  id: number;
  title: string;
  date: string;
}
export type GetNotificationListRes = NotificationItem[];

export interface GetEvaluateListRes {
  list: {
    id: number;
    courseName: string;
    teacher: string;
    evaluated: boolean;
  }[];
}

export interface GetEvaluateInitRes {
  courseId: number;
  courseName: string;
  teacherName: string;
}
