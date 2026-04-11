import { defineStore } from 'pinia'
import { ref } from 'vue'
import { globalSearch } from '@/apis/search'

/**
 * 搜索相关状态管理
 * 使用Pinia组合式API写法
 */
export const useSearchStore = defineStore('search', () => {
  // 状态
  const searchResults = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  /**
   * 全局搜索
   * @param {object} params - 搜索参数
   * @returns {Promise} - 返回搜索结果
   */
  const search = async (params) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await globalSearch(params)
      // 因为拦截器已经处理了 res.data，所以直接使用 res
      searchResults.value = res
      return res
    } catch (err) {
      error.value = err.message || '搜索失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  return {
    searchResults,
    isLoading,
    error,
    search
  }
})
