const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const config = JSON.parse(fs.readFileSync(path.join(root, "pages.json"), "utf8"));
const errors = [];
const mainPages = config.pages.map((page) => page.path);
const packages = config.subPackages || [];
const packageRoots = packages.map((item) => item.root);
const packageNames = packages.map((item) => item.name);
const subPages = packages.flatMap((item) =>
  item.pages.map((page) => `${item.root}/${page.path}`),
);
const allPages = [...mainPages, ...subPages];

function checkUnique(values, label) {
  const seen = new Set();
  for (const value of values) {
    if (seen.has(value)) errors.push(`${label} 重复：${value}`);
    seen.add(value);
  }
}

checkUnique(packageRoots, "分包 root");
checkUnique(packageNames, "分包 name");
checkUnique(allPages, "页面路径");

for (const page of mainPages) {
  if (packageRoots.some((packageRoot) => page.startsWith(`${packageRoot}/`))) {
    errors.push(`主包页面落在分包目录：${page}`);
  }
}

for (const page of allPages) {
  if (!fs.existsSync(path.join(root, `${page}.vue`))) {
    errors.push(`页面文件不存在：${page}.vue`);
  }
}

for (const tab of config.tabBar?.list || []) {
  if (!mainPages.includes(tab.pagePath)) {
    errors.push(`Tab 页面必须在主包：${tab.pagePath}`);
  }
}

for (const [page, rule] of Object.entries(config.preloadRule || {})) {
  if (!mainPages.includes(page)) errors.push(`预加载入口不在主包：${page}`);
  for (const name of rule.packages || []) {
    if (!packageNames.includes(name)) errors.push(`预加载分包不存在：${name}`);
  }
}

console.log(`Page config check: ${allPages.length} pages, ${packages.length} subpackages, ${errors.length} errors`);
errors.forEach((error) => console.error(error));
if (errors.length) process.exitCode = 1;
