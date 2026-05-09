function isRemoteUrl(value) {
  if (typeof value !== "string") return false;
  return /^(https?:\/\/(?!tmp\/)|\/uploads\/|data:)/i.test(value);
}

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

export function hasLocalUploadFiles(files) {
  return splitUploadFiles(files).localFiles.length > 0;
}
