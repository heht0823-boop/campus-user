import request from "@/utils/request";

/**
 * 点赞/取消点赞
 * @param {object} data - 点赞数据
 * @param {string} data.target_id - 目标ID
 * @param {number} data.target_type - 目标类型(1 失物 / 3 二手 / 4 评论)
 * @returns {Promise} - 返回点赞状态和最新点赞数
 */
export function like(data) {
  return request.post("/common/like", data);
}

/**
 * 收藏/取消收藏
 * @param {object} data - 收藏数据
 * @param {string} data.target_id - 目标ID
 * @param {number} data.target_type - 目标类型(1 失物 / 3 二手)
 * @returns {Promise} - 返回收藏状态和最新收藏数
 */
export function collect(data) {
  return request.post("/common/collect", data);
}

/**
 * 发布评论
 * @param {object} data - 评论数据
 * @param {string} data.target_id - 目标ID
 * @param {number} data.target_type - 目标类型(1/2/3)
 * @param {string} data.content - 评论内容
 * @param {string} [data.parent_id] - 父评论ID(可选)
 * @param {string} [data.root_id] - 根评论ID(可选)
 * @returns {Promise} - 返回评论结果
 */
export function addComment(data) {
  return request.post("/common/comment/add", data);
}

/**
 * 获取评论列表
 * @param {object} params - 查询参数
 * @param {string} params.target_id - 目标ID
 * @param {number} params.target_type - 目标类型
 * @param {number} params.page - 页码
 * @param {number} params.size - 每页数量
 * @returns {Promise} - 返回评论列表
 */
export function getCommentList(params) {
  return request.get("/common/comment/list", params);
}

/**
 * 删除评论
 * @param {object} data - 删除数据
 * @param {string} data.id - 评论ID
 * @returns {Promise} - 返回删除结果
 */
export function deleteComment(data) {
  return request.post("/common/comment/delete", data);
}

/**
 * 举报违规商品
 * @param {object} data - 举报信息
 * @param {string} data.target_id - 目标ID
 * @param {number} data.target_type - 目标类型
 * @param {string} data.reason - 举报原因
 * @returns {Promise} - 返回举报结果
 */
export function reportItem(data) {
  return request.post("/api/items/report", data);
}
