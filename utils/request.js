// 基础配置
import { baseURL, timeout } from "./config";

// 防重复请求集合
const pendingRequests = new Set();

/**
 * 通用请求方法
 * @param {Object} options - 请求配置
 * @returns {Promise} - 返回请求结果
 */
function request(options) {
  return new Promise((resolve, reject) => {
    // 构建请求配置
    const { url, ...restOptions } = options;
    const config = {
      url: baseURL + url,
      method: restOptions.method || "GET",
      timeout,
      data: restOptions.data || {},
      header: {
        "Content-Type": "application/json",
        ...restOptions.header,
      },
      ...restOptions,
    };

    // 1. 自动携带 Token
    const token = uni.getStorageSync("token");
    if (token && config.authRequired !== false) {
      config.header.Authorization = `Bearer ${token}`;
    }

    // 2. 显示加载动画（可根据接口控制是否显示）
    if (!config.hideLoading) {
      uni.showLoading({
        title: "加载中...",
        mask: true,
      });
    }

    // 3. 防重复提交（可选）
    const requestKey = `${config.method}:${config.url}:${JSON.stringify(config.data || {})}`;
    if (pendingRequests.has(requestKey)) {
      uni.hideLoading();
      return reject("重复请求已拦截");
    }
    pendingRequests.add(requestKey);

    // 发起请求
    uni.request({
      ...config,
      success: (response) => {
        // 移除重复请求标记
        pendingRequests.delete(requestKey);
        uni.hideLoading();

        const res = response.data;
        if (
          response.statusCode &&
          (response.statusCode < 200 || response.statusCode >= 300)
        ) {
          const msg =
            res?.msg ||
            (response.statusCode === 401 && config.authRequired === false
              ? "账号或密码错误"
              : `请求错误 ${response.statusCode}`);
          if (response.statusCode === 401 && config.authRequired !== false) {
            uni.showModal({
              title: "登录已过期",
              content: "请重新登录",
              showCancel: false,
              success: () => {
                uni.clearStorageSync();
                uni.reLaunch({ url: "/pages/login/index" });
              },
            });
            return reject(response);
          }
          uni.showToast({ title: msg, icon: "none", duration: 2500 });
          return reject(res || response);
        }

        // 后端统一成功：code === 200
        if (res?.code === 200) {
          resolve(res.data);
        } else {
          // 业务异常
          uni.showToast({
            title: res.msg || "请求失败",
            icon: "none",
            duration: 2000,
          });
          reject(res);
        }
      },
      fail: (error) => {
        // 清除请求标记
        pendingRequests.delete(requestKey);
        uni.hideLoading();

        let msg = "网络请求异常";

        // 处理 HTTP 状态码
        if (error.statusCode) {
          const { statusCode } = error;

          // 401：Token 过期/未登录 → 跳登录
          if (statusCode === 401 && config.authRequired !== false) {
            uni.showModal({
              title: "登录已过期",
              content: "请重新登录",
              showCancel: false,
              success: () => {
                uni.clearStorageSync();
                uni.reLaunch({ url: "/pages/login/index" });
              },
            });
            return reject(error);
          }

          // 404 / 500 / 其他
          msg = error.data?.msg || `请求错误 ${statusCode}`;
        }

        uni.showToast({
          title: msg,
          icon: "none",
          duration: 2500,
        });
        reject(error);
      },
    });
  });
}

/**
 * 去掉上传表单中的空值，避免后端收到字符串化的 undefined/null。
 * @param {Object} formData 原始表单。
 * @returns {Object} 清洗后的表单。
 */
function compactFormData(formData = {}) {
  return Object.keys(formData).reduce((result, key) => {
    const value = formData[key];
    if (value !== undefined && value !== null) {
      result[key] = value;
    }
    return result;
  }, {});
}

/**
 * 将小程序分片响应转换为字符串。
 * @param {string|ArrayBuffer} chunk 原始分片。
 * @returns {string} UTF-8 文本。
 */
function decodeChunk(chunk) {
  if (typeof chunk === "string") return chunk;
  if (typeof TextDecoder !== "undefined") {
    return new TextDecoder("utf-8").decode(chunk);
  }
  return String.fromCharCode.apply(null, new Uint8Array(chunk));
}

/**
 * 从 SSE data 字段中提取可展示文本。
 * @param {string} raw 原始 data 文本。
 * @returns {string} 当前分片内容。
 */
function pickStreamText(raw) {
  const value = String(raw || "").trim();
  if (!value || value === "[DONE]" || value === "[META]") return "";
  try {
    const json = JSON.parse(value);
    if (json.type && json.type !== "text") return "";
    return (
      json.content || json.delta || json.reply || json.text || json.data || ""
    );
  } catch (error) {
    return value;
  }
}

/**
 * 消费 SSE 分片，保留未结束的数据块给下一次拼接。
 * @param {string} text 当前分片文本。
 * @param {Function} onMessage 消息回调。
 * @param {string} buffer 上一次未消费完的尾部文本。
 * @returns {string} 新的尾部缓存。
 */
function consumeSseChunk(text, onMessage, buffer = "") {
  const nextBuffer = buffer + text;
  const blocks = nextBuffer.split(/\r?\n\r?\n/);
  const rest = blocks.pop() || "";
  blocks.forEach((block) => {
    block
      .split(/\r?\n/)
      .filter((line) => line.startsWith("data:"))
      .forEach((line) => {
        const value = line.replace(/^data:\s?/, "");
        if (value === "[DONE]") return;
        const content = pickStreamText(value);
        if (content) onMessage(content);
      });
  });
  return rest;
}

// ==================== 导出常用请求方法 ====================
export default {
  // GET 请求
  get(url, params = {}, options = {}) {
    return request({
      url,
      method: "GET",
      data: params,
      ...options,
    });
  },

  // POST 请求
  post(url, data = {}, options = {}) {
    return request({
      url,
      method: "POST",
      data,
      ...options,
    });
  },

  // PUT 请求
  put(url, data = {}, options = {}) {
    return request({
      url,
      method: "PUT",
      data,
      ...options,
    });
  },

  // DELETE 请求
  delete(url, params = {}, options = {}) {
    return request({
      url,
      method: "DELETE",
      data: params,
      ...options,
    });
  },

  /**
   * 发起流式 POST 请求，主要用于 AI 对话等逐段返回场景。
   * @param {string} url 接口路径。
   * @param {Object} data 请求体。
   * @param {Object} options 请求配置。
   * @returns {Promise<{reply:string}>} 完整回复文本。
   */
  stream(url, data = {}, options = {}) {
    return new Promise((resolve, reject) => {
      const token = uni.getStorageSync("token");
      let fullText = "";
      let buffer = "";
      let receivedChunk = false;
      const onMessage =
        typeof options.onMessage === "function"
          ? (content) => {
              fullText += content;
              options.onMessage(content, fullText);
            }
          : (content) => {
              fullText += content;
            };

      const requestTask = uni.request({
        url: baseURL + url,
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
        success: (response) => {
          const res = response.data;
          if (
            response.statusCode &&
            (response.statusCode < 200 || response.statusCode >= 300)
          ) {
            const msg = res?.msg || `请求错误 ${response.statusCode}`;
            uni.showToast({ title: msg, icon: "none", duration: 2500 });
            reject(res || response);
            return;
          }
          if (receivedChunk && buffer) {
            const content = pickStreamText(buffer.replace(/^data:\s?/, ""));
            if (content) onMessage(content);
          } else if (!receivedChunk && typeof res === "string") {
            buffer = consumeSseChunk(res, onMessage, buffer);
            if (buffer) {
              const content = pickStreamText(buffer.replace(/^data:\s?/, ""));
              if (content) onMessage(content);
            }
          } else if (!receivedChunk && res?.code === 200) {
            const content = res.data?.reply || res.data?.content || "";
            if (content) onMessage(content);
          }
          options.onDone?.(fullText);
          resolve({ reply: fullText });
        },
        fail: (error) => {
          uni.showToast({ title: "AI 请求异常", icon: "none", duration: 2500 });
          reject(error);
        },
      });

      if (requestTask?.onChunkReceived) {
        requestTask.onChunkReceived((response) => {
          receivedChunk = true;
          buffer = consumeSseChunk(
            decodeChunk(response.data),
            onMessage,
            buffer,
          );
        });
      }
    });
  },

  /**
   * 文件上传，兼容单张 file 与多张 files。
   * @param {string} url 接口路径。
   * @param {Object} formData 表单数据。
   * @param {Object} options 上传配置。
   * @returns {Promise<Object>} 上传结果。
   */
  upload(url, formData, options = {}) {
    return new Promise((resolve, reject) => {
      // 显示加载动画
      if (!options.hideLoading) {
        uni.showLoading({
          title: "上传中...",
          mask: true,
        });
      }

      // 处理单张图片上传
      if (formData.file) {
        const { file, files, ...extraFormData } = formData;
        uni.uploadFile({
          url: baseURL + url,
          method: options.method || "POST",
          filePath: file,
          name: options.fieldName || options.name || "file",
          formData: compactFormData(extraFormData),
          header: {
            Authorization: uni.getStorageSync("token")
              ? `Bearer ${uni.getStorageSync("token")}`
              : "",
            ...options.header,
          },
          success: (res) => {
            uni.hideLoading();
            try {
              const response = JSON.parse(res.data);
              if (response.code === 200) {
                resolve(response.data);
              } else {
                uni.showToast({
                  title: response.msg || "上传失败",
                  icon: "none",
                  duration: 2000,
                });
                reject(response);
              }
            } catch (error) {
              uni.showToast({
                title: "上传失败",
                icon: "none",
                duration: 2000,
              });
              reject(error);
            }
          },
          fail: (error) => {
            uni.hideLoading();
            uni.showToast({
              title: "网络请求异常",
              icon: "none",
              duration: 2500,
            });
            reject(error);
          },
        });
      }
      // 处理多张图片上传（微信小程序不支持 files 参数，用 Promise.all 逐张上传）
      else if (formData.files && formData.files.length > 0) {
        const { files, file, ...extraFormData } = formData;
        const compactData = compactFormData(extraFormData);
        const fieldName =
          options.filesFieldName || options.fieldName || "files";
        const header = {
          Authorization: uni.getStorageSync("token")
            ? `Bearer ${uni.getStorageSync("token")}`
            : "",
          ...options.header,
        };

        const uploadTasks = files.map((filePath) => {
          return new Promise((resolveFile, rejectFile) => {
            uni.uploadFile({
              url: baseURL + url,
              method: options.method || "POST",
              filePath,
              name: fieldName,
              formData: compactData,
              header,
              success: (res) => {
                try {
                  const response = JSON.parse(res.data);
                  if (response.code === 200) {
                    resolveFile(response.data);
                  } else {
                    rejectFile(response);
                  }
                } catch (error) {
                  rejectFile(error);
                }
              },
              fail: rejectFile,
            });
          });
        });

        Promise.all(uploadTasks)
          .then((results) => {
            uni.hideLoading();
            const urls = results.map((r) => (r && r.url) || r).filter(Boolean);
            resolve({ urls });
          })
          .catch((error) => {
            uni.hideLoading();
            const errorMsg =
              error && typeof error === "object"
                ? error.msg || error.message || "上传失败"
                : "上传失败";
            uni.showToast({
              title: errorMsg,
              icon: "none",
              duration: 2000,
            });
            reject(error);
          });
      } else {
        uni.hideLoading();
        uni.showToast({
          title: "请选择要上传的文件",
          icon: "none",
          duration: 2000,
        });
        reject(new Error("请选择要上传的文件"));
      }
    });
  },
};
