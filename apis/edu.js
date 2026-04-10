import request from '@/utils/request'

/**
 * 公告列表
 * @param {object} params - 查询参数
 * @param {number} [params.page] - 页码
 * @param {number} [params.limit] - 每页数量
 * @param {string} [params.type] - 公告类型(notice/notify/warning等)
 * @returns {Promise} - 返回公告列表
 */
export function getEduNoticeList(params) {
  return request.get('/edu/notices', params)
}

/**
 * 公告详情
 * @param {string} id - 公告ID
 * @returns {Promise} - 返回公告详情
 */
export function getEduNoticeDetail(id) {
  return request.get(`/edu/notices/${id}`)
}

/**
 * 选课列表
 * @param {object} params - 查询参数
 * @param {string} [params.semester] - 学期
 * @param {string} [params.keyword] - 关键词
 * @returns {Promise} - 返回可选修的课程列表
 */
export function getEduCourseList(params) {
  return request.get('/edu/courses', params)
}

/**
 * 选课详情
 * @param {string} courseId - 课程ID
 * @returns {Promise} - 返回课程详细介绍、剩余名额等信息
 */
export function getEduCourseDetail(courseId) {
  return request.get(`/edu/courses/${courseId}`)
}

/**
 * 确认选课
 * @param {string} courseId - 课程ID
 * @returns {Promise} - 返回选课结果
 */
export function selectEduCourse(courseId) {
  return request.post(`/edu/courses/${courseId}/select`)
}

/**
 * 教务通知
 * @param {object} params - 查询参数
 * @param {number} [params.is_read] - 是否已读
 * @returns {Promise} - 返回教务系统的个人通知
 */
export function getEduNotification(params) {
  return request.get('/edu/notifications', params)
}

/**
 * 提交评教
 * @param {string} courseId - 课程ID
 * @param {object} data - 评教数据
 * @param {number} data.q1_score - 问题1分数
 * @param {number} data.overall_score - 总体评分
 * @param {string} [data.comment] - 评论文字
 * @returns {Promise} - 返回评教结果
 */
export function submitEduEvaluate(courseId, data) {
  return request.post(`/edu/evaluates/${courseId}`, data)
}

/**
 * 评教列表
 * @param {object} params - 查询参数
 * @param {string} [params.semester] - 学期
 * @returns {Promise} - 返回已完成的评教记录
 */
export function getEduEvaluateList(params) {
  return request.get('/edu/evaluates', params)
}

/**
 * 评教详情
 * @param {string} id - 评教ID
 * @returns {Promise} - 返回某次评教的详细内容
 */
export function getEduEvaluateDetail(id) {
  return request.get(`/edu/evaluates/${id}`)
}
