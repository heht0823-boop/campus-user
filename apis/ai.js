import { normalizeAiResult } from "@/utils/aiRoute";

const baseURL = "http://localhost:3000/api";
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
        uni.hideLoading();
        const msg = error?.errMsg || "AI 请求异常";
        uni.showToast({ title: msg, icon: "none" });
        reject(error);
      },
    });
  });
}

/**
 * AI 对话（普通，短文本场景）。
 * 后端返回完整 JSON → 前端路由+图标二次校验后返回。
 */
export function chatWithAi(data, options = {}) {
  return requestRaw("/ai/chat", data, options);
}

/**
 * AI 流式对话（长文本 + 打字机效果）。
 *
 * 后端 SSE 逐字推送 reply 文本，最后发送 [DONE] 标记。
 * 兼容 DeepSeek SSE 格式（choices[0].delta.content）。
 *
 * options.onMessage(chunk, fullText) 逐字回调供打字机渲染。
 * resolve 时返回带校验的完整结构化结果（reply 为 fullText）。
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
      resolve(normalizeAiResult(result));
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
          const body = response.data;
          const parsed = parseAiJson(body);
          if (parsed) {
            safeResolve(parsed);
          } else {
            safeResolve({
              reply:
                typeof body === "string"
                  ? body
                  : body?.reply || body?.content || fullText || "",
            });
          }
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
            const parsed = parseAiJson(fullText);
            if (parsed) {
              safeResolve(parsed);
            } else {
              safeResolve({ reply: fullText });
            }
            return;
          }
          let content = "";
          try {
            const json = JSON.parse(text);
            content =
              json.choices?.[0]?.delta?.content ||
              json.choices?.[0]?.message?.content ||
              json.content ||
              json.reply ||
              json.text ||
              "";
          } catch {
            if (!/^\s*[\[\{]/.test(text)) {
              content = text;
            }
          }
          if (content) {
            fullText += content;
            options.onMessage?.(content, fullText);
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
