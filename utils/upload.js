import { SERVER_BASE } from "./config";
import request from "./request";

/**
 * 判断图片地址是否已经是可直接展示的远程资源。
 * @param {string} value 待判断的图片地址。
 * @returns {boolean} 是否为远程地址、服务端上传路径或 data URI。
 */
function isRemoteUrl(value) {
  if (typeof value !== "string") return false;
  return /^(https?:\/\/(?!tmp\/)|\/uploads\/|data:)/i.test(value);
}

/**
 * 将后端返回的相对图片路径补齐为完整地址。
 * @param {string} path 图片路径。
 * @returns {string} 可用于 image 组件的地址。
 */
export function toFullImageUrl(path) {
  if (typeof path !== "string" || !path) return path;
  if (/^https?:\/\//i.test(path)) return path;
  if (/^data:/i.test(path)) return path;
  if (/^\//.test(path)) return `${SERVER_BASE}${path}`;
  return path;
}

/**
 * 判断路径是否为本地待上传文件。
 * @param {string} value 文件路径。
 * @returns {boolean} 是否需要走上传接口。
 */
export function isLocalUploadPath(value) {
  if (typeof value !== "string") return false;
  const path = value.trim();
  if (!path) return false;
  if (isRemoteUrl(path)) return false;
  return (
    /^wxfile:\/\//i.test(path) ||
    /^file:\/\//i.test(path) ||
    /^blob:\/\//i.test(path) ||
    /^https?:\/\/tmp\//i.test(path) ||
    /^[a-zA-Z]:[\\/]/.test(path) ||
    /^\/(tmp|var|private|storage|sdcard)\//i.test(path) ||
    /^(_doc|_www|tmp)\//i.test(path)
  );
}

/**
 * 将图片列表拆分为本地文件和已上传远程地址。
 * @param {Array<string>} files 图片路径列表。
 * @returns {{localFiles:Array<string>,remoteUrls:Array<string>}} 上传拆分结果。
 */
export function splitUploadFiles(files) {
  const list = Array.isArray(files) ? files : [];
  return {
    localFiles: list.filter(isLocalUploadPath),
    remoteUrls: list.filter(
      (item) =>
        typeof item === "string" && item.trim() && !isLocalUploadPath(item),
    ),
  };
}

/**
 * 检查图片列表中是否包含本地待上传文件。
 * @param {Array<string>} files 图片路径列表。
 * @returns {boolean} 是否包含本地文件。
 */
export function hasLocalUploadFiles(files) {
  return splitUploadFiles(files).localFiles.length > 0;
}

/**
 * 将本地文件逐个上传到通用上传接口，并返回后端可保存的图片 URL。
 *
 * 发布类接口本身会创建业务记录，因此不能把多张图片直接循环提交到发布接口；
 * 应先上传图片，再把 URL 数组随业务表单一次性提交。
 *
 * @param {Array<string>} files 本地文件路径列表。
 * @param {Object} [options] 上传配置。
 * @param {number} [options.limit=3] 最多上传数量。
 * @returns {Promise<Array<string>>} 上传成功后的 URL 列表。
 */
export async function uploadLocalFiles(files, options = {}) {
  const limit = options.limit || 3;
  const localFiles = Array.isArray(files) ? files.slice(0, limit) : [];
  const urls = [];

  for (const file of localFiles) {
    const result = await request.upload(
      "/upload/upload",
      { file },
      { hideLoading: true },
    );
    const url = result?.url || result;
    if (url) urls.push(url);
  }

  return urls;
}
