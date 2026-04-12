import request from "@/utils/request";

/**
 * 综合流
 * @param {object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.size - 每页数量
 * @param {string} [params.type] - 类型(all/lostfound/secondhand/errands)
 * @returns {Promise} - 返回综合流数据
 */
export function getCombineList(params) {
  return request.get("/home/combine-list", params);
}

/**
 * 我的全部
 * @returns {Promise} - 返回我的发布、跑腿、收藏汇总
 */
export function getMyAll() {
  return request.get("/home/user/my-all");
}
