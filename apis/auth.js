import request from "@/utils/request";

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

/** 退出当前服务端会话。 */
export function logoutSession() {
  return request.post("/auth/logout", {}, { hideLoading: true });
}
