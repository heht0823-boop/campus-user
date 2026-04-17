---
name: 接口管理使用技能包
description: 当使用接口进行真实页面渲染时触发
---

核心目录规范
apis/：按模块拆分接口文件（auth、common、errand、lostFound、secondhand、home 等）
store/：与接口模块一一对应，基于 Pinia 做状态管理
二、接口封装规范
统一导入 request 工具
命名：文件小写驼峰，函数「动词 + 名词」（getList/publish/update）
加 JSDoc 注释：标注参数、类型、必填、返回值
仅封装请求，不处理错误，错误由拦截器统一处理
三、状态管理（Pinia）规范
存储：list、detail、isLoading、error、total、page、size
方法：以 fetch 开头获取数据
流程：开启 loading → 请求 → 赋值状态 → 捕获错误 → 关闭 loading
必须抛出错误，供页面捕获处理
新增 / 编辑 / 删除后自动刷新列表
四、页面使用规范
导入对应 store，直接使用响应式数据
onMounted 调用 fetch 方法加载数据
页面渲染：loading → error → 列表
事件调用 store 方法，用 try/catch 处理结果
统一用 uni.showToast 做结果提示
五、数据处理规范
拦截器已剥壳 data，直接使用 res
分页：第 1 页覆盖，后续页追加
字段映射统一在 store 处理，不在页面处理
六、错误处理规范
拦截器统一捕获
store 记录 error 并抛出
页面展示错误 + 重试按钮
提示：业务提示用 toast，页面错误用占位区展示
七、性能优化规范
数据缓存，避免重复请求
搜索做防抖，列表做分页 / 懒加载
模块化复用，减少冗余代码
合理使用 loading 提升体验
八、开发流程
新建接口 → 封装 store → 页面导入调用 → 异常处理 → 多场景测试

九、路由注册规范
所有新增页面必须在 pages.json 中注册路由，包含路径、导航栏标题、背景色和文字样式
路由配置必须与页面实际路径保持一致
导航栏样式统一使用主题色（#1296db）和白色文字
