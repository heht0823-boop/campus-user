import request from "@/utils/request";

/**
 * 获取学生考试安排。
 * @param {Object} [params] 查询参数。
 * @param {"all"|"upcoming"|"ended"} [params.filterType] 筛选类型。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 考试分页。
 */
export function getExams(params = {}) {
  return request.get("/exams", params);
}

/**
 * 获取考试详情。
 * @param {number|string} id 考试 ID，必填。
 * @returns {Promise<Object>} 考试详情。
 */
export function getExamDetail(id) {
  return request.get(`/exams/${id}`);
}
