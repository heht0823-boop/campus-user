import { defineStore } from "pinia";
import { beginLoading, endLoading } from "@/utils/loadingCounter";
import { ref } from "vue";
import { createChatSession, getChatSessionMessages, getChatSessions, readChatSession, recallChatMessage, sendChatMessage } from "@/apis/chat";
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
    content: Number(item.status) === 0 ? "消息已撤回" : (item.content || ""),
    fileUrl: item.fileUrl || "",
    voiceDuration: item.voiceDuration,
    status: item.status,
    isRead: Number(item.isRead || 0),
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
    beginLoading(isLoading);
    error.value = null;
    try {
      return await task();
    } catch (err) {
      error.value = err;
      throw err;
    } finally {
      endLoading(isLoading);
    }
  }

  async function fetchSessions(params = {}) {
    const nextPage = params.page || 1;
    return runWithLoading(async () => {
      const res = await getChatSessions({ page: nextPage, pageSize: params.pageSize || size.value, ...params });
      const list = (res.list || []).map(mapSession);
      sessions.value = nextPage === 1 ? list : sessions.value.concat(list);
      if (!params.beforeId) total.value = res.total || 0;
      page.value = params.beforeId ? page.value : (res.page || nextPage);
      size.value = res.pageSize || params.pageSize || size.value;
      return res;
    });
  }

  async function ensureSession(targetUserId) {
    if (currentSession.value?.sessionId && !targetUserId) return currentSession.value.sessionId;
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
      if (params.beforeId) {
        const currentIds = new Set(messages.value.map((item) => String(item.id)));
        messages.value = list.filter((item) => !currentIds.has(String(item.id))).concat(messages.value);
      } else if (params.poll) {
        // 轮询更新最近消息和撤回状态，同时保留已向上翻页加载的历史。
        const incoming = new Map(list.map((item) => [String(item.id), item]));
        const merged = messages.value.map((item) => incoming.get(String(item.id)) || item);
        const knownIds = new Set(merged.map((item) => String(item.id)));
        messages.value = merged.concat(list.filter((item) => !knownIds.has(String(item.id))));
      } else {
        messages.value = nextPage === 1 ? list : list.concat(messages.value);
      }
      total.value = res.total || 0;
      page.value = res.page || nextPage;
      size.value = res.pageSize || params.pageSize || size.value;
      return res;
    });
  }

  async function markRead(sessionId) {
    const res = await runWithLoading(() => readChatSession(sessionId));
    messages.value = messages.value.map((item) =>
      !item.isMine ? { ...item, isRead: 1 } : item,
    );
    return res;
  }

  async function sendText(targetUserId, content) {
    return runWithLoading(async () => {
      const sessionId = currentSession.value?.sessionId || await ensureSession(targetUserId);
      const res = await sendChatMessage({ sessionId, msgType: 1, content });
      const message = mapMessage({ ...res, content, sessionId, msgType: 1, isMine: true });
      messages.value = messages.value.concat(message);
      sentMessages.value = sentMessages.value.concat(message);
      return message;
    });
  }

  async function recallMessage(msgId) {
    const res = await recallChatMessage({ msgId });
    messages.value = messages.value.map((item) =>
      String(item.id) === String(msgId)
        ? { ...item, status: 0, content: "消息已撤回", isRead: 1 }
        : item,
    );
    return res;
  }

  function $resetSession() {
    sessions.value = [];
    currentSession.value = null;
    messages.value = [];
    sentMessages.value = [];
    isLoading.value = false;
    error.value = null;
    total.value = 0;
    page.value = 1;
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
    recallMessage,
    sendText,
    $resetSession,
  };
});
