import { ref } from "vue";
import { onReachBottom, onPullDownRefresh } from "@dcloudio/uni-app";

export function usePagingList({ requestFn, pageSize = 10, getList, getTotal }) {
  const list = ref([]);
  const page = ref(1);
  const loading = ref(false);
  const refreshing = ref(false);
  const finished = ref(false);
  const error = ref(null);
  let loadingMore = false;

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
