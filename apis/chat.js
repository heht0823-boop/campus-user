import request from "@/utils/request";

/**
 * 创建或获取聊天会话。
 * @param {Object} data 请求体。
 * @param {number} data.targetUserId 对方用户 ID，必填。
 * @returns {Promise<{sessionId:number,userId1:number,userId2:number,lastMessage:string|null,lastMessageTime:string|null,createTime:string}>} 会话信息。
 */
export function createChatSession(data) {
  return request.post("/chats/sessions", data);
}

/**
 * 获取聊天会话列表。
 * @param {Object} [params] 查询参数。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 会话分页。
 */
export function getChatSessions(params = {}) {
  return request.get("/chats/sessions", params);
}

/**
 * 获取会话消息列表。
 * @param {number|string} sessionId 会话 ID，必填。
 * @param {Object} [params] 查询参数。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 消息分页。
 */
export function getChatSessionMessages(sessionId, params = {}) {
  return request.get(`/chats/sessions/${sessionId}/messages`, params);
}

/**
 * 标记会话消息已读。
 * @param {number|string} sessionId 会话 ID，必填。
 * @returns {Promise<Object>} 已读结果。
 */
export function readChatSession(sessionId) {
  return request.put(`/chats/sessions/${sessionId}/read`);
}

/**
 * 发送聊天消息。
 * @param {Object} data 请求体。
 * @param {number} data.sessionId 会话 ID，必填。
 * @param {number} data.msgType 消息类型：1文字 2图片 3语音 4文件，必填。
 * @param {string} [data.content] 文本内容。
 * @param {number} [data.voiceDuration] 语音时长，单位秒。
 * @returns {Promise<Object>} 消息记录。
 */
export function sendChatMessage(data) {
  return request.post("/chats/messages", data);
}

/**
 * 撤回聊天消息。
 * @param {Object} data 请求体。
 * @param {number} data.msgId 消息 ID，必填。
 * @returns {Promise<{msgId:number,status:number,message:string}>} 撤回结果。
 */
export function recallChatMessage(data) {
  return request.put("/chats/messages/recall", data);
}

/**
 * 删除聊天会话。
 * @param {number|string} sessionId 会话 ID，必填。
 * @returns {Promise<{success:boolean,message:string}>} 删除结果。
 */
export function deleteChatSession(sessionId) {
  return request.delete(`/chats/sessions/${sessionId}`);
}
