import { defineStore } from "pinia";
import { ref } from "vue";
import { getHomeBanner, getHomeNoticeBar, getHomeNewsFeed } from "@/apis/home";

/**
 * 首页相关状态管理
 * 使用Pinia组合式API写法
 */
export const useHomeStore = defineStore("home", () => {
  // 状态
  const banners = ref([]);
  const noticeBar = ref(null);
  const newsList = ref([]);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 获取首页轮播图
   * @returns {Promise} - 返回轮播图数据
   */
  const fetchBanners = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getHomeBanner();
      banners.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取首页轮播图失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取首页通知栏
   * @returns {Promise} - 返回通知栏数据
   */
  const fetchNoticeBar = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getHomeNoticeBar();
      noticeBar.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取首页通知栏失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取首页新闻列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回新闻列表
   */
  const fetchNewsList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getHomeNewsFeed(params);
      newsList.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取首页新闻列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取首页所有数据
   * @returns {Promise} - 返回首页所有数据
   */
  const fetchHomeData = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      // 并行请求所有首页数据
      const [bannersRes, noticeBarRes, newsRes] = await Promise.all([
        getHomeBanner(),
        getHomeNoticeBar(),
        getHomeNewsFeed({ page: 1, limit: 5 }),
      ]);

      // 更新状态
      banners.value = bannersRes.list;
      noticeBar.value = noticeBarRes;
      newsList.value = newsRes.list;

      return {
        banners: bannersRes,
        noticeBar: noticeBarRes,
        news: newsRes,
      };
    } catch (err) {
      error.value = err.message || "获取首页数据失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    banners,
    noticeBar,
    newsList,
    isLoading,
    error,
    fetchBanners,
    fetchNoticeBar,
    fetchNewsList,
    fetchHomeData,
  };
});
