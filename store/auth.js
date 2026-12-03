import { defineStore, getActivePinia } from "pinia";
import { beginLoading, endLoading } from "@/utils/loadingCounter";
import { ref } from "vue";
import { loginByPassword, logoutSession } from "@/apis/auth";

export const useAuthStore = defineStore("auth", () => {
  const user = ref(uni.getStorageSync("user") || null);
  const token = ref(uni.getStorageSync("token") || "");
  const isLoading = ref(false);
  const error = ref(null);

  function saveSession(res) {
    if (!res?.token) {
      throw new Error("登录响应缺少 token");
    }
    // 切换账号时清空其他业务 store，避免把上一个账号的数据带到新会话。
    clearAllStores();
    token.value = res.token;
    user.value = res.user || null;
    uni.setStorageSync("token", token.value);
    uni.setStorageSync("user", user.value);
  }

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

  async function fetchPasswordLogin(form) {
    return runWithLoading(async () => {
      const res = await loginByPassword(form);
      saveSession(res);
      return res;
    });
  }

  function clearAllStores() {
    const pinia = getActivePinia();
    pinia?._s?.forEach((store) => {
      if (store.$id !== "auth" && typeof store.$resetSession === "function") {
        store.$resetSession();
      }
    });
  }

  async function logout() {
    try {
      if (token.value) await logoutSession();
    } catch (error) {
      // 本地退出必须始终可用，服务端离线时不阻断用户离开当前账号。
    }
    clearAllStores();
    user.value = null;
    token.value = "";
    uni.clearStorageSync();
  }

  return {
    user,
    token,
    isLoading,
    error,
    saveSession,
    fetchPasswordLogin,
    logout,
  };
});
