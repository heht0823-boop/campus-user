import request from "@/utils/request";

/**
 * 获取成绩概览。
 * @returns {Promise<{personalData:Object,recentScores:Array}>} 绩点概览与近期成绩。
 */
export function getScoreCheck() {
  return request.get("/scores/check");
}

/**
 * 获取成绩分页列表。
 * @param {Object} [params] 查询参数。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 成绩分页。
 */
export function getScores(params = {}) {
  return request.get("/scores", params);
}

/**
 * 获取成绩详情。
 * @param {number|string} id 成绩 ID，必填。
 * @returns {Promise<Object>} 成绩详情。
 */
export function getScoreDetail(id) {
  return request.get(`/scores/${id}`);
}
