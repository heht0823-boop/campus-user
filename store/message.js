import { defineStore, ref } from "pinia";
import {
  getMessageList,
  readAllMessage,
  readMessage,
  getMessageUnreadCount,
} from "@/apis/message";

/**
 * 消息相关状态管理
 * 使用Pinia组合式API写法
 */
export const useMessageStore = defineStore("message", () => {
  // 状态
  const messages = ref([]);
  const unreadCount = ref(0);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 获取消息列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回消息列表
   */
  const fetchList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getMessageList(params);
      messages.value = res.list;
      return res;
    } catch (err) {
      error.value = err.message || "获取消息列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 全部标为已读
   * @returns {Promise} - 返回标记结果
   */
  const readAll = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await readAllMessage();
      // 标记成功后刷新消息列表
      await fetchList({});
      await fetchUnreadCount();
      return res;
    } catch (err) {
      error.value = err.message || "全部标为已读失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 单条标为已读
   * @param {string} id - 消息ID
   * @returns {Promise} - 返回标记结果
   */
  const read = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await readMessage(id);
      // 标记成功后刷新消息列表
      await fetchList({});
      await fetchUnreadCount();
      return res;
    } catch (err) {
      error.value = err.message || "单条标为已读失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取未读数量
   * @returns {Promise} - 返回未读消息总数
   */
  const fetchUnreadCount = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getMessageUnreadCount();
      unreadCount.value = res.count;
      return res;
    } catch (err) {
      error.value = err.message || "获取未读数量失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    messages,
    unreadCount,
    isLoading,
    error,
    fetchList,
    readAll,
    read,
    fetchUnreadCount,
  };
});
