import { defineStore } from "pinia";
import { createChatSession, getChatSessions, sendChatMessage } from "@/apis/chat";

function mapSession(item = {}) {
  return {
    sessionId: item.sessionId || item.id,
    userId1: item.userId1,
    userId2: item.userId2,
    targetUserId: item.targetUserId,
    lastMessage: item.lastMessage || "",
    lastMessageTime: item.lastMessageTime || "",
    createTime: item.createTime || "",
    avatar: item.avatar || "http://default.png",
    nickname: item.nickname || item.username || "",
  };
}

function mapMessage(item = {}) {
  return {
    id: item.id || item.msgId,
    sessionId: item.sessionId,
    msgType: item.msgType,
    content: item.content || "",
    voiceDuration: item.voiceDuration,
    createTime: item.createTime || item.sendTime || "",
    isMine: Boolean(item.isMine),
  };
}

export const useChatStore = defineStore("chat", {
  state: () => ({
    sessions: [],
    currentSession: null,
    sentMessages: [],
    isLoading: false,
    error: null,
    total: 0,
    page: 1,
    size: 20,
  }),
  actions: {
    async runWithLoading(task) {
      this.isLoading = true;
      this.error = null;
      try {
        return await task();
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async fetchSessions(params = {}) {
      const page = params.page || 1;
      return this.runWithLoading(async () => {
        const res = await getChatSessions({ page, pageSize: params.pageSize || this.size, ...params });
        const list = (res.list || []).map(mapSession);
        this.sessions = page === 1 ? list : this.sessions.concat(list);
        this.total = res.total || 0;
        this.page = res.page || page;
        this.size = res.pageSize || params.pageSize || this.size;
        return res;
      });
    },
    async ensureSession(targetUserId) {
      if (this.currentSession?.sessionId) return this.currentSession.sessionId;
      return this.runWithLoading(async () => {
        const res = await createChatSession({ targetUserId: Number(targetUserId) });
        this.currentSession = mapSession(res);
        return this.currentSession.sessionId;
      });
    },
    setSession(sessionId) {
      this.currentSession = { sessionId: Number(sessionId) };
      this.sentMessages = [];
    },
    async sendText(targetUserId, content) {
      return this.runWithLoading(async () => {
        const sessionId = await this.ensureSession(targetUserId);
        const res = await sendChatMessage({ sessionId, msgType: 1, content });
        const message = mapMessage({ ...res, content, sessionId, msgType: 1, isMine: true });
        this.sentMessages = this.sentMessages.concat(message);
        return message;
      });
    },
  },
});
