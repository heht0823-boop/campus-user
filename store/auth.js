import { defineStore } from "pinia";
import { ref } from "vue";
import { loginByPassword, loginByWechat } from "@/apis/auth";

export const useAuthStore = defineStore("auth", () => {
  const user = ref(uni.getStorageSync("user") || null);
  const token = ref(uni.getStorageSync("token") || "");
  const isLoading = ref(false);
  const error = ref(null);

  function saveSession(res) {
    if (!res?.token) {
      throw new Error("登录响应缺少 token");
    }
    token.value = res.token;
    user.value = res.user || null;
    uni.setStorageSync("token", token.value);
    uni.setStorageSync("user", user.value);
  }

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

  async function fetchPasswordLogin(form) {
    return runWithLoading(async () => {
      const res = await loginByPassword(form);
      saveSession(res);
      return res;
    });
  }

  async function fetchWechatLogin() {
    return runWithLoading(async () => {
      const loginRes = await uni.login({ provider: "weixin" });
      const res = await loginByWechat({ code: loginRes.code });
      saveSession(res);
      return res;
    });
  }

  function logout() {
    user.value = null;
    token.value = "";
    uni.removeStorageSync("token");
    uni.removeStorageSync("user");
  }

  return {
    user,
    token,
    isLoading,
    error,
    saveSession,
    fetchPasswordLogin,
    fetchWechatLogin,
    logout,
  };
});
