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
 * 全部消息标记已读。
 * @returns {Promise<{updatedCount:number,success:boolean}>} 操作结果。
 */
export function readAllMessages() {
  return request.put("/messages/read-all");
}
