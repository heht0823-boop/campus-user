import request from "@/utils/request";

/**
 * 微信一键登录。
 * @param {Object} data 请求体。
 * @param {string} data.code 微信登录凭证，必填；当前后端会将 code 作为 openid。
 * @returns {Promise<{token:string,user:Object}>} 登录令牌与用户信息。
 */
export function loginByWechat(data) {
  return request.post("/auth/wx-login", data, { authRequired: false });
}

/**
 * 学号/工号密码登录。
 * @param {Object} data 请求体。
 * @param {string} data.studentId 学号或工号，必填。
 * @param {string} data.password 登录密码，必填。
 * @returns {Promise<{token:string,user:Object}>} 登录令牌与用户信息。
 */
export function loginByPassword(data) {
  return request.post("/auth/login", data, { authRequired: false });
}
