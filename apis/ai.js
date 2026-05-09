const baseURL = "http://localhost:3000/api";
const AI_TIMEOUT = 60000;

function requestRaw(url, data = {}, options = {}) {
  return new Promise((resolve, reject) => {
    if (!options.hideLoading) {
      uni.showLoading({ title: "AI 思考中...", mask: true });
    }

    const token = uni.getStorageSync("token");
    uni.request({
      url: baseURL + url,
      method: "POST",
      timeout: options.timeout || AI_TIMEOUT,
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
          uni.showToast({
            title: error?.reply || error?.msg || "AI 助手暂时不可用",
            icon: "none",
          });
          reject(error);
          return;
        }
        resolve(response.data);
      },
      fail(error) {
        uni.hideLoading();
        const msg = error?.errMsg || "AI 请求异常";
        uni.showToast({ title: msg, icon: "none" });
        reject(error);
      },
    });
  });
}

/**
 * AI 对话。后端已切换为 DeepSeek 云端大模型，接口格式保持一致。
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
 * AI 流式对话。支持 DeepSeek SSE 格式（choices[0].delta.content）。
 * 通过 onMessage 回调逐字推送，完成后 resolve 完整文本。
 */
export function streamChatWithAi(data, options = {}) {
  return new Promise((resolve, reject) => {
    const token = uni.getStorageSync("token");
    let fullText = "";
    let resolved = false;

    const safeResolve = (result) => {
      if (resolved) return;
      resolved = true;
      clearTimeout(timeoutId);
      uni.hideLoading();
      resolve(result);
    };

    const safeReject = (error) => {
      if (resolved) return;
      resolved = true;
      clearTimeout(timeoutId);
      uni.hideLoading();
      const msg =
        error && typeof error === "object"
          ? error.errMsg || error.msg || error.message || "AI 请求异常"
          : "AI 请求异常";
      uni.showToast({ title: msg, icon: "none" });
      reject(error);
    };

    const timeoutId = setTimeout(() => {
      if (fullText) {
        safeResolve({ reply: fullText });
      } else {
        safeReject(new Error("AI 响应超时，请稍后再试"));
      }
    }, options.timeout || AI_TIMEOUT);

    if (!options.hideLoading) {
      uni.showLoading({ title: "AI 思考中...", mask: true });
    }

    const requestTask = uni.request({
      url: baseURL + "/ai/stream-chat",
      method: "POST",
      data,
      timeout: options.timeout || AI_TIMEOUT,
      enableChunked: true,
      header: {
        "Content-Type": "application/json",
        Accept: "text/event-stream",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.header,
      },
      success(response) {
        if (response.statusCode < 200 || response.statusCode >= 300) {
          safeReject(response.data || response);
          return;
        }
        if (!requestTask?.onChunkReceived) {
          const reply =
            response.data?.reply ||
            response.data?.content ||
            response.data?.choices?.[0]?.message?.content ||
            fullText ||
            "";
          safeResolve({ reply });
        }
      },
      fail: safeReject,
    });

    if (requestTask?.onChunkReceived) {
      requestTask.onChunkReceived((response) => {
        const chunk = decodeChunk(response.data);
        const texts = parseSseChunk(chunk);
        texts.forEach((text) => {
          if (text === "[DONE]") {
            safeResolve({ reply: fullText });
            return;
          }
          try {
            const json = JSON.parse(text);
            const content =
              json.choices?.[0]?.delta?.content ||
              json.content ||
              json.reply ||
              "";
            if (content) {
              fullText += content;
              options.onMessage?.(content, fullText);
            }
          } catch {
            fullText += text;
            options.onMessage?.(text, fullText);
          }
        });
      });
    }
  });
}

function decodeChunk(chunk) {
  if (typeof chunk === "string") return chunk;
  if (typeof TextDecoder !== "undefined")
    return new TextDecoder("utf-8").decode(chunk);
  return String.fromCharCode.apply(null, new Uint8Array(chunk));
}

function parseSseChunk(chunk) {
  return String(chunk || "")
    .split(/\r?\n/)
    .filter((line) => line.startsWith("data:"))
    .map((line) => line.replace(/^data:\s?/, ""))
    .filter((line) => line && line !== "[DONE]");
}
