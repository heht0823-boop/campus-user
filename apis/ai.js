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
