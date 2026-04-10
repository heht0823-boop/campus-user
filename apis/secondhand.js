import request from '@/utils/request'

/**
 * 发布二手商品
 * @param {object} data - 商品信息
 * @param {string} data.name - 商品名称
 * @param {number} data.price - 价格
 * @param {string} data.desc_content - 详细描述
 * @param {string} data.cover - 封面图URL
 * @param {Array} [data.images] - 图片URL数组
 * @param {string} [data.category] - 分类(教材/电子等)
 * @param {string} [data.contact_info] - 联系方式
 * @param {number} [data.original_price] - 原价
 * @returns {Promise} - 返回发布结果
 */
export function createSecondhand(data) {
  return request.post('/secondhand/create', data)
}

/**
 * 二手详情
 * @param {string} id - 商品ID
 * @returns {Promise} - 返回商品详情，包含卖家信息
 */
export function getSecondhandDetail(id) {
  return request.get(`/secondhand/${id}`)
}

/**
 * 二手列表
 * @param {object} params - 查询参数
 * @param {string} [params.tab] - 标签(all全部/mine我发布的)
 * @param {number} [params.page] - 页码
 * @returns {Promise} - 返回商品列表
 */
export function getSecondhandList(params) {
  return request.get('/secondhand/list', params)
}

/**
 * 收藏/取消收藏
 * @param {string} id - 商品ID
 * @returns {Promise} - 返回收藏状态
 */
export function collectSecondhand(id) {
  return request.post(`/secondhand/${id}/collect`)
}

/**
 * 修改商品状态
 * @param {string} id - 商品ID
 * @returns {Promise} - 返回状态变更结果
 */
export function updateSecondhandStatus(id) {
  return request.put(`/secondhand/${id}/status`)
}

/**
 * 点赞/取消点赞
 * @param {string} id - 商品ID
 * @returns {Promise} - 返回点赞状态和最新点赞数
 */
export function likeSecondhand(id) {
  return request.post(`/secondhand/${id}/like`)
}
