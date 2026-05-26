import { SERVER_BASE } from "./config";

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
