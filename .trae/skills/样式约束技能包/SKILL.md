---
name: 样式约束技能包
description: 当进行页面新建修改等等操作时确保样式一致性
---

# The Academic Atelier 设计系统 - 样式约束

## 一、目录与导入
- 全局样式统一放在 styles/ 目录
- variables.scss 存放主题变量（设计系统变量），common.scss 存放工具类
- components/ 目录存放组件样式（input.scss、card.scss、btn.scss）
- App.vue 全局导入 common.scss
- 组件 / 页面按需导入变量或组件样式

## 二、全局样式规范
- 必须使用 SCSS 变量，禁止颜色、字号、间距、圆角硬编码
- 统一使用主色、文字色、背景色、功能色、字体、间距、阴影变量
- 新增 Surface 系列变量：$surface、$surface_container_low、$surface_container_lowest 等
- 单位优先使用 rpx，适配多端

## 三、组件样式规范
- 组件必须使用 scoped 做样式隔离
- 遵循 BEM 命名：block__element--modifier
- 统一状态样式：正常 /active/disabled
- 组件样式优先级：全局变量 > 组件默认样式 > 私有样式
- 按钮使用线性渐变背景和环境阴影
- 输入框使用幽灵边框和背景色过渡
- 卡片使用 Surface 背景和环境阴影，符合 No-Line 规则

## 四、页面样式规范
- 页面固定结构：.page-container > .page-header + .page-body + .page-footer
- 统一内边距、背景、文字层级，使用 Surface 系列变量
- 页面样式只做页面专属调整，不污染全局

## 五、响应式规则
- UniApp 小程序使用 rpx 自动响应式，无需编写 @media 媒体查询
- 布局优先 flex 布局，避免使用 grid 布局
- 图片使用自适应模式

## 六、工具类优先使用
- 布局工具：flex、flex-center、flex-between、flex-start、flex-end、flex-col、flex-col-center
- 间距工具：mt/mb/ml/mr/p/py/px 系列（基于 8px 栅格系统）
- 文本工具：text-xs/sm/base/lg/xl/2xl/3xl/4xl/5xl、font-normal/medium/bold
- 视觉工具：bg-*（包括 Surface 系列）、rounded-*、shadow-* 系列
- 玻璃态效果：bg-glass
- 图标工具：icon-size（40rpx x 40rpx 统一尺寸）、icon-card（32rpx x 32rpx）、icon-arrow（24rpx x 24rpx）
- 功能图标尺寸：w-96 h-96（容器）、w-56 h-56（图标）
- 宽度比例：w-quarter（25%）、w-half（50%）、w-three-quarters（75%）、w-full（100%）

## 七、微信小程序兼容性
- 禁止使用 gap、aspect-ratio、@keyframes 等微信小程序不兼容的 CSS 语法
- 使用 flex 布局替代 grid 布局
- 使用 padding-bottom 实现宽高比替代 aspect-ratio
- 使用 CSS 动画替代 @keyframes
- 避免使用 CSS 变量（--var）

## 八、命名与文件规范
- 类名：BEM 规范
- 文件 / 变量：小写 + 连字符 / 驼峰
- 组件样式放 styles/components/，页面样式放 pages/

## 九、性能优化
- 减少选择器层级，避免冗余代码
- 使用工具类减少重复样式
- 动画优先使用 transform /opacity
- 构建压缩样式，移除无用代码

## 十、开发流程
- 提取设计变量 → 定义全局变量 → 编写工具类 → 开发组件 / 页面样式 → 多端适配测试 → 规范审查

## 十一、设计系统特性
- **No-Line 规则**：禁止使用 1px 实线边框，使用背景色过渡和幽灵边框定义边界
- **玻璃态效果**：使用半透明背景和 backdrop-blur 实现高端感
- **环境阴影**：使用柔和的环境阴影替代传统硬阴影
- **编辑感排版**：使用 Plus Jakarta Sans 作为标题字体，Be Vietnam Pro 作为正文字体
- **Surface 层级**：使用 Surface 系列变量创建层次分明的界面
