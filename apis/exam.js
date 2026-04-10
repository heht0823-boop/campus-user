import request from '@/utils/request'

/**
 * 获取考试列表
 * @param {object} params - 查询参数
 * @param {string} [params.semester] - 学期
 * @param {number} [params.status] - 状态(0待考试/1已结束)
 * @returns {Promise} - 返回考试列表
 */
export function getExamList(params) {
  return request.get('/exams/list', params)
}

/**
 * 获取考试详情
 * @param {string} id - 考试ID
 * @returns {Promise} - 返回考试详情，包含考场、座位、时间等信息
 */
export function getExamDetail(id) {
  return request.get(`/exams/${id}`)
}
