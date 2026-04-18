import request from "@/utils/request";

/**
 * 消息列表
 * @param {object} params - 查询参数
 * @param {number} [params.page] - 页码
 * @param {string} [params.type] - 消息类型
 * @returns {Promise} - 返回消息列表
 */
export function getMessageList(params) {
  return request.get("/messages/list", params);
}

/**
 * 全部标为已读
 * @returns {Promise} - 返回标记结果，所有消息is_read设为1
 */
export function readAllMessage() {
  return request.put("/messages/read-all");
}

/**
 * 未读数量
 * @returns {Promise} - 返回未读消息总数
 */
export function getMessageUnreadCount() {
  return request.get("/messages/unread-count");
}

/**
 * 获取消息详情
 * @param {string} id - 消息ID
 * @returns {Promise} - 返回消息详情
 */
export function getMessageDetail(id) {
  return request.get(`/messages/${id}`);
}

/**
 * 获取消息通知设置
 * @returns {Promise} - 返回通知设置
 */
export function getNotificationSettings() {
  return request.get("/api/messages/settings");
}

/**
 * 更新消息通知设置
 * @param {object} data - 设置信息
 * @param {boolean} [data.comment] - 是否接收评论通知（可选）
 * @param {boolean} [data.like] - 是否接收点赞通知（可选）
 * @param {boolean} [data.errand] - 是否接收跑腿通知（可选）
 * @param {boolean} [data.secondhand] - 是否接收二手交易通知（可选）
 * @param {boolean} [data.system] - 是否接收系统通知（可选）
 * @returns {Promise} - 返回更新结果
 */
export function updateNotificationSettings(data) {
  return request.post("/api/messages/settings", data);
}
