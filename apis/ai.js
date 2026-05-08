import mockServer from "@/data/mock/mockServer";

const baseURL = "http://localhost:3000/api";

function requestRaw(url, data = {}, options = {}) {
  return new Promise((resolve, reject) => {
    const mockResponse = mockServer.request({ url, method: "POST", data });
    if (mockResponse) {
      return mockResponse.then(resolve);
    }

    if (!options.hideLoading) {
      uni.showLoading({ title: "思考中...", mask: true });
    }

    const token = uni.getStorageSync("token");
    uni.request({
      url: baseURL + url,
      method: "POST",
      timeout: options.timeout || 30000,
      data,
      header: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.header,
      },
      success(response) {
        uni.hideLoading();
        if (response.statusCode < 200 || response.statusCode >= 300) {
          const error = response.data || response;
          uni.showToast({ title: error?.reply || error?.msg || "AI 助手暂时不可用", icon: "none" });
          reject(error);
          return;
        }
        resolve(response.data);
      },
      fail(error) {
        uni.hideLoading();
        uni.showToast({ title: "AI 请求异常", icon: "none" });
        reject(error);
      },
    });
  });
}

/**
 * AI 对话。该接口按文档返回原始结构化 JSON，不经过通用 code/data 包裹。
 * @param {Object} data 请求体。
 * @param {string} data.query 问题内容，必填。
 * @param {string} [data.currentPath] 当前页面路径。
 * @param {Object} [data.userContext] 用户上下文。
 * @param {Array} [data.searchResults] 搜索页 AI 模式传入的搜索结果。
 * @returns {Promise<Object>} AI 回复、路由建议与 UI 提示。
 */
export function chatWithAi(data, options = {}) {
  return requestRaw("/ai/chat", data, options);
}

/**
 * AI 流式对话。
 */
export function streamChatWithAi(data, options = {}) {
  return new Promise((resolve, reject) => {
    const mockText = `MockServer 流式回复：${data.query || "校园服务"}。当前页面数据已由本地 mock 完整填充。`;
    if (mockServer.enabled) {
      options.onMessage?.(mockText, mockText);
      resolve({ reply: mockText });
      return;
    }

    const token = uni.getStorageSync("token");
    let fullText = "";
    const requestTask = uni.request({
      url: baseURL + "/ai/stream-chat",
      method: "POST",
      data,
      timeout: options.timeout || 30000,
      enableChunked: true,
      header: {
        "Content-Type": "application/json",
        Accept: "text/event-stream",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.header,
      },
      success(response) {
        if (response.statusCode < 200 || response.statusCode >= 300) {
          reject(response.data || response);
          return;
        }
        resolve({ reply: fullText });
      },
      fail: reject,
    });

    if (requestTask?.onChunkReceived) {
      requestTask.onChunkReceived((response) => {
        const chunk = decodeChunk(response.data);
        parseSseChunk(chunk).forEach((text) => {
          fullText += text;
          options.onMessage?.(text, fullText);
        });
      });
    }
  });
}

function decodeChunk(chunk) {
  if (typeof chunk === "string") return chunk;
  if (typeof TextDecoder !== "undefined") return new TextDecoder("utf-8").decode(chunk);
  return String.fromCharCode.apply(null, new Uint8Array(chunk));
}

function parseSseChunk(chunk) {
  return String(chunk || "")
    .split(/\r?\n/)
    .filter((line) => line.startsWith("data:"))
    .map((line) => line.replace(/^data:\s?/, ""))
    .filter((line) => line && line !== "[DONE]");
}
