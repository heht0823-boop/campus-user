import { defineStore } from "pinia";
import { loginByPassword, loginByWechat } from "@/apis/auth";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: uni.getStorageSync("user") || null,
    token: uni.getStorageSync("token") || "",
    isLoading: false,
    error: null,
  }),
  actions: {
    saveSession(res) {
      this.token = res.token || "";
      this.user = res.user || null;
      uni.setStorageSync("token", this.token);
      uni.setStorageSync("user", this.user);
    },
    async fetchPasswordLogin(form) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await loginByPassword(form);
        this.saveSession(res);
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async fetchWechatLogin() {
      this.isLoading = true;
      this.error = null;
      try {
        const loginRes = await uni.login({ provider: "weixin" });
        const res = await loginByWechat({ code: loginRes.code });
        this.saveSession(res);
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    logout() {
      this.user = null;
      this.token = "";
      uni.removeStorageSync("token");
      uni.removeStorageSync("user");
    },
  },
});
