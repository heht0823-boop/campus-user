# 原子化CSS类名修复报告

## 项目信息
- 技术栈：uni-app + Vue3 + 全局scss原子化样式
- 修复时间：2026-04-14

## 无效类名清单

### 首页 (pages/home/index.vue)
| 行号 | 无效类名 | 修复为 | 原因 |
|------|---------|--------|------|
| 14   | p-20    | p-16   | 不存在p-20，最接近的有效类名是p-16 |
| 22   | mr-20   | mr-16  | 不存在mr-20，最接近的有效类名是mr-16 |
| 48   | p-20    | p-16   | 不存在p-20，最接近的有效类名是p-16 |
| 53   | mr-20   | mr-16  | 不存在mr-20，最接近的有效类名是mr-16 |
| 59   | p-20    | p-16   | 不存在p-20，最接近的有效类名是p-16 |
| 60   | p-30    | p-32   | 不存在p-30，最接近的有效类名是p-32 |
| 71   | mt-10   | mt-8   | 不存在mt-10，最接近的有效类名是mt-8 |
| 78   | p-20    | p-16   | 不存在p-20，最接近的有效类名是p-16 |
| 82   | mr-10   | mr-8   | 不存在mr-10，最接近的有效类名是mr-8 |

## 修复规则说明
1. **无效类名** → 替换为最接近的官方有效类名
2. **超大无效间距** → 降级为项目最大有效值
3. **完全无意义类名** → 直接删除

## 有效原子化类名列表

### 间距类名
- **margin**：mt-8, mt-16, mt-24, mt-32, mt-48, mt-64, mb-8, mb-16, mb-24, mb-32, mb-48, mb-64, ml-8, ml-16, ml-24, ml-32, ml-48, mr-8, mr-16, mr-24, mr-32, mr-48
- **padding**：p-8, p-16, p-24, p-32, p-48, p-64, pt-8, pt-16, pt-24, pt-32, pb-8, pb-16, pb-24, pb-32, pb-96, pl-8, pl-16, pl-24, pl-32, pr-8, pr-16, pr-24, pr-32

### 其他原子化类名
- **文字**：text-title, text-content, text-desc, text-tip, text-main, text-success, text-warning, text-error, text-info, text-center, text-left, text-right
- **颜色**：main, success, warning, error, info, bg-main, bg-light, bg-gray, bg-white, bg-success, bg-warning, bg-error, bg-info
- **布局**：flex, flex-center, flex-between, flex-start, flex-end, flex-column, flex-wrap, flex-1, flex-2, flex-3
- **视觉**：rounded-sm, rounded-md, rounded-lg, rounded-full, shadow-sm, shadow-md, shadow-lg, border, border-top, border-bottom, border-left, border-right
- **动画**：transition, transition-fast, transition-slow, fade-in, fade-out, slide-in, slide-out

## 修复完成

已完成首页所有无效原子化类名的修复，确保所有使用的类名都存在于全局样式定义中。修复后的代码保持了原有布局逻辑，同时使用了有效的原子化类名，确保页面布局正常显示。