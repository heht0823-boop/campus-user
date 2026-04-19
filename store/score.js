import { defineStore } from "pinia";
import { ref } from "vue";
import { getScoreList, getScoreSummary } from "@/apis/score";

/**
 * 成绩相关状态管理
 * 使用Pinia组合式API写法
 */
export const useScoreStore = defineStore("score", () => {
  // 状态
  const scoreList = ref([]);
  const scoreSummary = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 获取成绩列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回成绩列表
   */
  const fetchScoreList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getScoreList(params);
      // 处理新的数据结构
      if (res && res.list) {
        scoreList.value = res.list;
        return res;
      } else {
        scoreList.value = [];
        return {
          semesterList: ["全部学期"],
          activeSemester: "",
          count: 0,
          list: [],
          totalGpa: 0,
          totalCredits: 0,
          requiredCredits: 0,
        };
      }
    } catch (err) {
      error.value = err.message || "获取成绩列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取成绩汇总
   * @returns {Promise} - 返回绩点(GPA)、平均分、排名等汇总数据
   */
  const fetchScoreSummary = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getScoreSummary();
      // 处理新的数据结构
      if (res) {
        scoreSummary.value = res;
        return res;
      } else {
        scoreSummary.value = {
          semesterList: ["全部学期"],
          activeSemester: "",
          count: 0,
          list: [],
          totalGpa: 0,
          totalCredits: 0,
          requiredCredits: 0,
        };
        return {
          semesterList: ["全部学期"],
          activeSemester: "",
          count: 0,
          list: [],
          totalGpa: 0,
          totalCredits: 0,
          requiredCredits: 0,
        };
      }
    } catch (err) {
      error.value = err.message || "获取成绩汇总失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    scoreList,
    scoreSummary,
    isLoading,
    error,
    fetchScoreList,
    fetchScoreSummary,
  };
});
