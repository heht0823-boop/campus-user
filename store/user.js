import { defineStore } from "pinia";
import {
  createAddress,
  deleteAddress,
  followUser,
  getAddresses,
  getNotifySettings,
  getProfile,
  getPublicProfile,
  setDefaultAddress,
  submitRealNameAuth,
  updateNotifySetting,
  updateProfile,
} from "@/apis/user";

const DEFAULT_IMAGE = "";

function mapUser(user = {}) {
  return {
    id: user.id,
    role: user.role,
    studentId: user.studentId || "",
    name: user.name || "",
    college: user.college || "",
    major: user.major || "",
    classId: user.classId,
    className: user.className || "",
    avatar: user.avatar || DEFAULT_IMAGE,
    email: user.email || "",
    phone: user.phone || "",
    gender: user.gender,
    authStatus: user.authStatus,
    isOnline: user.isOnline,
    createTime: user.createTime || "",
  };
}

export const useUserStore = defineStore("user", {
  state: () => ({
    detail: null,
    recentPosts: [],
    notifySettings: null,
    addresses: [],
    publicProfile: null,
    publicPosts: [],
    isLoading: false,
    error: null,
  }),
  actions: {
    async fetchProfile(force = false) {
      if (this.detail && !force) return this.detail;
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getProfile();
        this.detail = mapUser(res.user);
        this.recentPosts = Array.isArray(res.recentPosts) ? res.recentPosts : [];
        return this.detail;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async fetchNotifySettings(force = false) {
      if (this.notifySettings && !force) return this.notifySettings;
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getNotifySettings();
        this.notifySettings = res;
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async fetchPublicProfile(userId) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getPublicProfile(userId);
        this.publicProfile = mapUser(res.user);
        this.publicProfile = {
          ...this.publicProfile,
          bio: res.user?.bio || "",
          isFollowed: Boolean(res.user?.isFollowed),
          publishCount: res.user?.publishCount || 0,
          likeCount: res.user?.likeCount || 0,
        };
        this.publicPosts = Array.isArray(res.posts) ? res.posts : [];
        return this.publicProfile;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async toggleFollow(userId) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await followUser(userId);
        if (this.publicProfile && String(this.publicProfile.id) === String(userId)) {
          this.publicProfile = { ...this.publicProfile, isFollowed: Boolean(res.isFollowed) };
        }
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async saveProfile(data) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await updateProfile(data);
        this.detail = mapUser({ ...this.detail, ...res });
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async fetchAddresses(force = false) {
      if (this.addresses.length && !force) return this.addresses;
      this.isLoading = true;
      this.error = null;
      try {
        const res = await getAddresses();
        this.addresses = Array.isArray(res.list) ? res.list : [];
        return this.addresses;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async createAddress(data) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await createAddress(data);
        await this.fetchAddresses(true);
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async setDefaultAddress(addressId) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await setDefaultAddress({ addressId });
        await this.fetchAddresses(true);
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async deleteAddress(addressId) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await deleteAddress(addressId);
        await this.fetchAddresses(true);
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async saveNotifySetting(settingKey, status) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await updateNotifySetting({ settingKey, status });
        this.notifySettings = { ...(this.notifySettings || {}), [settingKey]: status ? 1 : 0, ...res };
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
    async submitAuth(data) {
      this.isLoading = true;
      this.error = null;
      try {
        const res = await submitRealNameAuth(data);
        await this.fetchProfile(true);
        return res;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.isLoading = false;
      }
    },
  },
});
