import { defineStore } from "pinia";
import { beginLoading, endLoading } from "@/utils/loadingCounter";
import { ref } from "vue";
import {
  createAddress as createAddressApi,
  deleteAddress as deleteAddressApi,
  followUser,
  getAddresses,
  getNotifySettings,
  getProfile,
  getPublicProfile,
  setDefaultAddress as setDefaultAddressApi,
  submitRealNameAuth,
  updateAddress as updateAddressApi,
  updateNotifySetting,
  updateProfile,
} from "@/apis/user";
import { toFullImageUrl } from "@/utils/upload";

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
    avatar: toFullImageUrl(user.avatar || DEFAULT_IMAGE),
    email: user.email || "",
    phone: user.phone || "",
    gender: user.gender,
    authStatus: Number(user.authStatus || 0),
    isOnline:
      user.isOnline === true || Number(user.isOnline || 0) === 1 ? 1 : 0,
    createTime: user.createTime || "",
  };
}

function mapNotifySettings(settings = {}) {
  return {
    systemNotify: Number(settings.systemNotify ?? settings.system ?? 0),
    orderNotify: Number(settings.orderNotify ?? settings.order ?? 0),
    commentNotify: Number(settings.commentNotify ?? settings.comment ?? 0),
    likeNotify: Number(settings.likeNotify ?? settings.like ?? 0),
  };
}

function mapAddress(item = {}) {
  return {
    id: item.id,
    contactName: item.contactName || "",
    contactPhone: item.contactPhone || "",
    province: item.province || "",
    city: item.city || "",
    district: item.district || "",
    detailAddress: item.detailAddress || "",
    tag: item.tag || "",
    isDefault: Number(item.isDefault || 0),
    createTime: item.createTime || "",
  };
}

export const useUserStore = defineStore("user", () => {
  const detail = ref(null);
  const recentPosts = ref([]);
  const notifySettings = ref(null);
  const addresses = ref([]);
  const publicProfile = ref(null);
  const publicPosts = ref([]);
  const isLoading = ref(false);
  const error = ref(null);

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

  async function fetchProfile(force = false) {
    if (detail.value && !force) return detail.value;
    return runWithLoading(async () => {
      const res = await getProfile();
      detail.value = mapUser(res.user);
      recentPosts.value = Array.isArray(res.recentPosts) ? res.recentPosts : [];
      return detail.value;
    });
  }

  async function fetchNotifySettings(force = false) {
    if (notifySettings.value && !force) return notifySettings.value;
    return runWithLoading(async () => {
      const res = await getNotifySettings();
      notifySettings.value = mapNotifySettings(res);
      return notifySettings.value;
    });
  }

  async function fetchPublicProfile(userId) {
    return runWithLoading(async () => {
      const res = await getPublicProfile(userId);
      publicProfile.value = {
        ...mapUser(res.user),
        bio: res.user?.bio || "",
        isFollowed: Boolean(res.user?.isFollowed),
        publishCount: res.user?.publishCount || 0,
        likeCount: res.user?.likeCount || 0,
      };
      publicPosts.value = Array.isArray(res.posts) ? res.posts : [];
      return publicProfile.value;
    });
  }

  async function toggleFollow(userId) {
    return runWithLoading(async () => {
      const res = await followUser(userId);
      if (
        publicProfile.value &&
        String(publicProfile.value.id) === String(userId)
      ) {
        publicProfile.value = {
          ...publicProfile.value,
          isFollowed: Boolean(res.isFollowed),
        };
      }
      return res;
    });
  }

  async function saveProfile(data) {
    return runWithLoading(async () => {
      const res = await updateProfile(data);
      detail.value = mapUser({ ...detail.value, ...res });
      return res;
    });
  }

  async function fetchAddresses(force = false) {
    if (addresses.value.length && !force) return addresses.value;
    return runWithLoading(async () => {
      const res = await getAddresses();
      addresses.value = Array.isArray(res.list) ? res.list.map(mapAddress) : [];
      return addresses.value;
    });
  }

  async function createAddress(data) {
    return runWithLoading(async () => {
      const res = await createAddressApi(data);
      await fetchAddresses(true);
      return res;
    });
  }

  async function setDefaultAddress(addressId) {
    return runWithLoading(async () => {
      const res = await setDefaultAddressApi({ addressId });
      await fetchAddresses(true);
      return res;
    });
  }

  async function updateAddress(addressId, data) {
    return runWithLoading(async () => {
      const res = await updateAddressApi(addressId, data);
      await fetchAddresses(true);
      return res;
    });
  }

  async function deleteAddress(addressId) {
    return runWithLoading(async () => {
      const res = await deleteAddressApi(addressId);
      await fetchAddresses(true);
      return res;
    });
  }

  async function saveNotifySetting(settingKey, status) {
    return runWithLoading(async () => {
      const res = await updateNotifySetting({ settingKey, status });
      notifySettings.value = mapNotifySettings({
        ...(notifySettings.value || {}),
        [settingKey]: status ? 1 : 0,
        ...res,
      });
      return res;
    });
  }

  async function submitAuth(data) {
    return runWithLoading(async () => {
      const res = await submitRealNameAuth(data);
      await fetchProfile(true);
      return res;
    });
  }

  function $resetSession() {
    detail.value = null;
    recentPosts.value = [];
    notifySettings.value = null;
    addresses.value = [];
    publicProfile.value = null;
    publicPosts.value = [];
    isLoading.value = false;
    error.value = null;
  }

  return {
    detail,
    recentPosts,
    notifySettings,
    addresses,
    publicProfile,
    publicPosts,
    isLoading,
    error,
    fetchProfile,
    fetchNotifySettings,
    fetchPublicProfile,
    toggleFollow,
    saveProfile,
    fetchAddresses,
    createAddress,
    setDefaultAddress,
    updateAddress,
    deleteAddress,
    saveNotifySetting,
    submitAuth,
    $resetSession,
  };
});
