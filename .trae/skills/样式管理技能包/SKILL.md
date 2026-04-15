---
name: 样式管理技能包
description: 小程序页面样式创建、修改、统一规范管理时
---

全局变量统一
使用 SCSS 变量管理颜色、字体、间距、圆角、阴影，禁止硬编码样式值。
样式隔离规范
Vue 组件必须使用 <style scoped>，采用 BEM 命名规范（block__element--modifier），避免样式污染。
布局与工具类优先
优先使用 flex 工具类、间距工具类（mt/mb/ml/mr/p/py/px 系列）、文本工具类、圆角阴影类、图标工具类（icon-size），减少重复样式代码。
页面结构统一
页面固定使用 .page-container > .page-header + .page-body + .page-footer 结构，统一内边距与背景。
响应式规则
全部使用 rpx / % 等相对单位，UniApp 小程序使用 rpx 自动响应式，无需编写 @media 媒体查询。
组件状态规范
正常 /active/disabled 状态统一命名，组件变体通过修饰符类实现，保持交互样式一致。
文件组织规范
styles/variables.scss 全局变量
styles/common.scss 工具类与基础样式
styles/components/ 组件样式（input.scss、card.scss、btn.scss）
pages/ 页面样式
动态样式规范
使用 Vue 动态 class 控制状态样式，避免使用 CSS 变量（--var）以确保微信小程序兼容性。
性能优化要求
减少选择器层级，避免冗余代码，使用 transform/opacity 做动画，减少重排重绘，构建时压缩样式。
微信小程序兼容性
避免使用 gap、aspect-ratio、@keyframes 等微信小程序不兼容的 CSS 语法，使用 flex 布局替代 grid 布局。
开发流程
提取设计变量 → 定义全局变量 → 编写工具类 → 开发组件 / 页面样式 → 多端适配测试 → 规范审查。