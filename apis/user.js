import request from "@/utils/request";

/**
 * 获取我的评论列表
 * @param {object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.limit - 每页数量
 * @returns {Promise} - 返回评论列表
 */
export function getUserComments(params) {
  return request.get("/user/comments", params);
}

/**
 * 删除我的评论
 * @param {string} commentId - 评论ID
 * @returns {Promise} - 返回删除结果
 */
export function deleteUserComment(commentId) {
  return request.delete(`/user/comments/${commentId}`);
}

/**
 * 获取个人信息
 * @returns {Promise} - 返回用户详细信息
 */
export function getUserProfile() {
  return request.get("/user/profile");
}

/**
 * 修改个人信息
 * @param {object} data - 用户信息
 * @param {string} data.nickname - 昵称
 * @param {string} data.avatar - 头像URL
 * @param {number} [data.gender] - 性别(0未知/1男/2女)
 * @param {string} [data.phone] - 手机号
 * @returns {Promise} - 返回更新结果
 */
export function updateUserProfile(data) {
  return request.put("/user/profile", data);
}

/**
 * 提交实名认证
 * @param {object} data - 认证信息
 * @param {string} data.real_name - 真实姓名
 * @param {string} data.stu_id - 学号
 * @param {string} [data.id_card] - 身份证号
 * @param {string} [data.college] - 学院
 * @param {string} [data.major] - 专业
 * @returns {Promise} - 返回认证提交结果
 */
export function submitUserIdentify(data) {
  return request.post("/user/identify", data);
}

/**
 * 查询认证状态
 * @returns {Promise} - 返回认证状态(0未认证/1审核中/2已通过/3拒绝)
 */
export function getUserIdentifyStatus() {
  return request.get("/user/identify-status");
}

/**
 * 获取用户统计数据
 * @returns {Promise} - 返回发布数、收藏数、浏览数等统计数据
 */
export function getUserStats() {
  return request.get("/user/stats");
}

/**
 * 加入班级
 * @param {object} data - 班级信息
 * @param {string} data.class_id - 班级ID
 * @param {string} data.semester - 学期(如"2025-2026春")
 * @returns {Promise} - 返回加入结果
 */
export function userJoinClass(data) {
  return request.post("/user/join-class", data);
}

/**
 * 获取班级信息
 * @param {object} params - 查询参数
 * @param {string} [params.semester] - 学期，默认当前学期
 * @returns {Promise} - 返回班级详情
 */
export function getUserClassInfo(params) {
  return request.get("/user/class-info", params);
}

/**
 * 获取用户订单列表
 * @param {object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.limit - 每页数量
 * @param {string} [params.status] - 订单状态
 * @returns {Promise} - 返回订单列表
 */
export function getUserOrders(params) {
  return request.get("/user/orders", params);
}

/**
 * 获取订单详情
 * @param {string} id - 订单ID
 * @returns {Promise} - 返回订单详情
 */
export function getUserOrderDetail(id) {
  return request.get(`/user/orders/${id}`);
}

/**
 * 聚合用户收藏
 * @param {object} params - 查询参数
 * @param {number} [params.page] - 页码，默认1
 * @param {number} [params.limit] - 每页数量，默认20
 * @param {string} [params.type] - 类型，可选值：lostFound/errand/secondhand（不填则返回所有类型）
 * @returns {Promise} - 返回收藏列表
 */
export function getMyCollectList(params) {
  return request.get("/api/user/collections", params);
}
