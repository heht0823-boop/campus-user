import request from "@/utils/request";

/**
 * 获取校园卡信息
 * @returns {Promise} - 返回校园卡信息，包含卡号、余额、状态等
 */
export function getCardInfo() {
  return request.get("/card/info");
}

/**
 * 交易记录
 * @param {object} params - 查询参数
 * @param {number} [params.page] - 页码
 * @param {number} [params.limit] - 每页数量
 * @returns {Promise} - 返回充值、消费记录
 */
export function getCardRecords(params) {
  return request.get("/card/records", params);
}

/**
 * 校园卡充值
 * @param {object} data - 充值信息
 * @param {number} data.amount - 充值金额(>0)
 * @returns {Promise} - 返回充值结果
 */
export function rechargeCard(data) {
  return request.post("/card/recharge", data);
}

/**
 * 挂失
 * @returns {Promise} - 返回挂失结果，卡片状态变为lost
 */
export function reportCardLoss() {
  return request.post("/card/loss-report");
}

/**
 * 月度消费统计
 * @param {object} params - 查询参数
 * @param {number} params.year - 年份
 * @param {number} params.month - 月份
 * @returns {Promise} - 返回当月食堂、超市等分类消费总额
 */
export function getCardMonthStatistics(params) {
  return request.get("/card/monthly-statistics", params);
}

/**
 * 解除校园卡挂失
 * @param {object} data - 解挂信息
 * @param {string} data.cardNo - 校园卡卡号（必填）
 * @param {string} data.studentId - 学号（必填）
 * @returns {Promise} - 返回解挂结果
 */
export function unReportCardLoss(data) {
  return request.post("/api/card/unloss", data);
}
