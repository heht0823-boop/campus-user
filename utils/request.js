// 基础配置
const baseURL = "http://localhost:3000/api";
const timeout = 5000;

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
    if (token) {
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
    const requestKey = `${config.method}:${config.url}`;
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

        // 后端统一成功：code === 200
        if (res.code === 200) {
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
          if (statusCode === 401) {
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

  // 文件上传（单张/多张通用）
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
        uni.uploadFile({
          url: baseURL + url,
          filePath: formData.file,
          name: "file",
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
      // 处理多张图片上传
      else if (formData.files && formData.files.length > 0) {
        // 多张图片上传，使用 Promise.all 处理
        const uploadPromises = formData.files.map((filePath, index) => {
          return new Promise((uploadResolve, uploadReject) => {
            uni.uploadFile({
              url: baseURL + url,
              filePath: filePath,
              name: "files",
              header: {
                Authorization: uni.getStorageSync("token")
                  ? `Bearer ${uni.getStorageSync("token")}`
                  : "",
                ...options.header,
              },
              success: (res) => {
                try {
                  const response = JSON.parse(res.data);
                  if (response.code === 200) {
                    uploadResolve(response.data);
                  } else {
                    uploadReject(response);
                  }
                } catch (error) {
                  uploadReject(error);
                }
              },
              fail: (error) => {
                uploadReject(error);
              },
            });
          });
        });

        Promise.all(uploadPromises)
          .then((results) => {
            uni.hideLoading();
            // 汇总所有上传结果
            const urls = results.map((result) => result.url);
            resolve({ urls });
          })
          .catch((error) => {
            uni.hideLoading();
            uni.showToast({
              title: "上传失败",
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
