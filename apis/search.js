import request from "@/utils/request";

/**
 * 全局搜索。
 * @param {Object} params 查询参数。
 * @param {string} params.keyword 搜索关键词，必填。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 混合搜索分页。
 */
export function searchAll(params) {
  return request.get("/search", params);
}

/**
 * 搜索输入建议。
 * @param {Object} params 查询参数。
 * @param {string} params.keyword 搜索关键词，必填。
 * @returns {Promise<{list:Array,keyword:string}>} 建议列表。
 */
export function getSearchSuggestions(params) {
  return request.get("/search/suggestions", params, { hideLoading: true });
}
