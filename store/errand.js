import { defineStore } from "pinia";
import { ref } from "vue";
import {
  getErrandList,
  getErrandDetail,
  createErrand,
  acceptErrand,
  completeErrand,
  cancelErrand,
} from "@/apis/errand";

/**
 * 跑腿代办相关状态管理
 * 使用Pinia组合式API写法
 */
export const useErrandStore = defineStore("errand", () => {
  // 状态
  const errandList = ref([]);
  const errandDetail = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 获取跑腿列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回跑腿列表
   */
  const fetchErrandList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getErrandList(params);
      errandList.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取跑腿列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取跑腿详情
   * @param {string} errandId - 跑腿ID
   * @returns {Promise} - 返回跑腿详情
   */
  const fetchErrandDetail = async (errandId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getErrandDetail(errandId);
      errandDetail.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取跑腿详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 创建跑腿
   * @param {object} data - 跑腿信息
   * @returns {Promise} - 返回创建结果
   */
  const create = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await createErrand(data);
      // 创建成功后刷新列表
      await fetchErrandList({ page: 1, limit: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "创建跑腿失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 接单
   * @param {string} errandId - 跑腿ID
   * @returns {Promise} - 返回接单结果
   */
  const accept = async (errandId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await acceptErrand(errandId);
      // 接单成功后刷新详情
      await fetchErrandDetail(errandId);
      // 刷新列表
      await fetchErrandList({ page: 1, limit: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "接单失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 确认完成
   * @param {string} errandId - 跑腿ID
   * @returns {Promise} - 返回确认结果
   */
  const complete = async (errandId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await completeErrand(errandId);
      // 完成成功后刷新详情
      await fetchErrandDetail(errandId);
      // 刷新列表
      await fetchErrandList({ page: 1, limit: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "确认完成失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 取消订单
   * @param {string} errandId - 跑腿ID
   * @param {object} data - 取消原因
   * @returns {Promise} - 返回取消结果
   */
  const cancel = async (errandId, data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await cancelErrand(errandId, data);
      // 取消成功后刷新详情
      await fetchErrandDetail(errandId);
      // 刷新列表
      await fetchErrandList({ page: 1, limit: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "取消订单失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    errandList,
    errandDetail,
    isLoading,
    error,
    fetchErrandList,
    fetchErrandDetail,
    create,
    accept,
    complete,
    cancel,
  };
});
