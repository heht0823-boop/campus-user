import request from "@/utils/request";

/**
 * 发布失物招领
 * @param {object} data - 失物招领信息
 * @param {number} data.type - 类型(0捡到/1丢失)
 * @param {string} data.title - 标题
 * @param {string} data.desc_content - 详细描述
 * @param {string} data.place - 地点
 * @param {Array} data.images - 图片URL数组
 * @param {string} data.contact - 联系方式
 * @param {string} data.contact_type - 联系方式类型
 * @param {string} data.category_tag - 分类标签
 * @param {number} [data.reward_price] - 悬赏金额(可选)
 * @param {string} [data.lost_found_time] - 丢失/捡到时间(可选)
 * @returns {Promise} - 返回发布结果
 */
export function publishLostFound(data) {
  return request.post("/lost-found/publish", data);
}

/**
 * 编辑失物招领
 * @param {object} data - 失物招领信息
 * @param {string} data.id - 失物招领ID
 * @param {number} [data.type] - 类型(0捡到/1丢失)(可选)
 * @param {string} [data.title] - 标题(可选)
 * @param {string} [data.desc_content] - 详细描述(可选)
 * @param {string} [data.place] - 地点(可选)
 * @param {Array} [data.images] - 图片URL数组(可选)
 * @param {string} [data.contact] - 联系方式(可选)
 * @param {string} [data.contact_type] - 联系方式类型(可选)
 * @param {string} [data.category_tag] - 分类标签(可选)
 * @param {number} [data.reward_price] - 悬赏金额(可选)
 * @param {string} [data.lost_found_time] - 丢失/捡到时间(可选)
 * @returns {Promise} - 返回编辑结果
 */
export function updateLostFound(data) {
  return request.post("/lost-found/update", data);
}

/**
 * 失物招领列表
 * @param {object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.size - 每页数量
 * @param {number} [params.type] - 类型(0捡到/1丢失)(可选)
 * @param {number} [params.status] - 状态(可选)
 * @param {string} [params.category_tag] - 分类标签(可选)
 * @param {string} [params.keyword] - 关键词(可选)
 * @returns {Promise} - 返回失物招领列表
 */
export function getLostFoundList(params) {
  return request.get("/lost-found/list", params);
}

/**
 * 失物招领详情
 * @param {string} id - 失物招领ID
 * @returns {Promise} - 返回失物招领详情
 */
export function getLostFoundDetail(id) {
  return request.get(`/lost-found/detail/${id}`);
}

/**
 * 标记失物招领完成
 * @param {object} data - 完成数据
 * @param {string} data.id - 失物招领ID
 * @returns {Promise} - 返回标记结果
 */
export function completeLostFound(data) {
  return request.post("/lost-found/complete", data);
}

/**
 * 关闭/删除失物招领
 * @param {object} data - 关闭数据
 * @param {string} data.id - 失物招领ID
 * @returns {Promise} - 返回关闭结果
 */
export function closeLostFound(data) {
  return request.post("/lost-found/close", data);
}

/**
 * 我的发布
 * @param {object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.size - 每页数量
 * @param {number} [params.status] - 状态(可选)
 * @returns {Promise} - 返回我的发布列表
 */
export function getMyLostFoundList(params) {
  return request.get("/lost-found/my-list", params);
}

