import request from "@/utils/request";

/**
 * 发布失物招领
 * @param {object} data - 失物招领信息
 * @param {number} data.type - 类型(0捡到/1丢失)
 * @param {string} data.title - 标题
 * @param {string} data.place - 地点
 * @param {string} data.desc_content - 详细描述
 * @param {string} data.contact - 联系方式
 * @param {Array} [data.images] - 图片URL数组
 * @param {number} [data.reward_price] - 悬赏金额
 * @param {string} [data.lost_found_time] - 丢失/捡到时间
 * @returns {Promise} - 返回发布结果
 */
export function createLostFound(data) {
  return request.post("/lost-found/create", data);
}

/**
 * 失物招领列表
 * @param {object} params - 查询参数
 * @param {string} [params.tab] - 标签(found招领/lost寻物)
 * @param {number} [params.type] - 类型(0捡到/1丢失)
 * @param {number} [params.page] - 页码
 * @returns {Promise} - 返回失物招领列表
 */
export function getLostFoundList(params) {
  return request.get("/lost-found/list", params);
}

/**
 * 失物招领详情
 * @param {string} id - 失物招领ID
 * @returns {Promise} - 返回失物招领详情，包含评论列表
 */
export function getLostFoundDetail(id) {
  return request.get(`/lost-found/${id}`);
}

/**
 * 发表评论
 * @param {string} id - 失物招领ID
 * @param {object} data - 评论数据
 * @param {string} data.content - 评论内容
 * @param {string} [data.parentId] - 父评论ID(回复评论时使用)
 * @returns {Promise} - 返回评论结果
 */
export function commentLostFound(id, data) {
  return request.post(`/lost-found/${id}/comment`, data);
}

/**
 * 点赞/取消点赞
 * @param {string} id - 失物招领ID
 * @returns {Promise} - 返回点赞状态和最新点赞数
 */
export function likeLostFound(id) {
  return request.post(`/lost-found/${id}/like`);
}

/**
 * 收藏/取消收藏
 * @param {string} id - 失物招领ID
 * @returns {Promise} - 返回收藏状态
 */
export function collectLostFound(id) {
  return request.post(`/lost-found/${id}/collect`);
}

/**
 * 关闭失物招领
 * @param {string} id - 失物招领ID
 * @returns {Promise} - 返回关闭结果
 */
export function closeLostFound(id) {
  return request.put(`/lost-found/${id}/close`);
}

/**
 * 删除失物招领
 * @param {string} id - 失物招领ID
 * @returns {Promise} - 返回删除结果
 */
export function deleteLostFound(id) {
  return request.delete(`/lost-found/${id}`);
}
