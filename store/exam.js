import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getExamPlanList, getExamPlanDetail } from '@/apis/exam'

/**
 * 考试安排相关状态管理
 * 使用Pinia组合式API写法
 */
export const useExamStore = defineStore('exam', () => {
  // 状态
  const examList = ref([])
  const examDetail = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  /**
   * 获取考试安排列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回考试安排列表
   */
  const fetchExamList = async (params) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await getExamPlanList(params)
      examList.value = res.list
      return res
    } catch (err) {
      error.value = err.message || '获取考试安排列表失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 获取考试安排详情
   * @param {string} examId - 考试ID
   * @returns {Promise} - 返回考试安排详情
   */
  const fetchExamDetail = async (examId) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await getExamPlanDetail(examId)
      examDetail.value = res
      return res
    } catch (err) {
      error.value = err.message || '获取考试安排详情失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  return {
    examList,
    examDetail,
    isLoading,
    error,
    fetchExamList,
    fetchExamDetail
  }
})
