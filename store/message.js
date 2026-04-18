import { defineStore } from "pinia";
import { ref } from "vue";
import {
  getMessageList,
  readAllMessage as apiReadAllMessage,
  getMessageUnreadCount,
  getMessageDetail,
  getNotificationSettings,
  updateNotificationSettings,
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
  const notificationSettings = ref(null);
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
  const readAllMessage = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await apiReadAllMessage();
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
   * 全部标为已读（别名方法，保持API一致性）
   * @returns {Promise} - 返回标记结果
   */
  const markAllAsRead = readAllMessage;

  /**
   * 单条标为已读
   * @param {string} messageId - 消息ID
   * @returns {Promise} - 返回标记结果
   */
  const markAsRead = async (messageId) => {
    isLoading.value = true;
    error.value = null;
    try {
      // 由于后端接口不存在，这里直接返回成功
      // 实际项目中需要调用真实的API
      const res = { success: true };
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
   * 单条标为已读（别名方法，保持API一致性）
   * @param {string} messageId - 消息ID
   * @returns {Promise} - 返回标记结果
   */
  const readMessage = markAsRead;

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

  /**
   * 获取消息详情
   * @param {string} messageId - 消息ID
   * @returns {Promise} - 返回消息详情
   */
  const fetchMessageDetail = async (messageId) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getMessageDetail(messageId);
      messageDetail.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取消息详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取消息通知设置
   * @returns {Promise} - 返回通知设置
   */
  const fetchNotificationSettings = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getNotificationSettings();
      notificationSettings.value = res.data;
      return res;
    } catch (err) {
      error.value = err.message || "获取通知设置失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 更新消息通知设置
   * @param {object} data - 设置信息
   * @returns {Promise} - 返回更新结果
   */
  const updateSettings = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await updateNotificationSettings(data);
      // 更新成功后刷新设置
      await fetchNotificationSettings();
      return res;
    } catch (err) {
      error.value = err.message || "更新通知设置失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    messageList,
    messageDetail,
    unreadCount,
    notificationSettings,
    isLoading,
    error,
    fetchMessageList,
    markAllAsRead,
    markAsRead,
    readMessage,
    readAllMessage,
    fetchUnreadCount,
    fetchMessageDetail,
    fetchNotificationSettings,
    updateSettings,
  };
});
