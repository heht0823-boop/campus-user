import { normalizeAiResult } from "@/utils/aiRoute";

const baseURL = "https://localhost:3000/api";
const AI_TIMEOUT = 60000;

function stripCodeFences(text) {
  if (typeof text !== "string") return text;
  return text
    .replace(/```json\s*/gi, "")
    .replace(/```\s*/g, "")
    .trim();
}

function parseAiJson(raw) {
  try {
    if (typeof raw === "string") return JSON.parse(stripCodeFences(raw));
    if (raw && typeof raw === "object") return raw;
  } catch (e) {}
  return null;
}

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
    const shouldShowLoading = !options.hideLoading;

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

        const lines = String(decodeChunk(response.data))
          .split(/\r?\n/)
          .filter(Boolean);

        lines.forEach((line) => {
          if (!line.startsWith("data: ")) return;

          const payload = line.slice(6);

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

          if (payload) {
            fullText += payload;
            options.onMessage?.(payload, fullText);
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
