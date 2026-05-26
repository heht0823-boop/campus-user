import { ref } from "vue";
import { onReachBottom, onPullDownRefresh } from "@dcloudio/uni-app";

/**
 * 通用分页列表组合函数。
 * @param {Object} options 配置项。
 * @param {Function} options.requestFn 分页请求函数，接收 page 和 pageSize。
 * @param {number} [options.pageSize=10] 每页数量。
 * @param {Function} options.getList 从响应中提取列表。
 * @param {Function} [options.getTotal] 从响应中提取总数。
 * @returns {Object} 分页状态与加载方法。
 */
export function usePagingList({ requestFn, pageSize = 10, getList, getTotal }) {
  const list = ref([]);
  const page = ref(1);
  const loading = ref(false);
  const refreshing = ref(false);
  const finished = ref(false);
  const error = ref(null);
  let loadingMore = false;

  // 首屏加载会重置列表状态，适合页面 onLoad/onShow 初始化。
  async function loadFirstPage() {
    loading.value = true;
    error.value = null;
    finished.value = false;
    page.value = 1;
    try {
      const res = await requestFn(1, pageSize);
      const items = getList(res) || [];
      list.value = items;
      if (items.length < pageSize) {
        finished.value = true;
      } else if (getTotal) {
        const total = getTotal(res) || 0;
        if (list.value.length >= total) {
          finished.value = true;
        }
      }
    } catch (err) {
      error.value = err;
      throw err;
    } finally {
      loading.value = false;
    }
  }

  // 触底加载下一页，loadingMore 用于避免短时间重复触发。
  async function loadMore() {
    if (loading.value || loadingMore || finished.value) return;
    loadingMore = true;
    loading.value = true;
    error.value = null;
    const nextPage = page.value + 1;
    try {
      const res = await requestFn(nextPage, pageSize);
      const items = getList(res) || [];
      list.value = list.value.concat(items);
      page.value = nextPage;
      if (items.length < pageSize) {
        finished.value = true;
      } else if (getTotal) {
        const total = getTotal(res) || 0;
        if (list.value.length >= total) {
          finished.value = true;
        }
      }
    } catch (err) {
      error.value = err;
    } finally {
      loading.value = false;
      loadingMore = false;
    }
  }

  // 下拉刷新只替换第一页数据，刷新失败时保留已有列表。
  async function refresh() {
    if (refreshing.value) return;
    refreshing.value = true;
    error.value = null;
    finished.value = false;
    page.value = 1;
    try {
      const res = await requestFn(1, pageSize);
      const items = getList(res) || [];
      list.value = items;
      if (items.length < pageSize) {
        finished.value = true;
      } else if (getTotal) {
        const total = getTotal(res) || 0;
        if (list.value.length >= total) {
          finished.value = true;
        }
      }
    } catch (err) {
      error.value = err;
    } finally {
      refreshing.value = false;
      uni.stopPullDownRefresh();
    }
  }

  // 页面切换筛选条件时可主动清空分页上下文。
  function reset() {
    list.value = [];
    page.value = 1;
    loading.value = false;
    refreshing.value = false;
    finished.value = false;
    error.value = null;
    loadingMore = false;
  }

  onReachBottom(() => {
    loadMore();
  });

  onPullDownRefresh(() => {
    refresh();
  });

  return {
    list,
    page,
    pageSize,
    loading,
    refreshing,
    finished,
    error,
    loadFirstPage,
    loadMore,
    refresh,
    reset,
  };
}
