import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getHomeData } from '@/apis/home'

/**
 * 首页相关状态管理
 * 使用Pinia组合式API写法
 */
export const useHomeStore = defineStore('home', () => {
  // 状态
  const homeData = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  /**
   * 获取首页数据
   * @returns {Promise} - 返回首页数据
   */
  const fetchHomeData = async () => {
    isLoading.value = true
    error.value = null
    try {
      const res = await getHomeData()
      homeData.value = res
      return res
    } catch (err) {
      error.value = err.message || '获取首页数据失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  return {
    homeData,
    isLoading,
    error,
    fetchHomeData
  }
})
