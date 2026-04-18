import { defineStore } from "pinia";
import { ref } from "vue";
import {
  getCardInfo,
  getCardRecords,
  rechargeCard,
  reportCardLoss,
  getCardMonthStatistics,
  unReportCardLoss,
} from "@/apis/card";

/**
 * 校园卡相关状态管理
 * 使用Pinia组合式API写法
 */
export const useCardStore = defineStore("card", () => {
  // 状态
  const cardInfo = ref(null);
  const records = ref([]);
  const monthStatistics = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 获取校园卡信息
   * @returns {Promise} - 返回校园卡信息
   */
  const fetchCardInfo = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getCardInfo();
      cardInfo.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取校园卡信息失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取交易记录
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回交易记录
   */
  const fetchCardRecords = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getCardRecords(params);
      records.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取交易记录失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 校园卡充值
   * @param {object} data - 充值信息
   * @returns {Promise} - 返回充值结果
   */
  const recharge = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await rechargeCard(data);
      // 充值成功后刷新校园卡信息
      await fetchCardInfo();
      return res;
    } catch (err) {
      error.value = err.message || "充值失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 挂失校园卡
   * @returns {Promise} - 返回挂失结果
   */
  const reportLoss = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await reportCardLoss();
      // 挂失成功后刷新校园卡信息
      await fetchCardInfo();
      return res;
    } catch (err) {
      error.value = err.message || "挂失失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取月度消费统计
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回月度消费统计
   */
  const fetchMonthStatistics = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      // 如果没有传入参数，默认使用当前年月
      const now = new Date();
      const defaultParams = {
        year: now.getFullYear(),
        month: now.getMonth() + 1,
      };
      const finalParams = { ...defaultParams, ...params };
      const res = await getCardMonthStatistics(finalParams);
      monthStatistics.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取月度消费统计失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 解除校园卡挂失
   * @param {object} data - 解挂信息
   * @returns {Promise} - 返回解挂结果
   */
  const unReportLoss = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await unReportCardLoss(data);
      // 解挂成功后刷新校园卡信息
      await fetchCardInfo();
      return res;
    } catch (err) {
      error.value = err.message || "解挂失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    cardInfo,
    records,
    monthStatistics,
    isLoading,
    error,
    fetchCardInfo,
    fetchCardRecords,
    recharge,
    reportLoss,
    unReportLoss,
    fetchMonthStatistics,
  };
});
