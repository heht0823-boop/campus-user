import request from "@/utils/request";

/**
 * 发布反馈
 * @param {object} data - 反馈信息
 * @param {string} data.title - 标题
 * @param {string} data.content - 内容
 * @param {Array} [data.images] - 图片URL数组
 * @param {string} [data.category] - 分类(facility/food/network等)
 * @returns {Promise} - 返回发布结果
 */
export function createFeedback(data) {
  return request.post("/feedback/create", data);
}

/**
 * 反馈列表
 * @param {object} params - 查询参数
 * @param {number} [params.page] - 页码
 * @param {string} [params.status] - 状态
 * @returns {Promise} - 返回反馈列表及处理进度
 */
export function getFeedbackList(params) {
  return request.get("/feedback/list", params);
}

/**
 * 反馈详情
 * @param {string} id - 反馈ID
 * @returns {Promise} - 返回反馈详情，包含管理员回复内容
 */
export function getFeedbackDetail(id) {
  return request.get(`/feedback/${id}`);
}

/**
 * 评价处理结果
 * @param {string} id - 反馈ID
 * @param {object} data - 评价数据
 * @param {number} data.satisfaction - 满意度(1-5星)
 * @returns {Promise} - 返回评价结果
 */
export function rateFeedback(id, data) {
  return request.post(`/feedback/${id}/rate`, data);
}
