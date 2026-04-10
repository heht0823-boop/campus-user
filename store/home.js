import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getHomeBanner, getHomeNoticeBar, getHomeQuickActions, getHomeNewsList } from '@/apis/home'

/**
 * 首页相关状态管理
 * 使用Pinia组合式API写法
 */
export const useHomeStore = defineStore('home', () => {
  // 状态
  const banners = ref([])
  const noticeBar = ref(null)
  const quickActions = ref([])
  const newsList = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  /**
   * 获取首页轮播图
   * @returns {Promise} - 返回轮播图数据
   */
  const fetchBanners = async () => {
    isLoading.value = true
    error.value = null
    try {
      const res = await getHomeBanner()
      banners.value = res.list
      return res
    } catch (err) {
      error.value = err.message || '获取首页轮播图失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 获取首页通知栏
   * @returns {Promise} - 返回通知栏数据
   */
  const fetchNoticeBar = async () => {
    isLoading.value = true
    error.value = null
    try {
      const res = await getHomeNoticeBar()
      noticeBar.value = res
      return res
    } catch (err) {
      error.value = err.message || '获取首页通知栏失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 获取首页快捷操作
   * @returns {Promise} - 返回快捷操作数据
   */
  const fetchQuickActions = async () => {
    isLoading.value = true
    error.value = null
    try {
      const res = await getHomeQuickActions()
      quickActions.value = res.list
      return res
    } catch (err) {
      error.value = err.message || '获取首页快捷操作失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 获取首页新闻列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回新闻列表
   */
  const fetchNewsList = async (params) => {
    isLoading.value = true
    error.value = null
    try {
      const res = await getHomeNewsList(params)
      newsList.value = res.list
      return res
    } catch (err) {
      error.value = err.message || '获取首页新闻列表失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  /**
   * 获取首页所有数据
   * @returns {Promise} - 返回首页所有数据
   */
  const fetchHomeData = async () => {
    isLoading.value = true
    error.value = null
    try {
      // 并行请求所有首页数据
      const [bannersRes, noticeBarRes, quickActionsRes, newsRes] = await Promise.all([
        getHomeBanner(),
        getHomeNoticeBar(),
        getHomeQuickActions(),
        getHomeNewsList({ page: 1, limit: 5 })
      ])

      // 更新状态
      banners.value = bannersRes.list
      noticeBar.value = noticeBarRes
      quickActions.value = quickActionsRes.list
      newsList.value = newsRes.list

      return {
        banners: bannersRes,
        noticeBar: noticeBarRes,
        quickActions: quickActionsRes,
        news: newsRes
      }
    } catch (err) {
      error.value = err.message || '获取首页数据失败'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  return {
    banners,
    noticeBar,
    quickActions,
    newsList,
    isLoading,
    error,
    fetchBanners,
    fetchNoticeBar,
    fetchQuickActions,
    fetchNewsList,
    fetchHomeData
  }
})
