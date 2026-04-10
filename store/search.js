import { defineStore, ref } from "pinia";
import { globalSearch } from "@/apis/search";

/**
 * 搜索相关状态管理
 * 使用Pinia组合式API写法
 */
export const useSearchStore = defineStore("search", () => {
  // 状态
  const searchResults = ref([]);
  const keyword = ref("");
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 全局搜索
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回搜索结果
   */
  const search = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await globalSearch(params);
      searchResults.value = res.list;
      keyword.value = params.keyword;
      return res;
    } catch (err) {
      error.value = err.message || "搜索失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 清空搜索结果
   */
  const clearResults = () => {
    searchResults.value = [];
    keyword.value = "";
  };

  return {
    searchResults,
    keyword,
    isLoading,
    error,
    search,
    clearResults,
  };
});
