import { defineStore } from "pinia";
import { ref } from "vue";
import { createChatSession, getChatSessionMessages, getChatSessions, readChatSession, sendChatMessage } from "@/apis/chat";
import { toFullImageUrl } from "@/utils/upload";

function mapSession(item = {}) {
  return {
    sessionId: item.sessionId || item.id,
    userId1: item.userId1,
    userId2: item.userId2,
    targetUserId: item.targetUserId || item.otherUserId,
    otherUserId: item.otherUserId || item.targetUserId,
    otherUserName: item.otherUserName || item.nickname || item.username || "",
    otherUserAvatar: toFullImageUrl(item.otherUserAvatar || item.avatar || ""),
    lastMessage: item.lastMessage || "",
    lastMessageTime: item.lastMessageTime || "",
    unreadCount: item.unreadCount || 0,
  };
}

function mapMessage(item = {}) {
  return {
    id: item.id || item.msgId,
    sessionId: item.sessionId,
    senderId: item.senderId,
    receiverId: item.receiverId,
    msgType: item.msgType,
    content: item.content || "",
    fileUrl: item.fileUrl || "",
    voiceDuration: item.voiceDuration,
    status: item.status,
    createTime: item.createTime || "",
    isMine: Boolean(item.isMine),
  };
}

export const useChatStore = defineStore("chat", () => {
  const sessions = ref([]);
  const currentSession = ref(null);
  const messages = ref([]);
  const sentMessages = ref([]);
  const isLoading = ref(false);
  const error = ref(null);
  const total = ref(0);
  const page = ref(1);
  const size = ref(20);

  async function runWithLoading(task) {
    isLoading.value = true;
    error.value = null;
    try {
      return await task();
    } catch (err) {
      error.value = err;
      throw err;
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchSessions(params = {}) {
    const nextPage = params.page || 1;
    return runWithLoading(async () => {
      const res = await getChatSessions({ page: nextPage, pageSize: params.pageSize || size.value, ...params });
      const list = (res.list || []).map(mapSession);
      sessions.value = nextPage === 1 ? list : sessions.value.concat(list);
      total.value = res.total || 0;
      page.value = res.page || nextPage;
      size.value = res.pageSize || params.pageSize || size.value;
      return res;
    });
  }

  async function ensureSession(targetUserId) {
    if (!targetUserId) {
      throw new Error("目标用户ID不能为空");
    }
    const targetUserIdNum = Number(targetUserId);
    if (!targetUserIdNum || isNaN(targetUserIdNum)) {
      throw new Error("目标用户ID无效");
    }
    if (currentSession.value?.sessionId && (!targetUserId || String(currentSession.value.targetUserId || currentSession.value.otherUserId) === String(targetUserId))) return currentSession.value.sessionId;
    return runWithLoading(async () => {
      const res = await createChatSession({ targetUserId: targetUserIdNum });
      currentSession.value = mapSession(res);
      return currentSession.value.sessionId;
    });
  }

  function setSession(sessionId, session = {}) {
    currentSession.value = mapSession({ ...session, sessionId: Number(sessionId) });
    messages.value = [];
    sentMessages.value = [];
  }

  async function fetchMessages(sessionId, params = {}) {
    const nextPage = params.page || 1;
    return runWithLoading(async () => {
      const res = await getChatSessionMessages(sessionId, {
        page: nextPage,
        pageSize: params.pageSize || size.value,
        ...(params.beforeId ? { beforeId: params.beforeId } : {}),
      });
      if (res.session) currentSession.value = mapSession(res.session);
      const list = (res.list || []).map(mapMessage);
      messages.value = nextPage === 1 ? list : list.concat(messages.value);
      total.value = res.total || 0;
      page.value = res.page || nextPage;
      size.value = res.pageSize || params.pageSize || size.value;
      return res;
    });
  }

  async function markRead(sessionId) {
    return runWithLoading(() => readChatSession(sessionId));
  }

  async function sendText(targetUserId, content) {
    return runWithLoading(async () => {
      const sessionId = await ensureSession(targetUserId);
      const res = await sendChatMessage({ sessionId, msgType: 1, content });
      const message = mapMessage({ ...res, content, sessionId, msgType: 1, isMine: true });
      messages.value = messages.value.concat(message);
      sentMessages.value = sentMessages.value.concat(message);
      return message;
    });
  }

  return {
    sessions,
    currentSession,
    messages,
    sentMessages,
    isLoading,
    error,
    total,
    page,
    size,
    runWithLoading,
    fetchSessions,
    ensureSession,
    setSession,
    fetchMessages,
    markRead,
    sendText,
  };
});
