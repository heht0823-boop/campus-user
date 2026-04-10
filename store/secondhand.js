import { defineStore, ref } from "pinia";
import {
  createSecondhand,
  getSecondhandDetail,
  getSecondhandList,
  collectSecondhand,
  updateSecondhandStatus,
  likeSecondhand,
} from "@/apis/secondhand";

/**
 * 二手相关状态管理
 * 使用Pinia组合式API写法
 */
export const useSecondhandStore = defineStore("secondhand", () => {
  // 状态
  const secondhands = ref([]);
  const currentSecondhand = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 发布二手商品
   * @param {object} data - 商品信息
   * @returns {Promise} - 返回发布结果
   */
  const create = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await createSecondhand(data);
      return res;
    } catch (err) {
      error.value = err.message || "发布二手商品失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取二手详情
   * @param {string} id - 商品ID
   * @returns {Promise} - 返回商品详情
   */
  const fetchDetail = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getSecondhandDetail(id);
      currentSecondhand.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取二手详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取二手列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回商品列表
   */
  const fetchList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getSecondhandList(params);
      secondhands.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取二手列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 收藏/取消收藏
   * @param {string} id - 商品ID
   * @returns {Promise} - 返回收藏状态
   */
  const collect = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await collectSecondhand(id);
      // 收藏成功后刷新二手详情
      await fetchDetail(id);
      return res;
    } catch (err) {
      error.value = err.message || "收藏失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 修改商品状态
   * @param {string} id - 商品ID
   * @returns {Promise} - 返回状态变更结果
   */
  const updateStatus = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await updateSecondhandStatus(id);
      // 状态变更成功后刷新二手详情
      await fetchDetail(id);
      return res;
    } catch (err) {
      error.value = err.message || "修改商品状态失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 点赞/取消点赞
   * @param {string} id - 商品ID
   * @returns {Promise} - 返回点赞状态和最新点赞数
   */
  const like = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await likeSecondhand(id);
      // 点赞成功后刷新二手详情
      await fetchDetail(id);
      return res;
    } catch (err) {
      error.value = err.message || "点赞失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    secondhands,
    currentSecondhand,
    isLoading,
    error,
    create,
    fetchDetail,
    fetchList,
    collect,
    updateStatus,
    like,
  };
});
