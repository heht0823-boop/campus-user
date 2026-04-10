import { defineStore, ref } from "pinia";
import { getScoreList, getScoreSummary } from "@/apis/score";

/**
 * 成绩相关状态管理
 * 使用Pinia组合式API写法
 */
export const useScoreStore = defineStore("score", () => {
  // 状态
  const scores = ref([]);
  const summary = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 获取成绩列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回成绩列表
   */
  const fetchList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getScoreList(params);
      scores.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取成绩列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取成绩汇总
   * @returns {Promise} - 返回成绩汇总数据
   */
  const fetchSummary = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getScoreSummary();
      summary.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取成绩汇总失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    scores,
    summary,
    isLoading,
    error,
    fetchList,
    fetchSummary,
  };
});
