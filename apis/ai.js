import request from "@/utils/request";

/**
 * AI 对话。
 * @param {Object} data 请求体。
 * @param {string} data.query 问题内容，必填。
 * @param {Object} [data.route] 前端期望跳转信息。
 * @returns {Promise<{reply:string,route:Object}>} AI 回复与跳转建议。
 */
export function chatWithAi(data) {
  return request.post("/ai/chat", data);
}

/**
 * AI 流式对话。
 * @param {Object} data 请求体。
 * @param {string} data.query 问题内容，必填。
 * @param {Object} [options] 流式回调配置。
 * @param {(chunk:string, fullText:string)=>void} [options.onMessage] 每次收到内容片段触发。
 * @returns {Promise<{reply:string}>} 完整回复。
 */
export function streamChatWithAi(data, options = {}) {
  return request.stream("/ai/stream-chat", data, options);
}
