import { defineStore } from "pinia";
import { ref } from "vue";
import {
  getLostFoundList,
  getLostFoundDetail,
  createLostFound,
  closeLostFound,
} from "@/apis/lostFound";

/**
 * 失物招领相关状态管理
 * 使用Pinia组合式API写法
 */
export const useLostFoundStore = defineStore("lostFound", () => {
  // 状态
  const lostFoundList = ref([]);
  const lostFoundDetail = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 获取失物招领列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回失物招领列表
   */
  const fetchLostFoundList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getLostFoundList(params);
      lostFoundList.value = res.list;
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
   * @param {string} lostFoundId - 失物招领ID
   * @returns {Promise} - 返回失物招领详情
   */
  const fetchLostFoundDetail = async (lostFoundId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getLostFoundDetail(lostFoundId);
      lostFoundDetail.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取失物招领详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 创建失物招领
   * @param {object} data - 失物招领信息
   * @returns {Promise} - 返回创建结果
   */
  const create = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await createLostFound(data);
      // 创建成功后刷新列表
      await fetchLostFoundList({ page: 1, limit: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "创建失物招领失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 关闭失物招领
   * @param {string} lostFoundId - 失物招领ID
   * @returns {Promise} - 返回关闭结果
   */
  const close = async (lostFoundId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await closeLostFound(lostFoundId);
      // 关闭成功后刷新详情
      await fetchLostFoundDetail(lostFoundId);
      // 刷新列表
      await fetchLostFoundList({ page: 1, limit: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "关闭失物招领失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    lostFoundList,
    lostFoundDetail,
    isLoading,
    error,
    fetchLostFoundList,
    fetchLostFoundDetail,
    create,
    close,
  };
});
