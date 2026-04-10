import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getSecondhandList, getSecondhandDetail, createSecondhand, updateSecondhandStatus, collectSecondhand, likeSecondhand } from '@/apis/secondhand'

/**
 * 二手交易相关状态管理
 * 使用Pinia组合式API写法
 */
export const useSecondhandStore = defineStore('secondhand', () => {
  // 状态
  const secondhandList = ref([])
  const secondhandDetail = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  /**
   * 获取二手交易列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回二手交易列表
   */
  const fetchSecondhandList = async (params) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await getSecondhandList(params)
      secondhandList.value = res.list
      return res
    } catch (err) {
      error.value = err.message || '获取二手交易列表失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 获取二手交易详情
   * @param {string} secondhandId - 二手交易ID
   * @returns {Promise} - 返回二手交易详情
   */
  const fetchSecondhandDetail = async (secondhandId) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await getSecondhandDetail(secondhandId)
      secondhandDetail.value = res
      return res
    } catch (err) {
      error.value = err.message || '获取二手交易详情失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 创建二手交易
   * @param {object} data - 二手交易信息
   * @returns {Promise} - 返回创建结果
   */
  const create = async (data) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await createSecondhand(data)
      // 创建成功后刷新列表
      await fetchSecondhandList({ page: 1, limit: 10 })
      return res
    } catch (err) {
      error.value = err.message || '创建二手交易失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 更新二手交易状态
   * @param {string} secondhandId - 二手交易ID
   * @returns {Promise} - 返回更新结果
   */
  const updateStatus = async (secondhandId) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await updateSecondhandStatus(secondhandId)
      // 更新成功后刷新详情
      await fetchSecondhandDetail(secondhandId)
      // 刷新列表
      await fetchSecondhandList({ page: 1, limit: 10 })
      return res
    } catch (err) {
      error.value = err.message || '更新二手交易状态失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 收藏/取消收藏
   * @param {string} secondhandId - 二手交易ID
   * @returns {Promise} - 返回收藏状态
   */
  const collect = async (secondhandId) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await collectSecondhand(secondhandId)
      // 收藏成功后刷新详情
      await fetchSecondhandDetail(secondhandId)
      return res
    } catch (err) {
      error.value = err.message || '收藏操作失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 点赞/取消点赞
   * @param {string} secondhandId - 二手交易ID
   * @returns {Promise} - 返回点赞状态和最新点赞数
   */
  const like = async (secondhandId) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await likeSecondhand(secondhandId)
      // 点赞成功后刷新详情
      await fetchSecondhandDetail(secondhandId)
      return res
    } catch (err) {
      error.value = err.message || '点赞操作失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  return {
    secondhandList,
    secondhandDetail,
    isLoading,
    error,
    fetchSecondhandList,
    fetchSecondhandDetail,
    create,
    updateStatus,
    collect,
    like
  }
})
