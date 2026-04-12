# 接口使用管理技能包

## 概述

本技能包为四川大学锦江学院小程序项目提供了一套完整的接口使用管理方案，包括接口创建流程、接口封装规范、状态管理封装规范、页面使用规范、数据处理规范、错误处理规范和性能优化建议。

## 目录结构

```
apis/
├── auth.js            # 认证相关接口
├── card.js            # 校园卡相关接口
├── common.js          # 通用接口（点赞、收藏、评论等）
├── edu.js             # 教务相关接口
├── errand.js          # 跑腿代办相关接口
├── exam.js            # 考试相关接口
├── feedback.js        # 意见反馈相关接口
├── home.js            # 首页相关接口
├── lostFound.js       # 失物招领相关接口
├── message.js         # 消息相关接口
├── score.js           # 成绩相关接口
├── search.js          # 搜索相关接口
├── secondhand.js      # 二手交易相关接口
├── timetable.js       # 课表相关接口
├── upload.js          # 上传相关接口
├── user.js            # 用户相关接口
└── README.md          # 接口使用管理指南

store/
├── auth.js            # 认证相关状态管理
├── card.js            # 校园卡相关状态管理
├── edu.js             # 教务相关状态管理
├── errand.js          # 跑腿代办相关状态管理
├── exam.js            # 考试相关状态管理
├── feedback.js        # 意见反馈相关状态管理
├── home.js            # 首页相关状态管理
├── index.js           # 状态管理入口
├── lostFound.js       # 失物招领相关状态管理
├── message.js         # 消息相关状态管理
├── score.js           # 成绩相关状态管理
├── search.js          # 搜索相关状态管理
├── secondhand.js      # 二手交易相关状态管理
├── timetable.js       # 课表相关状态管理
├── upload.js          # 上传相关状态管理
└── user.js            # 用户相关状态管理
```

## 核心功能

### 1. 接口创建流程

#### 1.1 新建接口文件

1. 在 `apis` 目录下创建对应模块的接口文件，如 `newModule.js`
2. 导入 `request` 工具函数
3. 按照接口规范封装接口函数

#### 1.2 接口封装规范

1. **文件命名**：使用小写字母和驼峰命名法，如 `lostFound.js`
2. **函数命名**：使用动词+名词的命名方式，如 `getLostFoundList`
3. **参数处理**：明确参数类型和必填项，使用JSDoc注释
4. **返回值**：返回 `request` 函数的Promise对象
5. **错误处理**：错误处理由拦截器统一处理，接口函数本身不处理错误

#### 1.3 示例代码

```javascript
import request from "@/utils/request";

/**
 * 获取示例列表
 * @param {object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.size - 每页数量
 * @param {string} [params.keyword] - 关键词(可选)
 * @returns {Promise} - 返回示例列表
 */
export function getExampleList(params) {
  return request.get("/example/list", params);
}

/**
 * 新增示例
 * @param {object} data - 示例数据
 * @param {string} data.name - 名称
 * @param {string} data.description - 描述
 * @returns {Promise} - 返回新增结果
 */
export function addExample(data) {
  return request.post("/example/add", data);
}
```

### 2. 状态管理封装

#### 2.1 新建状态管理文件

1. 在 `store` 目录下创建对应模块的状态管理文件，如 `newModule.js`
2. 导入 `defineStore` 和 `ref`
3. 导入对应模块的接口函数
4. 按照状态管理规范封装状态和方法

#### 2.2 状态管理规范

1. **文件命名**：与接口文件保持一致，如 `lostFound.js`
2. **状态定义**：使用 `ref` 定义响应式状态
3. **方法命名**：使用 `fetch` 前缀表示获取数据的方法，如 `fetchLostFoundList`
4. **数据处理**：直接使用响应拦截器处理后的数据（`res`），无需使用 `res.data`
5. **错误处理**：捕获错误并设置错误状态，同时抛出错误以便页面处理
6. **状态更新**：操作成功后更新相关状态，如刷新列表或详情

#### 2.3 示例代码

```javascript
import { defineStore } from "pinia";
import { ref } from "vue";
import { getExampleList, addExample, getExampleDetail } from "@/apis/newModule";

export const useExampleStore = defineStore("example", () => {
  // 状态
  const exampleList = ref([]);
  const exampleDetail = ref(null);
  const isLoading = ref(false);
  const error = ref(null);
  const total = ref(0);
  const currentPage = ref(1);
  const pageSize = ref(10);

  /**
   * 获取示例列表
   * @param {object} params - 查询参数
   * @returns {Promise} - 返回示例列表
   */
  const fetchExampleList = async (params) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getExampleList(params);
      exampleList.value = res.list || [];
      total.value = res.total || 0;
      currentPage.value = params.page || 1;
      return res;
    } catch (err) {
      error.value = err.message || "获取示例列表失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 获取示例详情
   * @param {string} id - 示例ID
   * @returns {Promise} - 返回示例详情
   */
  const fetchExampleDetail = async (id) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await getExampleDetail(id);
      exampleDetail.value = res;
      return res;
    } catch (err) {
      error.value = err.message || "获取示例详情失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * 新增示例
   * @param {object} data - 示例数据
   * @returns {Promise} - 返回新增结果
   */
  const add = async (data) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await addExample(data);
      // 新增成功后刷新列表
      await fetchExampleList({ page: 1, size: 10 });
      return res;
    } catch (err) {
      error.value = err.message || "新增示例失败";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  return {
    exampleList,
    exampleDetail,
    isLoading,
    error,
    total,
    currentPage,
    pageSize,
    fetchExampleList,
    fetchExampleDetail,
    add,
  };
});
```

### 3. 页面使用规范

#### 3.1 导入状态管理

1. 在页面组件中导入对应模块的状态管理
2. 使用 `useStore` 函数获取状态管理实例

#### 3.2 数据获取

1. 在 `onMounted` 生命周期中调用状态管理的 `fetch` 方法获取数据
2. 处理加载状态和错误状态

#### 3.3 数据渲染

1. 使用状态管理中的响应式状态进行页面渲染
2. 根据接口返回的数据结构进行渲染，确保字段名与接口返回一致

#### 3.4 事件处理

1. 调用状态管理中的方法处理用户操作
2. 处理操作结果和错误

#### 3.5 示例代码

```vue
<template>
  <view class="page-container">
    <!-- 加载状态 -->
    <view v-if="exampleStore.isLoading" class="loading">
      <text>加载中...</text>
    </view>

    <!-- 错误状态 -->
    <view v-else-if="exampleStore.error" class="error">
      <text>{{ exampleStore.error }}</text>
      <button @click="fetchData">重试</button>
    </view>

    <!-- 数据渲染 -->
    <view v-else class="list">
      <view
        v-for="item in exampleStore.exampleList"
        :key="item.id"
        class="item"
      >
        <text class="title">{{ item.name }}</text>
        <text class="desc">{{ item.description }}</text>
        <button @click="handleAdd">新增</button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { onMounted } from "vue";
import { useExampleStore } from "@/store/newModule";

const exampleStore = useExampleStore();

// 获取数据
const fetchData = async () => {
  try {
    await exampleStore.fetchExampleList({ page: 1, size: 10 });
  } catch (err) {
    console.error("获取数据失败:", err);
  }
};

// 新增示例
const handleAdd = async () => {
  try {
    await exampleStore.add({
      name: "示例名称",
      description: "示例描述",
    });
    uni.showToast({ title: "新增成功", icon: "success" });
  } catch (err) {
    uni.showToast({ title: "新增失败", icon: "none" });
  }
};

// 页面加载时获取数据
onMounted(() => {
  fetchData();
});
</script>

<style scoped>
/* 样式 */
</style>
```

### 4. 数据处理规范

#### 4.1 响应数据处理

1. **响应拦截器**：后端已在响应拦截器中处理统一返回 `data`，无需使用 `res.data`
2. **数据结构**：直接使用接口返回的数据结构，不进行额外处理
3. **字段映射**：如果接口返回的字段名与前端使用的字段名不一致，在状态管理中进行映射

#### 4.2 分页数据处理

1. **状态定义**：在状态管理中定义 `total`、`currentPage`、`pageSize` 等分页相关状态
2. **数据更新**：获取列表数据后更新分页状态
3. **分页逻辑**：实现分页加载、下拉刷新、上拉加载更多等功能

#### 4.3 示例代码

```javascript
// 分页数据处理
const fetchExampleList = async (params) => {
  isLoading.value = true;
  error.value = null;
  try {
    const res = await getExampleList(params);
    // 处理分页数据
    if (params.page === 1) {
      // 第一页，替换数据
      exampleList.value = res.list || [];
    } else {
      // 非第一页，追加数据
      exampleList.value = [...exampleList.value, ...(res.list || [])];
    }
    total.value = res.total || 0;
    currentPage.value = params.page || 1;
    return res;
  } catch (err) {
    error.value = err.message || "获取示例列表失败";
    throw err;
  } finally {
    isLoading.value = false;
  }
};
```

### 5. 错误处理规范

#### 5.1 接口错误处理

1. **拦截器处理**：响应拦截器统一处理错误，返回标准化的错误对象
2. **状态管理处理**：状态管理捕获错误并设置错误状态，同时抛出错误
3. **页面处理**：页面捕获错误并显示错误信息，提供重试功能

#### 5.2 错误类型

1. **网络错误**：网络连接失败、超时等
2. **服务器错误**：服务器内部错误、数据库错误等
3. **业务错误**：参数错误、权限不足等

#### 5.3 错误提示

1. **全局提示**：使用 `uni.showToast` 显示错误提示
2. **页面提示**：在页面中显示详细的错误信息
3. **日志记录**：在控制台记录错误详情，便于调试

### 6. 性能优化建议

#### 6.1 接口调用优化

1. **减少重复调用**：使用状态管理缓存数据，避免重复调用接口
2. **批量请求**：合并多个相关接口请求，减少HTTP请求次数
3. **缓存策略**：对不常变化的数据进行缓存，如配置信息、静态数据等

#### 6.2 数据处理优化

1. **防抖节流**：对频繁触发的接口调用（如搜索）使用防抖节流
2. **懒加载**：对列表数据使用懒加载，提高页面加载速度
3. **分页加载**：使用分页加载减少一次性加载的数据量

#### 6.3 代码优化

1. **模块化**：将接口和状态管理模块化，提高代码可维护性
2. **类型定义**：使用TypeScript或JSDoc注释定义接口参数和返回值类型
3. **代码复用**：提取通用的接口调用和状态管理逻辑，减少代码重复

### 7. 接口文档管理

#### 7.1 接口文档规范

1. **JSDoc注释**：为每个接口函数添加详细的JSDoc注释
2. **参数说明**：明确参数类型、必填项、默认值等
3. **返回值说明**：说明返回数据的结构和字段含义
4. **错误处理**：说明可能的错误类型和处理方式

#### 7.2 接口测试

1. **Postman测试**：使用Postman测试接口的正确性
2. **Mock数据**：在开发阶段使用Mock数据进行测试
3. **集成测试**：在集成环境中测试接口的实际表现

## 最佳实践

1. **统一规范**：严格按照接口创建和使用规范进行开发
2. **数据驱动**：根据后端接口返回的数据结构进行页面渲染
3. **状态管理**：使用状态管理封装接口调用，减少代码重复
4. **错误处理**：统一处理接口错误，提供友好的错误提示
5. **性能优化**：优化接口调用和数据处理，提高页面性能
6. **文档化**：为接口和状态管理添加详细的文档和注释

## 维护指南

1. **新增接口**：按照接口封装规范在对应模块的接口文件中添加新接口
2. **更新接口**：当接口参数或返回值发生变化时，更新接口函数和状态管理
3. **删除接口**：当接口不再使用时，从接口文件和状态管理中删除
4. **测试接口**：在开发和集成环境中测试接口的正确性
5. **监控接口**：监控接口的调用频率、响应时间和错误率

## 总结

本接口使用管理技能包提供了一套完整的接口使用管理方案，通过遵循这些规范和最佳实践，可以提高接口调用的一致性、可维护性和性能，确保项目的接口使用和数据管理更加规范和高效。
