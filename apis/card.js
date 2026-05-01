import request from "@/utils/request";

/**
 * 获取校园卡信息和流水。
 * @param {Object} [params] 查询参数。
 * @param {number} [params.page=1] 流水页码。
 * @param {number} [params.pageSize=20] 流水每页数量。
 * @returns {Promise<{card:Object,consumptionStats:Object,records:Object}>} 校园卡信息。
 */
export function getCardInfo(params = {}) {
  return request.get("/cards/info", params);
}

/**
 * 获取校园卡流水。
 * @param {Object} [params] 查询参数。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<{list:Array,total:number,page:number,pageSize:number}>} 流水分页。
 */
export function getCardRecords(params = {}) {
  return request.get("/cards/records", params);
}

/**
 * 获取校园卡付款码。
 * @returns {Promise<Object>} 付款码信息。
 */
export function getCardPayCode() {
  return request.get("/cards/pay-code");
}

/**
 * 校园卡挂失。
 * @param {Object} data 请求体。
 * @param {string} data.phone 绑定手机号，必填。
 * @param {string} data.password 登录密码，必填。
 * @returns {Promise<{success:boolean,status:number,message:string}>} 挂失结果。
 */
export function reportCardLoss(data) {
  return request.post("/cards/loss-report", data);
}

/**
 * 取消校园卡挂失。
 * @param {Object} data 请求体。
 * @param {string} data.phone 绑定手机号，必填。
 * @param {string} data.password 登录密码，必填。
 * @returns {Promise<{success:boolean,status:number,message:string}>} 取消挂失结果。
 */
export function cancelCardLoss(data) {
  return request.post("/cards/loss-cancel", data);
}

/**
 * 校园卡充值。
 * @param {Object} data 请求体。
 * @param {number} data.cardId 校园卡 ID，必填。
 * @param {number} data.amount 充值金额，必填且大于 0。
 * @returns {Promise<{balance:number,record:Object}>} 充值结果。
 */
export function rechargeCard(data) {
  return request.post("/cards/recharge", data);
}

/**
 * 获取消费统计。
 * @param {Object} [params] 查询参数。
 * @param {number} [params.page=1] 页码。
 * @param {number} [params.pageSize=20] 每页数量。
 * @returns {Promise<Object>} 消费统计与流水。
 */
export function getConsumptionStats(params = {}) {
  return request.get("/cards/consumption-stats", params);
}
