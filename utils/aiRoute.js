import {
  VALID_ROUTES,
  TAB_ROUTES,
  ROUTE_ICON_MAP,
  VALID_ICONS,
  FALLBACK_ICON,
} from "@/data/knowledge/campusKnowledge";

/**
 * 路由二次校验，确保 AI 返回的 path 真实存在且跳转方式正确。
 * @param {Object} route AI 返回的路由对象。
 * @returns {Object} 标准化后的路由对象。
 */
export function validateRoute(route = {}) {
  const path = route.path || "";
  const action = route.action || "navigateTo";

  if (!path || !VALID_ROUTES.has(path)) {
    return {
      action: "none",
      path: "",
      query: {},
      fullPath: "",
      requiresLogin: false,
      reason: route.reason || "AI 返回了不存在的页面",
    };
  }

  let correctedAction = action;
  if (TAB_ROUTES.has(path)) {
    correctedAction = "switchTab";
  } else if (path === "/pages/login/index") {
    correctedAction = "reLaunch";
  } else if (path === "/pages/user/auth-result") {
    correctedAction = "redirectTo";
  }

  const query = route.query || {};
  const fullPath = route.fullPath || buildFullPath(path, query);

  return {
    action: correctedAction,
    path,
    query,
    fullPath,
    requiresLogin: Boolean(route.requiresLogin),
    reason: route.reason || "",
  };
}

/**
 * 图标二次校验，避免 AI 返回不存在的静态资源。
 * @param {string} url 图标路径。
 * @returns {string} 可用图标路径。
 */
export function validateIcon(url) {
  if (typeof url === "string" && VALID_ICONS.has(url)) return url;
  return FALLBACK_ICON;
}

/**
 * 资源数组校验，过滤空资源并修正不存在的图标。
 * @param {Array<Object>} resources AI 返回的资源列表。
 * @returns {Array<Object>} 可安全渲染的资源列表。
 */
export function validateResources(resources = []) {
  if (!Array.isArray(resources)) return [];
  return resources
    .map((r) => {
      if (!r || !r.url) return null;
      if (VALID_ICONS.has(r.url)) return r;
      return { ...r, url: FALLBACK_ICON };
    })
    .filter(Boolean);
}

/**
 * 将路由对应的入口图标补充到 resources 首位。
 * @param {string} routePath 路由路径。
 * @param {Array<Object>} resources AI 返回的资源列表。
 * @returns {Array<Object>} 带兜底图标的资源列表。
 */
export function attachRouteIcon(routePath, resources = []) {
  const list = Array.isArray(resources) ? [...resources] : [];
  const icon = ROUTE_ICON_MAP[routePath];
  if (icon && !list.some((r) => r.type === "icon" && r.url === icon)) {
    list.unshift({ type: "icon", name: "推荐入口", url: icon });
  }
  return validateResources(list);
}

/**
 * 规范化 AI 返回值，统一 reply、route、ui、resources 等字段形状。
 * @param {Object} raw AI 原始响应。
 * @returns {Object} 前端页面可直接消费的响应。
 */
export function normalizeAiResult(raw = {}) {
  const route = validateRoute(raw.route);
  const resources = attachRouteIcon(route.path, raw.resources);

  return {
    reply: raw.reply || "我还没有找到合适的回答，换个说法试试？",
    intent: raw.intent || "unknown",
    confidence: Number(raw.confidence || 0),
    route,
    ui: {
      entryLocation: raw.ui?.entryLocation || "",
      steps: Array.isArray(raw.ui?.steps) ? raw.ui.steps : [],
      primaryActionText: raw.ui?.primaryActionText || "",
      relatedActions: Array.isArray(raw.ui?.relatedActions)
        ? raw.ui.relatedActions
        : [],
    },
    resources,
    dataRequest: raw.dataRequest || {},
    suggestions: Array.isArray(raw.suggestions)
      ? raw.suggestions.slice(0, 4)
      : [],
  };
}

/**
 * 生成 AI 不可用时的兜底结果。
 * @param {string} reply 兜底文案。
 * @returns {Object} 标准 AI 响应。
 */
export function fallbackAiResult(reply = "AI 助手暂时不可用，请稍后再试。") {
  return normalizeAiResult({ reply, route: { action: "none" } });
}

/**
 * 根据标准 AI 响应执行跳转。
 * @param {Object} result normalizeAiResult 的返回值。
 * @returns {boolean} 是否已处理跳转。
 */
export function runAiRoute(result) {
  const route = result?.route || validateRoute(result?.route);
  if (!route.path || route.action === "none") {
    uni.showToast({
      title: route.reason || "暂无可跳转入口",
      icon: "none",
    });
    return false;
  }

  if (route.requiresLogin && !isLoggedIn()) {
    uni.reLaunch({ url: "/pages/login/index" });
    return true;
  }

  const url = route.fullPath || buildFullPath(route.path, route.query);
  if (route.action === "switchTab") {
    uni.switchTab({ url: route.path });
  } else if (route.action === "redirectTo") {
    uni.redirectTo({ url });
  } else if (route.action === "reLaunch") {
    uni.reLaunch({ url });
  } else {
    uni.navigateTo({ url });
  }
  return true;
}

/**
 * 将 path 和 query 拼接为完整页面地址。
 * @param {string} path 页面路径。
 * @param {Object} query 查询参数。
 * @returns {string} 完整路径。
 */
export function buildFullPath(path, query = {}) {
  const str = Object.keys(query || {})
    .filter((k) => query[k] !== undefined && query[k] !== null && query[k] !== "")
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(query[k])}`)
    .join("&");
  return str ? `${path}?${str}` : path;
}

/**
 * 获取当前页面路径，用于 AI 理解用户上下文。
 * @returns {string} 当前页面路径。
 */
export function getCurrentPagePath() {
  const pages = getCurrentPages();
  const page = pages[pages.length - 1];
  return page?.route ? `/${page.route}` : "";
}

/**
 * 读取 AI 所需的轻量用户上下文。
 * @returns {{isLoggedIn:boolean,authStatus:*,role:*,studentId:*}} 用户上下文。
 */
export function getAiUserContext() {
  const user = uni.getStorageSync("user") || {};
  return {
    isLoggedIn: isLoggedIn(),
    authStatus: user.authStatus,
    role: user.role,
    studentId: user.studentId,
  };
}

/**
 * 判断本地是否存在登录 token。
 * @returns {boolean} 是否已登录。
 */
function isLoggedIn() {
  return Boolean(uni.getStorageSync("token"));
}
