import request from "@/utils/request";

/**
 * 获取消息列表。
 * @param {Object} [params] 查询参数。
 * @param {"all"|"system"|"order"|"互动"} [params.msgType] 消息类型。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 消息分页。
 */
export function getMessages(params = {}) {
  return request.get("/messages", params);
}

/**
 * 获取未读消息摘要，供首页角标和轻量轮询使用。
 * @returns {Promise<{unreadTotal:number,unreadByType:Object}>} 未读统计。
 */
export function getUnreadSummary() {
  return request.get("/messages/unread-summary", {}, { hideLoading: true });
}

/**
 * 获取消息详情，后端会自动标记为已读。
 * @param {number|string} id 消息 ID，必填。
 * @returns {Promise<Object>} 消息详情。
 */
export function getMessageDetail(id) {
  return request.get(`/messages/${id}`);
}

/**
 * 标记单条消息已读。
 * @param {number|string} id 消息 ID，必填。
 * @returns {Promise<{id:number,isRead:number,success:boolean}>} 操作结果。
 */
export function readMessage(id) {
  return request.put(`/messages/${id}/read`);
}

/**
 * 全部消息标记已读。
 * @returns {Promise<{updatedCount:number,success:boolean}>} 操作结果。
 */
export function readAllMessages() {
  return request.put("/messages/read-all");
}
