import { normalizeAiResult } from "@/utils/aiRoute";
import { baseURL } from "@/utils/config";
import { handleAuthExpired } from "@/utils/request";

const AI_TIMEOUT = 60000;

/**
 * 移除模型可能包裹在响应外层的 Markdown 代码块。
 * @param {string} text 原始文本。
 * @returns {string} 可尝试 JSON.parse 的文本。
 */
function stripCodeFences(text) {
  if (typeof text !== "string") return text;
  return text
    .replace(/```json\s*/gi, "")
    .replace(/```\s*/g, "")
    .trim();
}

/**
 * 解析 AI 响应，兼容纯对象、JSON 字符串和代码块字符串。
 * @param {string|Object} raw 原始响应。
 * @returns {Object|null} 解析后的对象。
 */
function parseAiJson(raw) {
  try {
    if (typeof raw === "string") return JSON.parse(stripCodeFences(raw));
    if (raw && typeof raw === "object") return raw;
  } catch (e) {}
  return null;
}

/**
 * 普通 AI POST 请求封装。
 * @param {string} url 接口路径。
 * @param {Object} data 请求体。
 * @param {Object} options 请求配置。
 * @returns {Promise<Object>} 标准 AI 响应。
 */
function requestRaw(url, data = {}, options = {}) {
  return new Promise((resolve, reject) => {
    const shouldShowLoading = !options.hideLoading;
    if (shouldShowLoading) {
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
        if (shouldShowLoading) {
          uni.hideLoading();
        }
        if (response.statusCode < 200 || response.statusCode >= 300) {
          const error = response.data || response;
          if (response.statusCode === 401) {
            handleAuthExpired();
            return reject(error);
          }
          uni.showToast({
            title: error?.reply || error?.msg || "AI 助手暂时不可用",
            icon: "none",
          });
          reject(error);
          return;
        }
        const body = response.data;
        const parsed = parseAiJson(body);
        if (parsed) {
          resolve(normalizeAiResult(parsed));
        } else if (typeof body === "string") {
          resolve(normalizeAiResult({ reply: body }));
        } else {
          resolve(normalizeAiResult(body || {}));
        }
      },
      fail(error) {
        if (shouldShowLoading) {
          uni.hideLoading();
        }
        const msg = error?.errMsg || "AI 请求异常";
        uni.showToast({ title: msg, icon: "none" });
        reject(error);
      },
    });
  });
}

/**
 * AI 对话（搜索页使用）。
 * 后端返回完整 JSON → 路由+图标二次校验后返回。
 */
export function chatWithAi(data, options = {}) {
  return requestRaw("/ai/chat", data, options);
}

/**
 * AI 流式对话（聊天页打字机）。
 *
 * SSE 协议：
 *   data: <字符>    → 逐字追加到聊天气泡
 *   data: [META]     → 下一行为 JSON（route + suggestions + resources）
 *   data: [DONE]      → 结束流，resolve 完整结果
 *
 * onMessage(chunk, fullText) 每收到一字触发一次。
 * resolve 时返回 normalizeAiResult(reply + meta 合并的完整对象)。
 */
export function streamChatWithAi(data, options = {}) {
  return new Promise((resolve, reject) => {
    const token = uni.getStorageSync("token");
    let fullText = "";
    let metaRaw = "";
    let phase = "text";
    let resolved = false;
    let streamBuffer = "";
    const shouldShowLoading = !options.hideLoading;

    // safeResolve/safeReject 保证流式请求只结算一次，避免超时和成功回调竞态。
    const safeResolve = (result) => {
      if (resolved) return;
      resolved = true;
      clearTimeout(timeoutId);
      if (shouldShowLoading) {
        uni.hideLoading();
      }
      resolve(normalizeAiResult(result));
    };

    const safeReject = (error) => {
      if (resolved) return;
      resolved = true;
      clearTimeout(timeoutId);
      if (shouldShowLoading) {
        uni.hideLoading();
      }
      const msg =
        error && typeof error === "object"
          ? error.errMsg || error.msg || error.message || "AI 请求异常"
          : "AI 请求异常";
      uni.showToast({ title: msg, icon: "none" });
      reject(error);
    };

    const timeoutId = setTimeout(() => {
      if (fullText) {
        const meta = parseAiJson(metaRaw);
        safeResolve({
          reply: fullText,
          ...(meta || {}),
        });
      } else {
        safeReject(new Error("AI 响应超时，请稍后再试"));
      }
    }, options.timeout || AI_TIMEOUT);

    if (shouldShowLoading) {
      uni.showLoading({ title: "AI 思考中...", mask: true });
    }

    let chunksReceived = false;

    const requestTask = uni.request({
      url: baseURL + "/ai/stream-chat",
      method: "POST",
      data,
      timeout: options.timeout || AI_TIMEOUT,
      enableChunked: true,
      responseType: "text",
      header: {
        "Content-Type": "application/json",
        Accept: "text/event-stream",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.header,
      },
      success(response) {
        if (resolved) return;
        if (response.statusCode < 200 || response.statusCode >= 300) {
          if (response.statusCode === 401) handleAuthExpired();
          safeReject(response.data || response);
          return;
        }
        if (chunksReceived) return;

        const body = response.data;
        const parsed = parseAiJson(body);
        if (parsed) {
          safeResolve(parsed);
          return;
        }
        safeResolve({
          reply:
            typeof body === "string"
              ? body
              : body?.reply || body?.content || "",
        });
      },
      fail: safeReject,
    });
    if (requestTask?.onChunkReceived) {
      requestTask.onChunkReceived((response) => {
        chunksReceived = true;

        streamBuffer += String(decodeChunk(response.data));
        streamBuffer = drainSseBuffer(streamBuffer, handleSseEvent);
      });
    }

    function handleSseEvent(eventText) {
      const payload = readSsePayload(eventText);
      if (!payload) return;

      if (payload === "[DONE]") {
        const meta = parseAiJson(metaRaw);
        safeResolve({
          reply: fullText,
          ...(meta || {}),
        });
        return;
      }

      if (payload === "[META]") {
        phase = "meta";
        return;
      }

      if (phase === "meta") {
        metaRaw = payload;
        phase = "text";
        return;
      }

      const parsedPayload = parseAiJson(payload);
      const text =
        parsedPayload?.type === "text" ? parsedPayload.content || "" : payload;

      if (text) {
        fullText += text;
        options.onMessage?.(text, fullText);
      }
    }
  });
}

/**
 * 按 SSE 空行边界处理完整事件，保留未完成的半截分片。
 * @param {string} buffer 当前缓冲文本。
 * @param {(eventText:string) => void} onEvent 事件处理器。
 * @returns {string} 剩余未完成文本。
 */
function drainSseBuffer(buffer, onEvent) {
  let rest = buffer;
  while (rest) {
    const lfIndex = rest.indexOf("\n\n");
    const crlfIndex = rest.indexOf("\r\n\r\n");
    const candidates = [lfIndex, crlfIndex].filter((i) => i >= 0);
    if (!candidates.length) break;

    const boundary = Math.min(...candidates);
    const separatorLength = rest.startsWith("\r\n\r\n", boundary) ? 4 : 2;
    const eventText = rest.slice(0, boundary);
    rest = rest.slice(boundary + separatorLength);
    onEvent(eventText);
  }
  return rest;
}

/**
 * 读取 SSE event 中的 data payload，兼容旧后端的裸 JSON meta 行。
 * @param {string} eventText 单个 SSE event 文本。
 * @returns {string} payload。
 */
function readSsePayload(eventText) {
  const dataLines = [];
  const rawLines = String(eventText).split(/\r?\n/);
  rawLines.forEach((line) => {
    if (line.startsWith("data:")) {
      dataLines.push(line.slice(5).replace(/^ /, ""));
    }
  });

  if (dataLines.length) return dataLines.join("\n");
  return rawLines.join("\n").trim();
}

/**
 * 将小程序分片响应转换为字符串。
 * @param {string|ArrayBuffer} chunk 原始分片。
 * @returns {string} UTF-8 文本。
 */
function decodeChunk(chunk) {
  if (typeof chunk === "string") return chunk;
  if (typeof TextDecoder !== "undefined")
    return new TextDecoder("utf-8").decode(chunk);
  return String.fromCharCode.apply(null, new Uint8Array(chunk));
}
