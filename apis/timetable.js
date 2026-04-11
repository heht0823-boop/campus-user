import request from "@/utils/request";

/**
 * 导入课程
 * @param {object} data - 课程数据
 * @param {Array} data.courses - 课程数组
 * @returns {Promise} - 返回导入结果
 */
export function importTimetable(data) {
  return request.post("/timetable/import", data);
}

/**
 * 编辑课程
 * @param {string} id - 课程ID
 * @param {object} data - 课程信息
 * @param {string} [data.courseName] - 课程名称
 * @param {string} [data.teacherName] - 教师姓名
 * @param {string} [data.classroom] - 上课地点
 * @param {number} [data.dayOfWeek] - 星期几 (1-7)
 * @param {string} [data.section] - 节次
 * @param {string} [data.startTime] - 开始时间
 * @param {string} [data.endTime] - 结束时间
 * @param {Array} [data.weeks] - 上课周次数组
 * @param {string} [data.color] - 课程颜色
 * @param {string} [data.semester] - 学期标识
 * @returns {Promise} - 返回编辑结果
 */
export function updateTimetable(id, data) {
  return request.put(`/timetable/${id}`, data);
}

/**
 * 删除课程
 * @param {string} id - 课程ID
 * @returns {Promise} - 返回删除结果
 */
export function deleteTimetable(id) {
  return request.delete(`/timetable/${id}`);
}

/**
 * 获取今日课表
 * @returns {Promise} - 返回今日课程安排
 */
export function getTodayTimetable() {
  return request.get("/timetable/today");
}

/**
 * 获取某周日期
 * @param {object} params - 查询参数
 * @param {number} params.week - 周次
 * @returns {Promise} - 返回该周周一到周五的具体日期
 */
export function getWeekDates(params) {
  return request.get("/timetable/week-dates", params);
}

/**
 * 获取学期列表
 * @returns {Promise} - 返回学期列表
 */
export function getSemesterList() {
  return request.get("/timetable/semester");
}

/**
 * 获取指定周的课表
 * @param {object} params - 查询参数
 * @param {string} params.semester - 学期标识
 * @param {number} params.week - 周次
 * @returns {Promise} - 返回周课表数据
 */
export function getWeekTimetable(params) {
  return request.get("/timetable/week", params);
}

/**
 * 获取指定天的课表
 * @param {object} params - 查询参数
 * @param {string} params.semester - 学期标识
 * @param {number} params.week - 周次
 * @param {number} params.day - 星期几 (1-7)
 * @returns {Promise} - 返回天课表数据
 */
export function getDayTimetable(params) {
  return request.get("/timetable/day", params);
}
