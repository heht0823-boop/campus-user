import request from "@/utils/request";
import { isLocalUploadPath } from "@/utils/upload";

/**
 * 获取当前用户资料。
 * @returns {Promise<{user:Object,recentPosts:Array}>} 用户资料与近期动态。
 */
export function getProfile() {
  return request.get("/users/profile");
}

/**
 * 获取用户公开主页。
 * @param {number|string} userId 目标用户 ID，必填。
 * @returns {Promise<{user:Object,posts:Array}>} 用户公开资料与动态。
 */
export function getPublicProfile(userId) {
  return request.get(`/users/${userId}/public-profile`);
}

/**
 * 关注或取消关注用户。
 * @param {number|string} userId 目标用户 ID，必填。
 * @returns {Promise<{userId:number,isFollowed:boolean,message:string}>} 关注状态。
 */
export function followUser(userId) {
  return request.post(`/users/${userId}/follow`);
}

/**
 * 更新当前用户资料。
 * @param {Object} data 请求体。
 * @param {string} [data.avatar] 头像 URL。
 * @param {string} [data.nickname] 昵称，后端会写入 name。
 * @param {string} [data.phone] 手机号。
 * @param {number} [data.gender] 性别：0女 1男 2未设置。
 * @returns {Promise<Object>} 更新后的用户资料片段。
 */
export function updateProfile(data) {
  if (isLocalUploadPath(data?.avatar)) {
    const { avatar, ...restData } = data;
    return request.upload("/users/profile", { ...restData, file: avatar }, { method: "PUT", fieldName: "avatar" });
  }
  return request.put("/users/profile", data);
}

/**
 * 获取通知设置。
 * @returns {Promise<{systemNotify:number,orderNotify:number,commentNotify:number,likeNotify:number}>} 通知设置。
 */
export function getNotifySettings() {
  return request.get("/users/notify-settings");
}

/**
 * 更新单项通知设置。
 * @param {Object} data 请求体。
 * @param {"systemNotify"|"orderNotify"|"commentNotify"|"likeNotify"} data.settingKey 设置键，必填。
 * @param {boolean} data.status 是否开启，必填。
 * @returns {Promise<Object>} 更新后的设置片段。
 */
export function updateNotifySetting(data) {
  return request.put("/users/notify-settings", data);
}

/**
 * 提交实名认证。
 * @param {Object} data 请求体。
 * @param {string} data.realName 真实姓名，必填。
 * @param {string} data.studentId 学号，必填。
 * @param {string} data.idCard 身份证号，必填。
 * @param {string} data.department 学院，必填。
 * @param {string} data.major 专业，必填。
 * @returns {Promise<{authStatus:number,message:string}>} 认证结果。
 */
export function submitRealNameAuth(data) {
  return request.post("/users/real-name-auth", data);
}

/**
 * 获取用户地址列表。
 * @returns {Promise<{list:Array}>} 地址列表。
 */
export function getAddresses() {
  return request.get("/users/addresses");
}

/**
 * 新增用户地址。
 * @param {Object} data 请求体。
 * @param {string} data.contactName 联系人，必填。
 * @param {string} data.contactPhone 联系电话，必填。
 * @param {string} data.province 省，必填。
 * @param {string} data.city 市，必填。
 * @param {string} data.district 区，必填。
 * @param {string} data.detailAddress 详细地址，必填。
 * @param {string} [data.tag] 地址标签。
 * @param {number} [data.isDefault] 是否默认地址，1 表示默认。
 * @returns {Promise<Object>} 新增地址。
 */
export function createAddress(data) {
  return request.post("/users/addresses", data);
}

/**
 * 设置默认地址。
 * @param {Object} data 请求体。
 * @param {number} data.addressId 地址 ID，必填。
 * @returns {Promise<{addressId:number,isDefault:number,message:string}>} 设置结果。
 */
export function setDefaultAddress(data) {
  return request.put("/users/addresses/default", data);
}

/**
 * 更新用户地址。
 * @param {number|string} addressId 地址 ID，必填。
 * @param {Object} data 请求体；字段同新增地址，均可选。
 * @returns {Promise<Object>} 更新后的地址。
 */
export function updateAddress(addressId, data) {
  return request.put(`/users/addresses/${addressId}`, data);
}

/**
 * 删除用户地址。
 * @param {number|string} addressId 地址 ID，必填。
 * @returns {Promise<{success:boolean,message:string}>} 删除结果。
 */
export function deleteAddress(addressId) {
  return request.delete(`/users/addresses/${addressId}`);
}
