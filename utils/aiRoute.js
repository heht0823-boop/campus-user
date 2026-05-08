export const allowedAiRoutes = [
  "/pages/home/index",
  "/pages/education/index",
  "/pages/life/index",
  "/pages/mine/index",
  "/pages/search/index",
  "/pages/timetable/index",
  "/pages/timetable/publish",
  "/pages/score/index",
  "/pages/score/quick",
  "/pages/exam/index",
  "/pages/course/assistant",
  "/pages/course/list",
  "/pages/evaluation/index",
  "/pages/class/index",
  "/pages/life/publish",
  "/pages/life/publish-second",
  "/pages/life/publish-errand",
  "/pages/life/publish-lost",
  "/pages/card/index",
  "/pages/card/recharge",
  "/pages/card/paycode",
  "/pages/card/loss",
  "/pages/card/records",
  "/pages/card/stats",
  "/pages/message/index",
  "/pages/user/profile",
  "/pages/user/address",
  "/pages/user/auth",
  "/pages/user/orders",
  "/pages/user/publishes",
  "/pages/user/favorites",
  "/pages/user/settings",
  "/pages/user/about",
  "/pages/feedback/index",
  "/pages/feedback/publish",
  "/pages/login/index",
  "/pages/ai/chat",
];

export const tabAiRoutes = ["/pages/home/index", "/pages/education/index", "/pages/life/index", "/pages/mine/index"];

export function normalizeAiRoute(route = {}) {
  const path = route.path || "";
  if (!path || !allowedAiRoutes.includes(path)) {
    return {
      action: "none",
      path: "",
      query: {},
      fullPath: "",
      requiresLogin: false,
      reason: "AI 返回了不存在的页面",
    };
  }

  const nextRoute = {
    action: route.action || "navigateTo",
    path,
    query: route.query || {},
    fullPath: route.fullPath || buildFullPath(path, route.query || {}),
    requiresLogin: Boolean(route.requiresLogin),
    reason: route.reason || "",
  };

  if (tabAiRoutes.includes(path)) {
    nextRoute.action = "switchTab";
    nextRoute.fullPath = path;
  } else if (path === "/pages/login/index") {
    nextRoute.action = "reLaunch";
  }

  return nextRoute;
}

export function normalizeAiResult(result = {}) {
  return {
    reply: result.reply || "我还没有找到合适的回答。",
    intent: result.intent || "unknown",
    confidence: Number(result.confidence || 0),
    route: normalizeAiRoute(result.route),
    ui: {
      entryLocation: result.ui?.entryLocation || "",
      steps: Array.isArray(result.ui?.steps) ? result.ui.steps : [],
      primaryActionText: result.ui?.primaryActionText || "",
      relatedActions: Array.isArray(result.ui?.relatedActions) ? result.ui.relatedActions : [],
    },
    resources: Array.isArray(result.resources) ? result.resources : [],
    dataRequest: result.dataRequest || {},
    suggestions: Array.isArray(result.suggestions) ? result.suggestions : [],
  };
}

export function runAiRoute(result) {
  const route = normalizeAiRoute(result?.route);
  if (!route.path || route.action === "none") {
    uni.showToast({ title: route.reason || "暂无可跳转入口", icon: "none" });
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
  const queryString = Object.keys(query || {})
    .filter((key) => query[key] !== undefined && query[key] !== null && query[key] !== "")
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(query[key])}`)
    .join("&");
  return queryString ? `${path}?${queryString}` : path;
}

export function getCurrentPagePath() {
  const pages = getCurrentPages();
  const currentPage = pages[pages.length - 1];
  return currentPage?.route ? `/${currentPage.route}` : "";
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
