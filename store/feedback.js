import { defineStore, ref } from "pinia";
import {
  createFeedback,
  getFeedbackList,
  getFeedbackDetail,
  rateFeedback,
} from "@/apis/feedback";

/**
 * 反馈相关状态管理
 * 使用Pinia组合式API写法
 */
export const useFeedbackStore = defineStore("feedback", () => {
  // 状态
  const feedbacks = ref([]);
  const currentFeedback = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 发布反馈
   * @param {object} data - 反馈信息
   * @returns {Promise} - 返回发布结果
   */
  const create = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await createFeedback(data);
      return res;
    } catch (err) {
      error.value = err.message || "发布反馈失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取反馈列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回反馈列表
   */
  const fetchList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getFeedbackList(params);
      feedbacks.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取反馈列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取反馈详情
   * @param {string} id - 反馈ID
   * @returns {Promise} - 返回反馈详情
   */
  const fetchDetail = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getFeedbackDetail(id);
      currentFeedback.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取反馈详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 评价处理结果
   * @param {string} id - 反馈ID
   * @param {object} data - 评价数据
   * @returns {Promise} - 返回评价结果
   */
  const rate = async (id, data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await rateFeedback(id, data);
      // 评价成功后刷新反馈详情
      await fetchDetail(id);
      return res;
    } catch (err) {
      error.value = err.message || "评价处理结果失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    feedbacks,
    currentFeedback,
    isLoading,
    error,
    create,
    fetchList,
    fetchDetail,
    rate,
  };
});
