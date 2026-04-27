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
