import request from "@/utils/request";
import { splitUploadFiles, uploadLocalFiles } from "@/utils/upload";

/**
 * 发布类接口的图片处理入口。
 *
 * 当表单中包含本地图片时走 upload；只有远程图片时走普通 JSON post。
 * 这样页面层只需要传 imageList/images/files 中任意一种即可。
 *
 * @param {string} url 发布接口路径。
 * @param {Object} data 发布表单。
 * @returns {Promise<Object>} 发布结果。
 */
async function publishWithImages(url, data = {}, method = "post") {
  const { imageList, images, files, imagePaths, ...restData } = data;
  const candidates = Array.isArray(files)
    ? files
    : Array.isArray(imagePaths)
      ? imagePaths
      : Array.isArray(images)
        ? images
        : Array.isArray(imageList)
          ? imageList
          : [];
  const { localFiles, remoteUrls } = splitUploadFiles(candidates);
  const uploadedUrls = localFiles.length
    ? await uploadLocalFiles(localFiles, { limit: 3 })
    : [];
  const imageUrls = [...remoteUrls, ...uploadedUrls].slice(0, 3);

  return request[method](url, {
    ...restData,
    imageList: imageUrls,
  });
}

/**
 * 获取业务广场列表。
 * @param {Object} [params] 查询参数。
 * @param {"all"|"lost"|"run"|"second"} [params.moduleType] 业务类型。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 业务分页。
 */
export function getBusinesses(params = {}) {
  return request.get("/businesses", params);
}

/**
 * 获取业务详情。
 * @param {"lost"|"run"|"second"} moduleType 业务类型，必填。
 * @param {number|string} id 业务 ID，必填。
 * @returns {Promise<Object>} 业务详情。
 */
export function getBusinessDetail(moduleType, id) {
  return request.get(`/businesses/${moduleType}/${id}`);
}

/**
 * 获取业务评论列表。
 * @param {Object} params 查询参数。
 * @param {number} params.bizId 业务 ID，必填。
 * @param {"lost"|"run"|"second"} params.bizType 业务类型，必填。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 评论分页。
 */
export function getBusinessComments(params) {
  return request.get("/businesses/comments", params);
}

/**
 * 获取收藏业务列表。
 * @param {Object} [params] 查询参数。
 * @param {"all"|"lost"|"run"|"second"} [params.moduleType] 业务类型。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 收藏分页。
 */
export function getBusinessFavorites(params = {}) {
  return request.get("/businesses/favorites", params);
}

/**
 * 获取业务订单列表。
 * @param {Object} [params] 查询参数。
 * @param {"all"|"run"|"second"} [params.orderType] 订单类型。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 订单分页。
 */
export function getBusinessOrders(params = {}) {
  return request.get("/businesses/orders", params);
}

/**
 * 获取业务订单详情。
 * @param {number|string} orderId 订单 ID，必填。
 * @returns {Promise<Object>} 订单详情。
 */
export function getBusinessOrderDetail(orderId) {
  return request.get(`/businesses/orders/${orderId}`);
}

/**
 * 获取我的发布或接单记录。
 * @param {Object} [params] 查询参数。
 * @param {"publish"|"accept"} [params.tabType] 列表模式。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<Object>} 我的记录分页。
 */
export function getMyPublish(params = {}) {
  return request.get("/businesses/my-publish", params);
}

/**
 * 接受跑腿任务。
 * @param {number|string} id 跑腿任务 ID，必填。
 * @param {Object} [data] 请求体。
 * @param {string} [data.remark] 接单备注。
 * @returns {Promise<Object>} 订单信息。
 */
export function acceptErrand(id, data = {}) {
  return request.post(`/businesses/errand/${id}/accept`, data);
}

/**
 * 创建二手商品购买订单。
 * @param {number|string} id 二手商品 ID，必填。
 * @param {Object} data 请求体。
 * @param {string} data.contactName 收货人姓名，必填。
 * @param {string} data.contactPhone 联系电话，必填。
 * @param {string} data.address 校内收货/见面地址，必填。
 * @param {string} [data.remark] 购买备注。
 * @returns {Promise<Object>} 订单信息。
 */
export function createSecondHandOrder(id, data) {
  return request.post(`/businesses/second-hand/${id}/orders`, data);
}

/**
 * 发布失物招领。
 * @param {Object} data 请求体。
 * @param {number} data.lostType 类型：1丢失 2拾取，必填。
 * @param {string} data.name 物品名称，必填。
 * @param {string} data.location 地点，必填。
 * @param {string} data.lostTime 发生时间，必填。
 * @param {string} data.content 描述，必填。
 * @param {string} [data.remark] 备注。
 * @param {Array<string>} [data.imageList] 图片 URL 数组，最多前三张写入。
 * @returns {Promise<{id:number,type:string,message:string}>} 发布结果。
 */
export function publishLostFound(data) {
  return publishWithImages("/businesses/lost-found", data);
}

/**
 * 发布跑腿订单。
 * @param {Object} data 请求体。
 * @param {string} data.runType 跑腿类型描述，必填。
 * @param {string} data.description 内容，必填。
 * @param {string} data.fromLocation 起点，必填。
 * @param {string} data.toLocation 终点，必填。
 * @param {number} data.reward 悬赏金额，必填。
 * @param {string} data.deadline 截止时间，必填。
 * @param {string} [data.remark] 备注。
 * @param {Array<string>} [data.imageList] 图片 URL 数组。
 * @returns {Promise<{id:number,type:string,message:string}>} 发布结果。
 */
export function publishErrand(data) {
  return publishWithImages("/businesses/errand", data);
}

/**
 * 发布二手商品。
 * @param {Object} data 请求体。
 * @param {string} data.name 商品名称，必填。
 * @param {number} data.price 价格，必填。
 * @param {string} data.location 地点，必填。
 * @param {string} data.description 描述，必填。
 * @param {string} data.secondCategory 分类，必填。
 * @param {Array<string>} [data.imageList] 图片 URL 数组。
 * @returns {Promise<{id:number,type:string,message:string}>} 发布结果。
 */
export function publishSecondHand(data) {
  return publishWithImages("/businesses/second-hand", data);
}

/**
 * 获取二手商品公开列表。
 * @param {Object} [params] 查询参数。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 二手商品分页。
 */
export function getSecondHandList(params = {}) {
  return request.get("/businesses/second-hand/list", params);
}

/**
 * 获取我的二手商品。
 * @param {Object} [params] 查询参数。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 我的二手商品分页。
 */
export function getMySecondHand(params = {}) {
  return request.get("/businesses/second-hand/my", params);
}

/**
 * 点赞业务。
 * @param {Object} data 请求体。
 * @param {number} data.targetId 目标业务 ID，必填。
 * @param {number} data.targetType 目标类型：1跑腿 2二手 3失物，必填。
 * @returns {Promise<{isLiked:boolean,message:string}>} 点赞结果。
 */
export function likeBusiness(data) {
  return request.post("/businesses/like", data);
}

/**
 * 收藏业务。
 * @param {Object} data 请求体。
 * @param {number} data.targetId 目标业务 ID，必填。
 * @param {number} data.targetType 目标类型：1跑腿 2二手 3失物，必填。
 * @returns {Promise<{isFavorited:boolean,message:string}>} 收藏结果。
 */
export function favoriteBusiness(data) {
  return request.post("/businesses/favorite", data);
}

/**
 * 发布业务评论。
 * @param {Object} data 请求体。
 * @param {number} data.targetId 目标业务 ID，必填。
 * @param {number} data.targetType 目标类型：1跑腿 2二手 3失物，必填。
 * @param {string} data.content 评论内容，必填。
 * @param {number} [data.parentId] 回复评论 ID。
 * @returns {Promise<Object>} 评论结果。
 */
export function commentBusiness(data) {
  return request.post("/businesses/comment", data);
}

/** 编辑本人发布的内容。 */
export function updateBusiness(moduleType, id, data) {
  return publishWithImages(`/businesses/${moduleType}/${id}`, data, "put");
}

/** 变更本人发布内容的业务状态。 */
export function updateBusinessStatus(moduleType, id, action) {
  return request.put(`/businesses/${moduleType}/${id}/status`, { action });
}

/** 支付订单：使用校园卡余额并校验登录密码。 */
export function payBusinessOrder(orderId, password) {
  return request.post(`/businesses/orders/${orderId}/pay`, { password });
}

/** 确认订单完成。 */
export function completeBusinessOrder(orderId) {
  return request.post(`/businesses/orders/${orderId}/complete`);
}

/** 取消订单。 */
export function cancelBusinessOrder(orderId) {
  return request.post(`/businesses/orders/${orderId}/cancel`);
}
