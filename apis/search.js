import request from '@/utils/request'

/**
 * 全局搜索
 * @param {object} params - 查询参数
 * @param {string} params.keyword - 搜索关键词
 * @param {string} [params.type] - 搜索类型，限定模块
 * @returns {Promise} - 返回跨模块搜索结果
 */
export function globalSearch(params) {
  return request.get('/search', params)
}
