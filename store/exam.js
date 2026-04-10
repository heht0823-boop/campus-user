import { defineStore, ref } from "pinia";
import { getExamList, getExamDetail } from "@/apis/exam";

/**
 * 考试相关状态管理
 * 使用Pinia组合式API写法
 */
export const useExamStore = defineStore("exam", () => {
  // 状态
  const exams = ref([]);
  const currentExam = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 获取考试列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回考试列表
   */
  const fetchList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getExamList(params);
      exams.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取考试列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取考试详情
   * @param {string} id - 考试ID
   * @returns {Promise} - 返回考试详情
   */
  const fetchDetail = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getExamDetail(id);
      currentExam.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取考试详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    exams,
    currentExam,
    isLoading,
    error,
    fetchList,
    fetchDetail,
  };
});
