import { defineStore } from "pinia";
import { ref } from "vue";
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
  const messageList = ref([]);
  const messageDetail = ref(null);
  const unreadCount = ref(0);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 获取消息列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回消息列表
   */
  const fetchMessageList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getMessageList(params);
      messageList.value = res.list;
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
  const markAllAsRead = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await readAllMessage();
      // 标记成功后刷新列表
      await fetchMessageList({ page: 1, limit: 10 });
      // 刷新未读数量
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
   * @param {string} messageId - 消息ID
   * @returns {Promise} - 返回标记结果
   */
  const markAsRead = async (messageId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await readMessage(messageId);
      // 标记成功后刷新列表
      await fetchMessageList({ page: 1, limit: 10 });
      // 刷新未读数量
      await fetchUnreadCount();
      return res;
    } catch (err) {
      error.value = err.message || "标为已读失败";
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
    messageList,
    messageDetail,
    unreadCount,
    isLoading,
    error,
    fetchMessageList,
    markAllAsRead,
    markAsRead,
    fetchUnreadCount,
  };
});
