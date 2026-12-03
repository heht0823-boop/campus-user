const ENABLE_PERFORMANCE_LOG = true;

let appLaunchStart = 0;
const pageMarks = new Map();
const reportedPages = new Set();

function now() {
  return Date.now();
}

function round(value) {
  if (typeof value !== "number" || Number.isNaN(value)) return null;
  return Math.round(value);
}

function readNativeLaunchEntries() {
  if (typeof uni === "undefined" || typeof uni.getPerformance !== "function") {
    return {};
  }

  const perf = uni.getPerformance();
  if (!perf || typeof perf.getEntries !== "function") {
    return {};
  }

  return perf.getEntries().reduce((result, item) => {
    if (item.name === "appLaunch") {
      result.appLaunch = round(item.duration);
    }
    if (item.name === "loadPackage") {
      result.loadPackage = round(item.duration);
    }
    return result;
  }, {});
}

export function markAppLaunchStart() {
  appLaunchStart = now();
}

export function markPageStart(pageName) {
  const startedAt = now();
  pageMarks.set(pageName, startedAt);
  reportedPages.delete(pageName);
  return startedAt;
}

export function getPerformanceNow() {
  return now();
}

export function reportFirstScreen(pageName, detail = {}) {
  if (!ENABLE_PERFORMANCE_LOG || reportedPages.has(pageName)) {
    return;
  }

  const pageStart = pageMarks.get(pageName);
  if (!pageStart) {
    return;
  }

  const readyAt = now();
  const nativeEntries = readNativeLaunchEntries();
  const report = {
    page: pageName,
    status: detail.status || "success",
    firstScreenMs: round(readyAt - pageStart),
    dataLoadMs:
      detail.dataStart && detail.dataEnd
        ? round(detail.dataEnd - detail.dataStart)
        : null,
    renderAfterDataMs: detail.dataEnd ? round(readyAt - detail.dataEnd) : null,
    coldStartToFirstScreenMs: appLaunchStart
      ? round(readyAt - appLaunchStart)
      : null,
    appToPageStartMs: appLaunchStart ? round(pageStart - appLaunchStart) : null,
    nativeAppLaunchMs: nativeEntries.appLaunch || null,
    nativeLoadPackageMs: nativeEntries.loadPackage || null,
    remark: detail.remark || "",
  };

  reportedPages.add(pageName);
  console.log("[性能] 首屏加载统计", report);
}
