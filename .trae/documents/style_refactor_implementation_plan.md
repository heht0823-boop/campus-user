# 样式重构实现计划

## 1. 项目分析

### 1.1 全局样式文件结构
- **variables.scss**: 定义了所有SCSS变量，包括主色、辅助色、文字颜色、背景色、字体、间距、圆角、阴影等
- **common.scss**: 提供全局原子化工具类，包括布局类、间距类、圆角类、背景色类、文字类、边框类、阴影类等
- **components/btn.scss**: 按钮组件样式
- **components/input.scss**: 输入框组件样式
- **components/card.scss**: 卡片组件样式

### 1.2 有效数据源

#### 1.2.1 有效变量（从variables.scss）
- 主色：$primary, $primary_container, $primary_dim
- 辅助色：$tertiary, $tertiary_container
- 功能色：$success-color, $warning-color, $error-color, $info-color
- 文字颜色：$on_surface, $on_surface_variant, $on_primary, $on_tertiary, $text-placeholder
- 文字别名：$text-primary, $text-regular, $text-secondary, $text-main, $text-title, $text-desc, $text-tip, $text-white
- 背景色：$surface, $surface_container_low, $surface_container_lowest, $surface_container, $surface_container_high
- 背景色别名：$bg-primary, $bg-main, $bg-page, $bg-card, $bg-light, $bg-gray, $bg-white, $bg-success, $bg-warning, $bg-error, $bg-info
- 字体：$font-family-display, $font-family-body, $font-family
- 字体大小：$font-size-xs, $font-size-sm, $font-size-base, $font-size-lg, $font-size-xl, $font-size-2xl, $font-size-3xl, $font-size-4xl, $font-size-5xl
- 字体大小（rpx）：$font-size-xs-rpx, $font-size-sm-rpx, $font-size-base-rpx, $font-size-lg-rpx, $font-size-xl-rpx, $font-size-2xl-rpx, $font-size-3xl-rpx, $font-size-4xl-rpx, $font-size-5xl-rpx
- 字体权重：$font-weight-normal, $font-weight-medium, $font-weight-bold
- 字体别名：$font-title, $font-subtitle, $font-content, $font-desc, $font-tip
- 排版令牌：$display-lg, $headline-sm, $body-lg, $body-sm
- 间距：$spacing-4, $spacing-8, $spacing-12, $spacing-16, $spacing-20, $spacing-24, $spacing-28, $spacing-32, $spacing-40, $spacing-48, $spacing-56, $spacing-64, $spacing-72, $spacing-80, $spacing-96, $spacing-120, $spacing-160, $spacing-200
- 圆角：$radius-sm, $radius-md, $radius-lg, $radius-xl, $radius-2xl, $radius-full
- 圆角别名：$border-radius-sm, $border-radius-md, $border-radius-lg, $border-radius-xl, $border-radius-full
- 阴影：$shadow-sm, $shadow-md, $shadow-lg, $shadow-ambient
- 边框：$outline_variant, $border-width, $border-base, $border-light, $border-color
- 过渡：$transition-base, $transition-fast, $transition-slow

#### 1.2.2 有效类名（从common.scss）
- 布局类：.flex, .flex-center, .flex-between, .flex-start, .flex-end, .flex-col, .flex-col-center, .flex-1, .flex-2, .flex-3, .flex-wrap, .flex-nowrap
- 间距类：.p-4, .p-8, .p-12, .p-16, .p-20, .p-24, .p-28, .p-32, .p-40, .py-8, .py-12, .py-16, .py-20, .py-24, .py-32, .px-8, .px-12, .px-16, .px-20, .px-24, .px-32, .m-8, .m-12, .m-16, .m-24, .m-32, .my-8, .my-12, .my-16, .my-20, .my-24, .my-32, .mx-8, .mx-12, .mx-16, .mx-20, .mx-24, .mr-4, .mr-8, .mr-12, .mr-16, .mr-20, .mr-24, .mr-32, .ml-4, .ml-8, .ml-12, .ml-16, .ml-20, .ml-24, .ml-32, .mt-4, .mt-8, .mt-12, .mt-16, .mt-20, .mt-24, .mt-28, .mt-32, .mt-40, .mb-4, .mb-8, .mb-12, .mb-16, .mb-20, .mb-24, .mb-28, .mb-32, .mb-40
- 圆角类：.rounded-sm, .rounded-md, .rounded-lg, .rounded-xl, .rounded-full
- 背景色类：.bg-primary, .bg-page, .bg-card, .bg-light, .bg-gray, .bg-white, .bg-success, .bg-warning, .bg-error, .bg-info, .bg-surface, .bg-surface-container-low, .bg-surface-container-lowest, .bg-surface-container, .bg-surface-container-high, .bg-glass
- 文字类：.text-primary, .text-regular, .text-secondary, .text-tip, .text-white, .text-success, .text-warning, .text-error, .text-info, .text-main, .text-accent-blue, .text-accent-pink, .text-accent-yellow, .text-accent-green, .text-xs, .text-sm, .text-base, .text-lg, .text-xl, .text-2xl, .text-3xl, .text-4xl, .text-5xl, .text-center, .text-left, .text-right, .font-normal, .font-medium, .font-bold
- 边框类：.border, .border-light, .border-top, .border-bottom, .border-left, .border-right
- 阴影类：.shadow-sm, .shadow-md, .shadow-lg
- 其他工具类：.overflow-hidden, .overflow-auto, .hidden, .visible, .invisible, .opacity-0, .opacity-50, .opacity-100, .ellipsis, .ellipsis-2, .ellipsis-3, .icon-size, .icon-card, .icon-arrow, .icon-function, .w-96, .h-96, .w-56, .h-56, .w-quarter, .w-half, .w-three-quarters, .w-full

#### 1.2.3 组件类名（从btn.scss、input.scss、card.scss）
- 按钮：.btn, .btn--small, .btn--large, .btn--primary, .btn--secondary, .btn--success, .btn--warning, .btn--error, .btn--info, .btn--outline, .btn--text, .btn--round, .btn--square, .btn--loading, .btn-group
- 输入框：.input, .input--small, .input--large, .input--primary, .input--success, .input--warning, .input--error, .input--round, .input--square, .input--focused, .input-group, .input-group__prefix, .input-group__suffix, .input-group--prefix, .input-group--suffix, .input-group--both, .textarea
- 卡片：.card, .card__header, .card__title, .card__body, .card__footer, .card--small, .card--medium, .card--large, .card--bordered, .card--elevated, .card--flat, .card--loading, .card--rounded, .card--circle, .card--shadow-sm, .card--shadow-md, .card--shadow-lg, .card-list, .card-grid

## 2. 处理步骤

### 2.1 准备工作
1. 提取所有有效类名和变量
2. 创建验证函数，用于检查模板中的类名和样式中的变量是否有效
3. 建立处理报告模板

### 2.2 页面处理顺序

#### 2.2.1 核心基础页面
- 首页: pages/home/index
- 登录页: pages/login/index
- 搜索页: pages/search/index
- 消息中心:
  - 列表: pages/message/index
  - 详情: pages/message/detail

#### 2.2.2 教务中心
- 教务主页: pages/education/index
- 班级主页: pages/education/class
- 课表查询: pages/timetable/index
- 创建/导入课表: pages/timetable/publish
- 成绩查询: pages/score/index
- 考试安排:
  - 列表: pages/examPlan/index
  - 详情: pages/examPlan/detail
- 教务公告/选课/评教:
  - 主页: pages/educateNotice/index
  - 公告详情: pages/educateNotice/detail
  - 课程详情/选课: pages/educateNotice/courseDetail
  - 评教页面: pages/educateNotice/evaluate
- 其他功能:
  - 成绩一键查: pages/otherFunction/queryScore
  - 选课助手: pages/otherFunction/courseHelp

#### 2.2.3 生活服务
- 生活聚合页: pages/life/index
- 通用发布页: pages/life/publish
- 确认交易页:
  - 二手购买确认: pages/life/goodsConfirm
  - 跑腿接单确认: pages/life/runConfirm
- 失物招领:
  - 列表: pages/lost/index
  - 详情: pages/lost/detail
  - 发布/编辑: pages/lost/publish
- 校园跑腿:
  - 列表: pages/errand/index
  - 详情: pages/errand/detail
  - 发布/编辑: pages/errand/publish
- 二手交易:
  - 列表: pages/secondhand/index
  - 详情: pages/secondhand/detail
  - 发布/编辑: pages/secondhand/publish

#### 2.2.4 校园卡
- 卡片主页: pages/card/index
- 充值页面: pages/card/recharge
- 交易记录: pages/card/record
- 付款码: pages/card/qrcode
- 挂失页面: pages/card/loss
- 解挂页面: pages/card/unloss

#### 2.2.5 个人中心
- 个人主页: pages/mine/index
- 个人资料编辑: pages/mine/profile
- 实名认证:
  - 认证填写: pages/mine/identify
  - 认证结果查看: pages/mine/queryIdentify
- 我的订单:
  - 列表: pages/mine/orders
  - 详情: pages/mine/orderDetail
- 我的收藏: pages/mine/favorites
- 我的评论: pages/mine/comments
- 通知设置: pages/mine/notificationSettings
- 帮助与关于:
  - 帮助中心: pages/mine/help
  - 关于我们: pages/mine/about

#### 2.2.6 意见反馈
- 列表: pages/feedback/index
- 详情: pages/feedback/detail
- 发布反馈: pages/feedback/publish

### 2.3 页面处理流程

#### 2.3.1 模板处理（<template>部分）
1. 提取所有class属性值
2. 分割class属性值为单个类名
3. 检查每个类名是否在有效类名列表中
4. 保留有效类名，删除无效类名
5. 重新组合class属性值，确保无多余空格

#### 2.3.2 样式处理（<style scss>部分）
1. 提取所有变量引用（$开头的变量）
2. 检查每个变量是否在有效变量列表中
3. 删除使用了无效变量的整行
4. 检查选择器中是否包含无效的全局类名
5. 删除包含无效全局类名的选择器/行
6. 清理空样式、无效引用、废弃样式
7. 保留组件自己定义的局部有效样式

#### 2.3.3 生成处理报告
1. 记录模板中清理的无效class
2. 记录样式中清理的无效变量/样式
3. 记录保留的局部样式

## 3. 技术实现

### 3.1 类名和变量验证
- 使用正则表达式提取class属性值和变量引用
- 使用集合（Set）存储有效类名和变量，提高查找效率
- 实现批量处理函数，支持对多个页面的同时处理

### 3.2 页面修改
- 使用文件读写操作，读取和修改Vue文件
- 保持模板结构、文本、逻辑不变
- 保持script代码不变
- 只修改class属性值和style部分

### 3.3 错误处理
- 处理文件读取/写入错误
- 处理正则表达式匹配错误
- 确保修改后的代码无语法错误

## 4. 预期结果

### 4.1 页面效果
- 所有页面的样式符合全局样式规范
- 无样式报错
- 页面布局和功能保持不变

### 4.2 代码质量
- 模板中的class属性值只包含有效类名
- 样式中的变量和类名只使用有效引用
- 代码结构清晰，无冗余样式

### 4.3 报告输出
- 每个页面的处理报告，包含清理的无效class和样式
- 整体处理汇总报告，显示处理的页面数量和清理的样式数量

## 5. 风险控制

### 5.1 潜在风险
- 误删有效类名或变量
- 破坏页面布局
- 引入新的样式错误

### 5.2 应对措施
- 严格按照有效数据源进行验证
- 保留所有组件自己定义的局部样式
- 处理后进行语法检查
- 生成详细的处理报告，便于 review

## 6. 执行计划

1. **准备阶段**：提取有效类名和变量，创建验证函数
2. **处理阶段**：按照页面顺序，逐个处理每个页面
3. **验证阶段**：检查处理后的页面是否有语法错误
4. **报告阶段**：生成处理报告
5. **总结阶段**：汇总处理结果，提供最终报告

## 7. 工具和依赖

- Node.js 运行环境
- 文件读写操作
- 正则表达式处理
- 集合数据结构（Set）
- 字符串处理函数