import { defineStore } from "pinia";
import { ref } from "vue";
import { wxLogin, refreshToken } from "@/apis/auth";
import { useUserStore } from "@/store/user";

/**
 * 认证相关状态管理
 * 使用Pinia组合式API写法
 */
export const useAuthStore = defineStore("auth", () => {
  // 引入用户状态管理
  const userStore = useUserStore();
  // 状态
  const token = ref("");
  const userInfo = ref(null);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * 微信登录
   * @param {string} code - 微信小程序登录code
   * @returns {Promise} - 返回登录结果
   */
  const login = async (code) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await wxLogin(code);
      token.value = res.token;
      userInfo.value = res.userInfo;
      // 存储到本地
      uni.setStorageSync("token", res.token);
    } catch (err) {
      console.error("登录失败:", err);
      error.value = err.message || "登录失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 刷新Token
   * @returns {Promise} - 返回刷新结果
   */
  const refresh = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await refreshToken();
      token.value = res.token;
      // 存储到本地
      uni.setStorageSync("token", res.token);
      return res;
    } catch (err) {
      error.value = err.message || "刷新Token失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 登出
   */
  const logout = () => {
    token.value = "";
    userInfo.value = null;
    // 清理用户状态
    userStore.clearUserData();
    uni.removeStorageSync("token");
  };

  /**
   * 初始化Token
   */
  const initToken = () => {
    const storedToken = uni.getStorageSync("token");
    if (storedToken) {
      token.value = storedToken;
    }
  };

  return {
    token,
    userInfo,
    isLoading,
    error,
    login,
    refresh,
    logout,
    initToken,
  };
});
