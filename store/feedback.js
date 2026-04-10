import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getFeedbackList, getFeedbackDetail, createFeedback, updateFeedbackStatus } from '@/apis/feedback'

/**
 * 意见反馈相关状态管理
 * 使用Pinia组合式API写法
 */
export const useFeedbackStore = defineStore('feedback', () => {
  // 状态
  const feedbackList = ref([])
  const feedbackDetail = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  /**
   * 获取反馈列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回反馈列表
   */
  const fetchFeedbackList = async (params) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await getFeedbackList(params)
      feedbackList.value = res.list
      return res
    } catch (err) {
      error.value = err.message || '获取反馈列表失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 获取反馈详情
   * @param {string} feedbackId - 反馈ID
   * @returns {Promise} - 返回反馈详情
   */
  const fetchFeedbackDetail = async (feedbackId) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await getFeedbackDetail(feedbackId)
      feedbackDetail.value = res
      return res
    } catch (err) {
      error.value = err.message || '获取反馈详情失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 创建反馈
   * @param {object} data - 反馈信息
   * @returns {Promise} - 返回创建结果
   */
  const create = async (data) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await createFeedback(data)
      // 创建成功后刷新列表
      await fetchFeedbackList({ page: 1, limit: 10 })
      return res
    } catch (err) {
      error.value = err.message || '创建反馈失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 更新反馈状态
   * @param {object} data - 状态更新信息
   * @returns {Promise} - 返回更新结果
   */
  const updateStatus = async (data) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await updateFeedbackStatus(data)
      // 更新成功后刷新详情
      await fetchFeedbackDetail(data.id)
      // 刷新列表
      await fetchFeedbackList({ page: 1, limit: 10 })
      return res
    } catch (err) {
      error.value = err.message || '更新反馈状态失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  return {
    feedbackList,
    feedbackDetail,
    isLoading,
    error,
    fetchFeedbackList,
    fetchFeedbackDetail,
    create,
    updateStatus
  }
})
