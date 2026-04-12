import request from '@/utils/request'

/**
 * 发布二手商品
 * @param {object} data - 商品信息
 * @param {string} data.name - 商品名称
 * @param {string} data.cover - 封面图URL
 * @param {Array} data.images - 图片URL数组
 * @param {number} data.price - 价格
 * @param {number} [data.original_price] - 原价(可选)
 * @param {string} data.desc_content - 详细描述
 * @param {string} [data.category] - 分类(可选)
 * @param {string} [data.contact_info] - 联系方式(可选)
 * @returns {Promise} - 返回发布结果
 */
export function publishSecondhand(data) {
  return request.post('/secondhand/publish', data)
}

/**
 * 编辑二手商品
 * @param {object} data - 商品信息
 * @param {string} data.id - 商品ID
 * @param {string} [data.name] - 商品名称(可选)
 * @param {string} [data.cover] - 封面图URL(可选)
 * @param {Array} [data.images] - 图片URL数组(可选)
 * @param {number} [data.price] - 价格(可选)
 * @param {number} [data.original_price] - 原价(可选)
 * @param {string} [data.desc_content] - 详细描述(可选)
 * @param {string} [data.category] - 分类(可选)
 * @param {string} [data.contact_info] - 联系方式(可选)
 * @returns {Promise} - 返回编辑结果
 */
export function updateSecondhand(data) {
  return request.post('/secondhand/update', data)
}

/**
 * 二手商品列表
 * @param {object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.size - 每页数量
 * @param {string} [params.category] - 分类(可选)
 * @param {number} [params.status] - 状态(可选)
 * @param {string} [params.keyword] - 关键词(可选)
 * @param {number} [params.price_min] - 最低价格(可选)
 * @param {number} [params.price_max] - 最高价格(可选)
 * @returns {Promise} - 返回商品列表
 */
export function getSecondhandList(params) {
  return request.get('/secondhand/list', params)
}

/**
 * 二手商品详情
 * @param {string} id - 商品ID
 * @returns {Promise} - 返回商品详情，包含卖家信息
 */
export function getSecondhandDetail(id) {
  return request.get(`/secondhand/detail/${id}`)
}

/**
 * 标记商品售出
 * @param {object} data - 售出数据
 * @param {string} data.id - 商品ID
 * @param {string} [data.buyer_id] - 买家ID(可选)
 * @returns {Promise} - 返回标记结果
 */
export function markSecondhandSold(data) {
  return request.post('/secondhand/sold', data)
}

/**
 * 下架商品
 * @param {object} data - 下架数据
 * @param {string} data.id - 商品ID
 * @returns {Promise} - 返回下架结果
 */
export function offShelfSecondhand(data) {
  return request.post('/secondhand/off-shelf', data)
}

/**
 * 我的发布
 * @param {object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.size - 每页数量
 * @param {number} [params.status] - 状态(可选)
 * @returns {Promise} - 返回我的发布列表
 */
export function getMyPublishSecondhand(params) {
  return request.get('/secondhand/my-publish', params)
}

/**
 * 我的收藏
 * @param {object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.size - 每页数量
 * @returns {Promise} - 返回我的收藏列表
 */
export function getMyCollectSecondhand(params) {
  return request.get('/secondhand/my-collect', params)
}

