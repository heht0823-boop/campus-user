import {
  VALID_ROUTES,
  TAB_ROUTES,
  ROUTE_ICON_MAP,
  VALID_ICONS,
  FALLBACK_ICON,
} from "@/data/knowledge/campusKnowledge";

/**
 * 路由二次校验 —— 确保 AI 返回的 path 真实存在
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
 * 图标二次校验 —— 确保图标文件真实存在
 */
export function validateIcon(url) {
  if (typeof url === "string" && VALID_ICONS.has(url)) return url;
  return FALLBACK_ICON;
}

/**
 * 资源数组校验 —— 过滤并修正 resources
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
 * 补充路由对应的图标到 resources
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
 * 规范化 AI 返回 —— 路由+图标二次校验+兜底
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
 * 生成兜底结果
 */
export function fallbackAiResult(reply = "AI 助手暂时不可用，请稍后再试。") {
  return normalizeAiResult({ reply, route: { action: "none" } });
}

/**
 * 执行 AI 路由跳转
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

export function buildFullPath(path, query = {}) {
  const str = Object.keys(query || {})
    .filter((k) => query[k] !== undefined && query[k] !== null && query[k] !== "")
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(query[k])}`)
    .join("&");
  return str ? `${path}?${str}` : path;
}

export function getCurrentPagePath() {
  const pages = getCurrentPages();
  const page = pages[pages.length - 1];
  return page?.route ? `/${page.route}` : "";
}

export function getAiUserContext() {
  const user = uni.getStorageSync("user") || {};
  return {
    isLoggedIn: isLoggedIn(),
    authStatus: user.authStatus,
    role: user.role,
    studentId: user.studentId,
  };
}

function isLoggedIn() {
  return Boolean(uni.getStorageSync("token"));
}
