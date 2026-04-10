import { defineStore, ref } from "pinia";
import {
  createLostFound,
  getLostFoundList,
  getLostFoundDetail,
  commentLostFound,
  likeLostFound,
  collectLostFound,
  closeLostFound,
  deleteLostFound,
} from "@/apis/lostFound";

/**
 * 失物招领相关状态管理
 * 使用Pinia组合式API写法
 */
export const useLostFoundStore = defineStore("lostFound", () => {
  // 状态
  const lostFounds = ref([]);
  const currentLostFound = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 发布失物招领
   * @param {object} data - 失物招领信息
   * @returns {Promise} - 返回发布结果
   */
  const create = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await createLostFound(data);
      return res;
    } catch (err) {
      error.value = err.message || "发布失物招领失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取失物招领列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回失物招领列表
   */
  const fetchList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getLostFoundList(params);
      lostFounds.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取失物招领列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取失物招领详情
   * @param {string} id - 失物招领ID
   * @returns {Promise} - 返回失物招领详情
   */
  const fetchDetail = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getLostFoundDetail(id);
      currentLostFound.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取失物招领详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 发表评论
   * @param {string} id - 失物招领ID
   * @param {object} data - 评论数据
   * @returns {Promise} - 返回评论结果
   */
  const comment = async (id, data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await commentLostFound(id, data);
      // 评论成功后刷新失物招领详情
      await fetchDetail(id);
      return res;
    } catch (err) {
      error.value = err.message || "发表评论失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 点赞/取消点赞
   * @param {string} id - 失物招领ID
   * @returns {Promise} - 返回点赞状态和最新点赞数
   */
  const like = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await likeLostFound(id);
      // 点赞成功后刷新失物招领详情
      await fetchDetail(id);
      return res;
    } catch (err) {
      error.value = err.message || "点赞失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 收藏/取消收藏
   * @param {string} id - 失物招领ID
   * @returns {Promise} - 返回收藏状态
   */
  const collect = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await collectLostFound(id);
      // 收藏成功后刷新失物招领详情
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
   * 关闭失物招领
   * @param {string} id - 失物招领ID
   * @returns {Promise} - 返回关闭结果
   */
  const close = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await closeLostFound(id);
      // 关闭成功后刷新失物招领详情
      await fetchDetail(id);
      return res;
    } catch (err) {
      error.value = err.message || "关闭失物招领失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 删除失物招领
   * @param {string} id - 失物招领ID
   * @returns {Promise} - 返回删除结果
   */
  const remove = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await deleteLostFound(id);
      return res;
    } catch (err) {
      error.value = err.message || "删除失物招领失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    lostFounds,
    currentLostFound,
    isLoading,
    error,
    create,
    fetchList,
    fetchDetail,
    comment,
    like,
    collect,
    close,
    remove,
  };
});
