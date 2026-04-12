# 样式管理技能包

## 1. 全局主题样式

### 1.1 颜色变量

| 变量名           | 值            | 描述         |
| ---------------- | ------------- | ------------ |
| `$main-color`    | `#1296db`     | 主色调       |
| `$text-title`    | `#333`        | 标题文字颜色 |
| `$text-desc`     | `#666`        | 描述文字颜色 |
| `$text-tip`      | `#999`        | 提示文字颜色 |
| `$text-white`    | `#fff`        | 白色文字     |
| `$bg-main`       | `$main-color` | 主背景色     |
| `$bg-light`      | `#e8f4f8`     | 浅色背景     |
| `$bg-gray`       | `#f5f5f5`     | 灰色背景     |
| `$bg-white`      | `#fff`        | 白色背景     |
| `$success-color` | `#4caf50`     | 成功色       |
| `$warning-color` | `#ff9800`     | 警告色       |
| `$error-color`   | `#ff5252`     | 错误色       |
| `$info-color`    | `#2196f3`     | 信息色       |

### 1.2 字体变量

| 变量名                | 值                                                   | 描述     |
| --------------------- | ---------------------------------------------------- | -------- |
| `$font-family`        | `'PingFang SC', 'Helvetica Neue', Arial, sans-serif` | 字体家族 |
| `$font-title`         | `36rpx`                                              | 标题字号 |
| `$font-content`       | `32rpx`                                              | 内容字号 |
| `$font-desc`          | `28rpx`                                              | 描述字号 |
| `$font-tip`           | `24rpx`                                              | 提示字号 |
| `$font-weight-normal` | `400`                                                | 正常字重 |
| `$font-weight-medium` | `500`                                                | 中等字重 |
| `$font-weight-bold`   | `700`                                                | 粗体字重 |

### 1.3 间距变量

| 变量名        | 值      | 描述     |
| ------------- | ------- | -------- |
| `$spacing-10` | `10rpx` | 最小间距 |
| `$spacing-20` | `20rpx` | 小间距   |
| `$spacing-30` | `30rpx` | 中等间距 |
| `$spacing-40` | `40rpx` | 大间距   |
| `$spacing-50` | `50rpx` | 超大间距 |

### 1.4 尺寸变量

| 变量名                | 值                                 | 描述     |
| --------------------- | ---------------------------------- | -------- |
| `$border-radius-sm`   | `8rpx`                             | 小圆角   |
| `$border-radius-md`   | `16rpx`                            | 中等圆角 |
| `$border-radius-lg`   | `24rpx`                            | 大圆角   |
| `$border-radius-full` | `50%`                              | 圆形     |
| `$shadow-sm`          | `0 2rpx 8rpx rgba(0, 0, 0, 0.05)`  | 小阴影   |
| `$shadow-md`          | `0 4rpx 16rpx rgba(0, 0, 0, 0.08)` | 中等阴影 |
| `$shadow-lg`          | `0 8rpx 32rpx rgba(0, 0, 0, 0.12)` | 大阴影   |
| `$border-width`       | `1rpx`                             | 边框宽度 |
| `$border-color`       | `#f0f0f0`                          | 边框颜色 |

### 1.5 断点变量

| 变量名           | 值       | 描述     |
| ---------------- | -------- | -------- |
| `$breakpoint-xs` | `320px`  | 超小屏幕 |
| `$breakpoint-sm` | `480px`  | 小屏幕   |
| `$breakpoint-md` | `768px`  | 中等屏幕 |
| `$breakpoint-lg` | `1024px` | 大屏幕   |
| `$breakpoint-xl` | `1280px` | 超大屏幕 |

## 2. 组件样式规范

### 2.1 组件样式优先级

1. 全局主题变量（最高优先级）
2. 组件默认样式
3. 私有样式（最低优先级）

### 2.2 组件样式隔离

使用 Vue 的 scoped 样式或 CSS Modules 避免样式冲突：

```vue
<style scoped>
/* 组件样式 */
</style>
```

### 2.3 组件状态样式

| 状态     | 样式规范                |
| -------- | ----------------------- |
| 正常     | 使用默认样式            |
| hover    | 添加 `:hover` 伪类样式  |
| active   | 添加 `:active` 伪类样式 |
| disabled | 添加 `.disabled` 类样式 |

### 2.4 组件变体

使用 BEM 命名方式定义组件变体：

```scss
.btn {
  /* 基础样式 */

  &--primary {
    /* 主要按钮样式 */
  }

  &--secondary {
    /* 次要按钮样式 */
  }

  &--small {
    /* 小按钮样式 */
  }

  &--large {
    /* 大按钮样式 */
  }
}
```

## 3. 页面样式规范

### 3.1 页面布局

使用统一的页面布局结构：

```html
<template>
  <view class="page-container">
    <!-- 页面头部 -->
    <view class="page-header">
      <!-- 头部内容 -->
    </view>

    <!-- 页面主体 -->
    <view class="page-body">
      <!-- 主体内容 -->
    </view>

    <!-- 页面底部 -->
    <view class="page-footer">
      <!-- 底部内容 -->
    </view>
  </view>
</template>
```

### 3.2 页面区块

| 区块   | 样式规范                                |
| ------ | --------------------------------------- |
| 头部   | 使用 `.page-header` 类，统一高度和样式  |
| 主体   | 使用 `.page-body` 类，统一内边距和背景  |
| 侧边栏 | 使用 `.page-sidebar` 类，统一宽度和样式 |
| 底部   | 使用 `.page-footer` 类，统一高度和样式  |

### 3.3 页面组件

页面级特定组件的样式应遵循全局组件样式规范，并根据页面需求进行适当调整。

### 3.4 页面响应式

使用媒体查询实现页面响应式布局：

```scss
@media screen and (max-width: $breakpoint-md) {
  .page-container {
    /* 中等屏幕样式 */
  }
}

@media screen and (max-width: $breakpoint-sm) {
  .page-container {
    /* 小屏幕样式 */
  }
}
```

## 4. 响应式设计

### 4.1 断点系统

使用第 1.5 节定义的断点变量实现响应式设计。

### 4.2 响应式布局

- 使用 flexbox 和 grid 实现灵活的布局
- 使用相对单位（rpx、%）而非绝对单位
- 针对不同断点调整布局结构

### 4.3 响应式组件

- 组件应适应不同屏幕尺寸
- 小屏幕上简化组件布局
- 大屏幕上优化组件展示

### 4.4 响应式图片

- 使用 `mode` 属性调整图片显示方式
- 针对不同屏幕尺寸提供不同分辨率的图片
- 使用 `lazy-load` 提高性能

## 5. 样式工具类

### 5.1 布局工具

| 类名            | 描述                 |
| --------------- | -------------------- |
| `.flex`         | 弹性布局             |
| `.flex-center`  | 居中弹性布局         |
| `.flex-between` | 两端对齐弹性布局     |
| `.flex-1`       | 弹性布局占满剩余空间 |
| `.flex-column`  | 垂直弹性布局         |
| `.flex-wrap`    | 弹性布局换行         |

### 5.2 间距工具

| 类名     | 描述           |
| -------- | -------------- |
| `.mt-10` | 上外边距 10rpx |
| `.mt-20` | 上外边距 20rpx |
| `.mt-30` | 上外边距 30rpx |
| `.mb-10` | 下外边距 10rpx |
| `.mb-20` | 下外边距 20rpx |
| `.mb-30` | 下外边距 30rpx |
| `.ml-10` | 左外边距 10rpx |
| `.ml-20` | 左外边距 20rpx |
| `.ml-30` | 左外边距 30rpx |
| `.mr-10` | 右外边距 10rpx |
| `.mr-20` | 右外边距 20rpx |
| `.mr-30` | 右外边距 30rpx |
| `.p-10`  | 内边距 10rpx   |
| `.p-20`  | 内边距 20rpx   |
| `.p-30`  | 内边距 30rpx   |

### 5.3 文本工具

| 类名            | 描述         |
| --------------- | ------------ |
| `.text-title`   | 标题文字样式 |
| `.text-content` | 内容文字样式 |
| `.text-desc`    | 描述文字样式 |
| `.text-tip`     | 提示文字样式 |
| `.text-main`    | 主色文字样式 |
| `.text-center`  | 文字居中     |
| `.text-left`    | 文字左对齐   |
| `.text-right`   | 文字右对齐   |

### 5.4 视觉工具

| 类名            | 描述     |
| --------------- | -------- |
| `.bg-main`      | 主色背景 |
| `.bg-light`     | 浅色背景 |
| `.bg-gray`      | 灰色背景 |
| `.bg-white`     | 白色背景 |
| `.rounded-sm`   | 小圆角   |
| `.rounded-md`   | 中等圆角 |
| `.rounded-lg`   | 大圆角   |
| `.rounded-full` | 圆形     |
| `.shadow-sm`    | 小阴影   |
| `.shadow-md`    | 中等阴影 |
| `.shadow-lg`    | 大阴影   |

### 5.5 动画工具

| 类名               | 描述         |
| ------------------ | ------------ |
| `.transition`      | 过渡动画     |
| `.transition-fast` | 快速过渡动画 |
| `.transition-slow` | 慢速过渡动画 |
| `.fade-in`         | 淡入动画     |
| `.fade-out`        | 淡出动画     |
| `.slide-in`        | 滑入动画     |
| `.slide-out`       | 滑出动画     |

## 6. 样式命名规范

### 6.1 类名命名

使用 BEM (Block, Element, Modifier) 命名方法：

```scss
/* Block */
.btn {
  /* 基础样式 */

  /* Element */
  &__icon {
    /* 图标样式 */
  }

  /* Modifier */
  &--primary {
    /* 主要按钮样式 */
  }
}
```

### 6.2 ID命名

使用小写字母和连字符：

```html
<view id="page-header"></view> <view id="user-profile"></view>
```

### 6.3 变量命名

使用小写字母、连字符和下划线：

```scss
$main-color: #1296db;
$font-size-large: 36rpx;
```

### 6.4 文件命名

使用小写字母和连字符：

```
styles/
├── variables.scss
├── common.scss
├── components/
│   ├── btn.scss
│   └── card.scss
└── pages/
    ├── home.scss
    └── detail.scss
```

## 7. 样式文件组织

### 7.1 全局样式

- `variables.scss`：主题变量
- `common.scss`：基础样式和工具类
- `reset.scss`：重置样式

### 7.2 组件样式

- `components/` 目录：存放可复用组件的样式
- 每个组件一个样式文件

### 7.3 页面样式

- `pages/` 目录：存放特定页面的样式
- 每个页面一个样式文件

### 7.4 工具类样式

- `utils/` 目录：存放通用的工具类样式
- 按功能分类组织

## 8. 性能优化

### 8.1 样式压缩

- 使用构建工具压缩样式文件
- 移除空格和注释

### 8.2 样式合并

- 合并多个样式文件减少 HTTP 请求
- 使用 CSS 预处理器的导入功能

### 8.3 关键 CSS

- 优先加载关键样式
- 使用内联样式加载首屏样式

### 8.4 避免样式冗余

- 移除未使用的样式
- 使用工具类减少重复代码
- 优化选择器层级

### 8.5 减少重排重绘

- 避免频繁修改样式
- 使用 CSS 动画而非 JavaScript 动画
- 合理使用 `transform` 和 `opacity`

## 9. 样式开发流程

### 9.1 样式开发规范

1. 从设计稿中提取颜色、字体、间距等信息
2. 在 `variables.scss` 中定义主题变量
3. 在 `common.scss` 中定义基础样式和工具类
4. 为组件和页面编写样式
5. 测试样式在不同设备上的表现

### 9.2 样式审查

- 检查样式是否符合规范
- 检查样式是否一致
- 检查样式是否优化

### 9.3 样式测试

- 测试样式在不同浏览器上的表现
- 测试样式在不同设备上的表现
- 测试样式在不同网络条件下的加载速度

### 9.4 样式文档

- 记录样式的使用方法和规范
- 提供样式示例
- 更新样式变更记录

## 10. 与前端框架集成

### 10.1 组件样式封装

在 Vue 组件中封装样式：

```vue
<template>
  <view class="btn" :class="{ 'btn--primary': primary }">
    <slot></slot>
  </view>
</template>

<script setup>
import { defineProps } from "vue";

const props = defineProps({
  primary: {
    type: Boolean,
    default: false,
  },
});
</script>

<style scoped>
.btn {
  /* 基础样式 */

  &--primary {
    /* 主要按钮样式 */
  }
}
</style>
```

### 10.2 样式作用域

使用 Vue 的 scoped 样式：

```vue
<style scoped>
/* 组件样式 */
</style>
```

### 10.3 动态样式

根据组件状态动态生成样式：

```vue
<template>
  <view class="card" :class="{ 'card--active': isActive }">
    <!-- 内容 -->
  </view>
</template>

<script setup>
import { ref } from "vue";

const isActive = ref(false);
</script>

<style scoped>
.card {
  /* 基础样式 */

  &--active {
    /* 激活状态样式 */
  }
}
</style>
```

### 10.4 主题切换

支持动态切换主题：

```javascript
// 主题切换逻辑
const switchTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
};
```

```scss
/* 主题变量 */
:root {
  --main-color: #1296db;
}

[data-theme="dark"] {
  --main-color: #0d47a1;
}

/* 使用主题变量 */
.btn {
  background-color: var(--main-color);
}
```

## 总结

本样式管理技能包提供了一套完整的样式管理方案，包括全局主题样式、组件样式规范、页面样式规范、响应式设计、样式工具类、样式命名规范、样式文件组织、性能优化、样式开发流程和与前端框架集成。通过遵循这些规范和最佳实践，可以提高样式代码的可维护性、一致性和性能，确保项目的视觉风格统一和用户体验良好。
