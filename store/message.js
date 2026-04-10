import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getMessageList, getMessageDetail, updateMessageStatus } from '@/apis/message'

/**
 * 消息相关状态管理
 * 使用Pinia组合式API写法
 */
export const useMessageStore = defineStore('message', () => {
  // 状态
  const messageList = ref([])
  const messageDetail = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  /**
   * 获取消息列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回消息列表
   */
  const fetchMessageList = async (params) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await getMessageList(params)
      messageList.value = res.list
      return res
    } catch (err) {
      error.value = err.message || '获取消息列表失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 获取消息详情
   * @param {string} messageId - 消息ID
   * @returns {Promise} - 返回消息详情
   */
  const fetchMessageDetail = async (messageId) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await getMessageDetail(messageId)
      messageDetail.value = res
      // 自动标记为已读
      if (res.status === 0) {
        await updateMessageStatus({ id: messageId, status: 1 })
      }
      return res
    } catch (err) {
      error.value = err.message || '获取消息详情失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 更新消息状态
   * @param {object} data - 状态更新信息
   * @returns {Promise} - 返回更新结果
   */
  const updateStatus = async (data) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await updateMessageStatus(data)
      // 更新成功后刷新列表
      await fetchMessageList({ page: 1, limit: 10 })
      return res
    } catch (err) {
      error.value = err.message || '更新消息状态失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  return {
    messageList,
    messageDetail,
    isLoading,
    error,
    fetchMessageList,
    fetchMessageDetail,
    updateStatus
  }
})
