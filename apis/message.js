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
