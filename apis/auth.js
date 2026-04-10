import request from "@/utils/request";

/**
 * 微信登录
 * @param {string} code - 微信小程序登录code
 * @returns {Promise} - 返回登录结果，包含token等信息
 */
export function wxLogin(code) {
  return request.post("/auth/wx-login", { code });
}

/**
 * 刷新Token
 * @returns {Promise} - 返回新的token信息
 */
export function refreshToken() {
  return request.post("/auth/refresh-token");
}
