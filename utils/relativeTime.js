export function formatRelativeTime(value) {
  if (!value) return "发布时间未知";
  const timestamp = new Date(value).getTime();
  if (!Number.isFinite(timestamp)) return "发布时间未知";
  const diff = Math.max(0, Date.now() - timestamp);
  if (diff < 60000) return "刚刚发布";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前发布`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前发布`;
  if (diff < 7 * 86400000) return `${Math.floor(diff / 86400000)}天前发布`;
  return `${new Date(timestamp).getFullYear()}-${String(new Date(timestamp).getMonth() + 1).padStart(2, "0")}-${String(new Date(timestamp).getDate()).padStart(2, "0")}发布`;
}
