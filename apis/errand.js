import request from '@/utils/request'

/**
 * 发布跑腿订单
 * @param {object} data - 订单信息
 * @param {string} data.title - 订单标题
 * @param {string} data.content - 订单内容
 * @param {string} data.errand_type - 跑腿类型(代取/代买/代办/其他)
 * @param {string} data.address - 地址
 * @param {number} data.price - 价格
 * @param {string} [data.remark] - 备注
 * @param {string} [data.deadline] - 截止时间
 * @returns {Promise} - 返回发布结果
 */
export function createErrand(data) {
  return request.post('/errands/create', data)
}

/**
 * 跑腿订单列表
 * @param {object} params - 查询参数
 * @param {string} [params.tab] - 标签(all全部/mine我发布的/my-tasks我接单的)
 * @param {number} [params.page] - 页码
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
  return request.get(`/errands/${id}`)
}

/**
 * 接单
 * @param {string} id - 订单ID
 * @returns {Promise} - 返回接单结果，状态变更为ongoing
 */
export function acceptErrand(id) {
  return request.post(`/errands/${id}/accept`)
}

/**
 * 确认完成
 * @param {string} id - 订单ID
 * @returns {Promise} - 返回确认结果，状态变更为completed
 */
export function completeErrand(id) {
  return request.post(`/errands/${id}/complete`)
}

/**
 * 取消订单
 * @param {string} id - 订单ID
 * @param {object} data - 取消原因
 * @param {string} data.reason - 取消原因
 * @returns {Promise} - 返回取消结果
 */
export function cancelErrand(id, data) {
  return request.post(`/errands/${id}/cancel`, data)
}
