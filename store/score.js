import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getScoreList, getScoreDetail } from '@/apis/score'

/**
 * 成绩相关状态管理
 * 使用Pinia组合式API写法
 */
export const useScoreStore = defineStore('score', () => {
  // 状态
  const scoreList = ref([])
  const scoreDetail = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  /**
   * 获取成绩列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回成绩列表
   */
  const fetchScoreList = async (params) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await getScoreList(params)
      scoreList.value = res.list
      return res
    } catch (err) {
      error.value = err.message || '获取成绩列表失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 获取成绩详情
   * @param {string} scoreId - 成绩ID
   * @returns {Promise} - 返回成绩详情
   */
  const fetchScoreDetail = async (scoreId) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await getScoreDetail(scoreId)
      scoreDetail.value = res
      return res
    } catch (err) {
      error.value = err.message || '获取成绩详情失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  return {
    scoreList,
    scoreDetail,
    isLoading,
    error,
    fetchScoreList,
    fetchScoreDetail
  }
})
