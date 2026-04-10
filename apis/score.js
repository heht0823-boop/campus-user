import request from "@/utils/request";

/**
 * 获取成绩列表
 * @param {object} params - 查询参数
 * @param {string} [params.semester] - 学期，筛选特定学期的成绩
 * @returns {Promise} - 返回成绩列表
 */
export function getScoreList(params) {
  return request.get("/scores/list", params);
}

/**
 * 成绩汇总
 * @returns {Promise} - 返回绩点(GPA)、平均分、排名等汇总数据
 */
export function getScoreSummary() {
  return request.get("/scores/summary");
}
