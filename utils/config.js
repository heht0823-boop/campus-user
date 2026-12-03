const envOrigin =
  typeof process !== "undefined"
    ? process.env?.UNI_APP_API_ORIGIN || process.env?.VUE_APP_API_ORIGIN
    : "";
const storedOrigin = uni.getStorageSync("api_origin");
const SERVER_ORIGIN = String(storedOrigin || envOrigin || "http://127.0.0.1:3000").replace(/\/$/, "");
const API_PREFIX = "/api";

export const SERVER_BASE = SERVER_ORIGIN;
export const baseURL = `${SERVER_ORIGIN}${API_PREFIX}`;
export const timeout = 15000;
