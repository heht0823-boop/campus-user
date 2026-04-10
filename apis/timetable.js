import request from '@/utils/request'

/**
 * 导入课程
 * @param {object} data - 课程数据
 * @param {Array} data.courses - 课程数组
 * @returns {Promise} - 返回导入结果
 */
export function importTimetable(data) {
  return request.post('/timetable/import', data)
}

/**
 * 编辑课程
 * @param {string} id - 课程ID
 * @param {object} data - 课程信息
 * @param {string} data.course_name - 课程名称
 * @param {string} data.time - 上课时间
 * @param {string} [data.color] - 课程颜色
 * @param {string} [data.teacher] - 教师姓名
 * @returns {Promise} - 返回编辑结果
 */
export function updateTimetable(id, data) {
  return request.put(`/timetable/${id}`, data)
}

/**
 * 删除课程
 * @param {string} id - 课程ID
 * @returns {Promise} - 返回删除结果
 */
export function deleteTimetable(id) {
  return request.delete(`/timetable/${id}`)
}

/**
 * 获取某周课表
 * @param {object} params - 查询参数
 * @param {number} params.week - 周次
 * @param {string} [params.semester] - 学期
 * @returns {Promise} - 返回课表数据
 */
export function getTimetableList(params) {
  return request.get('/timetable/list', params)
}

/**
 * 获取今日课表
 * @returns {Promise} - 返回今日课程安排
 */
export function getTodayTimetable() {
  return request.get('/timetable/today')
}

/**
 * 获取某周日期
 * @param {object} params - 查询参数
 * @param {number} params.week - 周次
 * @returns {Promise} - 返回该周周一到周五的具体日期
 */
export function getWeekDates(params) {
  return request.get('/timetable/week-dates', params)
}
