import request from '@/utils/request'

/**
 * 发布跑腿订单
 * @param {object} data - 订单信息
 * @param {string} data.title - 订单标题
 * @param {string} data.content - 订单内容
 * @param {string} data.errand_type - 跑腿类型
 * @param {string} data.address - 地址
 * @param {number} data.price - 价格
 * @param {string} [data.remark] - 备注(可选)
 * @param {string} [data.deadline] - 截止时间(可选)
 * @returns {Promise} - 返回发布结果
 */
export function publishErrand(data) {
  return request.post('/errands/publish', data)
}

/**
 * 编辑跑腿订单
 * @param {object} data - 订单信息
 * @param {string} data.id - 订单ID
 * @param {string} [data.title] - 订单标题(可选)
 * @param {string} [data.content] - 订单内容(可选)
 * @param {string} [data.errand_type] - 跑腿类型(可选)
 * @param {string} [data.address] - 地址(可选)
 * @param {number} [data.price] - 价格(可选)
 * @param {string} [data.remark] - 备注(可选)
 * @param {string} [data.deadline] - 截止时间(可选)
 * @returns {Promise} - 返回编辑结果
 */
export function updateErrand(data) {
  return request.post('/errands/update', data)
}

/**
 * 跑腿订单列表
 * @param {object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.size - 每页数量
 * @param {string} [params.errand_type] - 跑腿类型(可选)
 * @param {number} [params.status] - 状态(可选)
 * @param {string} [params.keyword] - 关键词(可选)
 * @returns {Promise} - 返回订单列表
 */
export function getErrandList(params) {
  return request.get('/errands/list', params)
}

/**
 * 订单详情
 * @param {string} id - 订单ID
 * @returns {Promise} - 返回订单详细信息及接单员信息
 */
export function getErrandDetail(id) {
  return request.get(`/errands/detail/${id}`)
}

/**
 * 接单
 * @param {object} data - 接单数据
 * @param {string} data.id - 订单ID
 * @returns {Promise} - 返回接单结果，状态变更为ongoing
 */
export function acceptErrand(data) {
  return request.post('/errands/accept', data)
}

/**
 * 确认完成
 * @param {object} data - 完成数据
 * @param {string} data.id - 订单ID
 * @returns {Promise} - 返回确认结果，状态变更为completed
 */
export function finishErrand(data) {
  return request.post('/errands/finish', data)
}

/**
 * 取消任务
 * @param {object} data - 取消数据
 * @param {string} data.id - 订单ID
 * @param {string} data.cancel_reason - 取消原因
 * @returns {Promise} - 返回取消结果
 */
export function cancelErrand(data) {
  return request.post('/errands/cancel', data)
}

/**
 * 我发布的
 * @param {object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.size - 每页数量
 * @param {number} [params.status] - 状态(可选)
 * @returns {Promise} - 返回我发布的订单列表
 */
export function getMyPublishErrand(params) {
  return request.get('/errands/my-publish', params)
}

/**
 * 我承接的
 * @param {object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.size - 每页数量
 * @param {number} [params.status] - 状态(可选)
 * @returns {Promise} - 返回我承接的订单列表
 */
export function getMyRunErrand(params) {
  return request.get('/errands/my-run', params)
}

/**
 * 评价跑腿员
 * @param {object} data - 评价信息
 * @param {string} data.errandId - 跑腿订单ID（必填）
 * @param {number} data.score - 评分，1-5（必填）
 * @param {string} [data.comment] - 评价内容（可选）
 * @returns {Promise} - 返回评价结果
 */
export function rateErrand(data) {
  return request.post('/api/errands/rate', data)
}

