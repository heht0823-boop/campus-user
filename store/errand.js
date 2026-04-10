import { defineStore, ref } from "pinia";
import {
  createErrand,
  getErrandList,
  getErrandDetail,
  acceptErrand,
  completeErrand,
  cancelErrand,
} from "@/apis/errand";

/**
 * 跑腿相关状态管理
 * 使用Pinia组合式API写法
 */
export const useErrandStore = defineStore("errand", () => {
  // 状态
  const errands = ref([]);
  const currentErrand = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 发布跑腿订单
   * @param {object} data - 订单信息
   * @returns {Promise} - 返回发布结果
   */
  const create = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await createErrand(data);
      return res;
    } catch (err) {
      error.value = err.message || "发布跑腿订单失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取跑腿订单列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回订单列表
   */
  const fetchList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getErrandList(params);
      errands.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取跑腿订单列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取订单详情
   * @param {string} id - 订单ID
   * @returns {Promise} - 返回订单详情
   */
  const fetchDetail = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getErrandDetail(id);
      currentErrand.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取订单详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 接单
   * @param {string} id - 订单ID
   * @returns {Promise} - 返回接单结果
   */
  const accept = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await acceptErrand(id);
      // 接单成功后刷新订单详情
      await fetchDetail(id);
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
   * @param {string} id - 订单ID
   * @returns {Promise} - 返回确认结果
   */
  const complete = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await completeErrand(id);
      // 完成成功后刷新订单详情
      await fetchDetail(id);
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
   * @param {string} id - 订单ID
   * @param {object} data - 取消原因
   * @returns {Promise} - 返回取消结果
   */
  const cancel = async (id, data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await cancelErrand(id, data);
      // 取消成功后刷新订单详情
      await fetchDetail(id);
      return res;
    } catch (err) {
      error.value = err.message || "取消订单失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    errands,
    currentErrand,
    isLoading,
    error,
    create,
    fetchList,
    fetchDetail,
    accept,
    complete,
    cancel,
  };
});
