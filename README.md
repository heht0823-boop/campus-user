# 校园综合服务小程序用户端

一个基于 uni-app + Vue 3 + Pinia 开发的校园综合服务用户端项目，面向微信小程序场景，覆盖校园教务、校园生活、消息互动、AI 助手与个人中心等常见校园服务。

项目当前包含完整的页面路由、状态管理、接口封装、公共组件、样式体系与静态资源，适合作为校园服务类小程序前端、毕业设计、课程设计或 uni-app 实战项目使用。

## 项目特性

- 校园教务：课表、成绩查询、一键查分、选课辅助、课程查询、考场查询、评教、班级管理
- 校园生活：校园卡、失物招领、跑腿代办、二手交易、统一发布、订单与收藏管理
- 用户体系：学号/工号密码登录、实名认证、地址管理、个人资料、系统设置
- 消息互动：消息中心、通知详情、私信对话、公告查看
- AI 能力：AI 助手、搜索页 AI 问答、流式打字机响应、智能路由建议
- 工程封装：统一请求拦截、Token 自动携带、登录过期处理、防重复请求、图片上传、分页组合式函数
- UI 基础：自定义导航栏、状态栏适配、骨架屏、空状态、虚拟列表、卡片组件、统一 SCSS 样式变量

## 技术栈

| 类别 | 技术 |
| --- | --- |
| 跨端框架 | uni-app |
| 前端框架 | Vue 3 |
| 状态管理 | Pinia |
| 样式 | SCSS |
| 网络请求 | uni.request / uni.uploadFile |
| 调试与数据脚本 | Node.js、Axios、Faker |
| 目标端 | 微信小程序，兼容 uni-app 支持的其他端 |

## 目录结构

```text
campus-user/
├── apis/                  # 后端接口封装
├── components/            # 通用组件与业务卡片组件
├── composables/           # 组合式逻辑，如分页列表
├── data/                  # 本地知识库与静态业务数据
├── mixins/                # 全局 mixin，如状态栏适配
├── pages/                 # 页面文件
│   ├── ai/                # AI 助手
│   ├── card/              # 校园卡
│   ├── chat/              # 私信对话
│   ├── class/             # 班级
│   ├── course/            # 课程与选课
│   ├── education/         # 教务聚合页
│   ├── evaluation/        # 评教
│   ├── exam/              # 考试与考场
│   ├── feedback/          # 意见反馈
│   ├── home/              # 首页与全部功能
│   ├── life/              # 失物、跑腿、二手、发布
│   ├── login/             # 登录
│   ├── message/           # 消息中心
│   ├── mine/              # 我的
│   ├── score/             # 成绩
│   ├── search/            # 全局搜索
│   ├── timetable/         # 课表
│   ├── teacher/           # 教师信息
│   └── user/              # 用户资料、地址、订单等
├── scripts/               # 本地数据填充/接口调试脚本
├── static/                # 图片与图标资源
├── store/                 # Pinia 状态模块
├── styles/                # 全局样式、变量、组件样式
├── utils/                 # 请求、配置、鉴权、上传、定位、AI 路由等工具
├── App.vue                # 应用入口组件
├── main.js                # Vue / Pinia 初始化
├── manifest.json          # uni-app 应用与小程序配置
├── pages.json             # 页面、分包、TabBar 配置
└── package.json           # Node 依赖与辅助脚本
```

## 快速开始

### 1. 环境要求

- Node.js 16 或更高版本
- HBuilderX 3.x 或更高版本
- 微信开发者工具
- 可访问的后端服务，默认接口地址为 `https://localhost:3000/api`

### 2. 安装依赖

```bash
npm install
```

### 3. 配置后端地址

接口基础地址位于 `utils/config.js`：

```js
const SERVER_ORIGIN = "https://localhost:3000"
const API_PREFIX = "/api"
```

如果你的后端不是本地 HTTPS 服务，请将 `SERVER_ORIGIN` 修改为实际地址，例如：

```js
const SERVER_ORIGIN = "https://your-domain.com"
```

注意：`apis/ai.js` 中也有 AI 接口基础地址，若后端地址变更，请同步调整。

### 4. 使用 HBuilderX 运行

1. 打开 HBuilderX
2. 选择“文件” -> “导入” -> “从本地目录导入”
3. 导入本项目根目录
4. 运行到“微信开发者工具”
5. 在微信开发者工具中确认 `manifest.json` 内的 `mp-weixin.appid` 是否为你的 AppID

### 5. 微信小程序配置

`manifest.json` 中已配置微信小程序：

```json
"mp-weixin": {
  "appid": "wxf741037201f7cb18",
  "setting": {
    "urlCheck": false
  },
  "permission": {
    "scope.userLocation": {
      "desc": "用于在地图中获取当前位置并选择地址"
    }
  },
  "requiredPrivateInfos": ["getLocation"]
}
```

上传自己的小程序前，建议修改：

- `appid`：替换为自己的微信小程序 AppID
- `urlCheck`：生产环境建议开启合法域名校验
- 服务器域名：在微信公众平台配置 request、uploadFile 等合法域名
- 定位权限文案：根据实际业务调整

## 常用命令

```bash
# 安装依赖
npm install

# 执行本地数据填充/接口调试脚本
npm run seed

# 当前未配置自动化测试
npm test
```

说明：本项目主要通过 HBuilderX / 微信开发者工具运行与构建，`package.json` 暂未配置普通 Web 开发服务器脚本。

## 核心功能模块

### 首页与功能入口

- 首页快捷入口
- 全部功能聚合
- 教务公告
- 全局搜索入口
- AI 助手入口

相关文件：

- `pages/home/index.vue`
- `pages/home/functions.vue`
- `utils/featureRegistry.js`

### 登录与用户中心

- 学号/工号密码登录
- Token 本地存储
- 登录过期自动跳转
- 个人资料、设置、实名认证、地址管理

相关文件：

- `pages/login/index.vue`
- `apis/auth.js`
- `store/user.js`
- `store/auth.js`

### 教务服务

- 课表查看与发布
- 成绩查询与成绩详情
- 一键查分
- 课程查询与选课辅助
- 考试安排与考场详情
- 评教
- 班级信息

相关目录：

- `pages/timetable/`
- `pages/score/`
- `pages/course/`
- `pages/exam/`
- `pages/evaluation/`
- `pages/class/`

### 校园生活服务

- 失物招领
- 跑腿代办
- 二手交易
- 统一发布入口
- 图片上传
- 评论、收藏、订单、我的发布

相关目录：

- `pages/life/`
- `components/life/`
- `apis/business.js`
- `store/business.js`

### 校园卡

- 校园卡首页
- 充值
- 付款码
- 挂失
- 消费记录
- 数据统计

相关目录：

- `pages/card/`
- `apis/card.js`
- `store/card.js`

### 消息、私信与公告

- 消息中心
- 消息详情
- 私信对话
- 公告详情
- 通知提醒

相关目录：

- `pages/message/`
- `pages/chat/`
- `pages/notice/`
- `apis/message.js`
- `apis/chat.js`
- `apis/announcement.js`

### AI 助手

- AI 对话
- AI 流式响应
- 智能建议
- 本地校园知识库
- 搜索页 AI 结果归一化

相关文件：

- `pages/ai/chat.vue`
- `apis/ai.js`
- `utils/aiRoute.js`
- `data/knowledge/campusKnowledge.js`
- `AI_CAMPUS_ASSISTANT_KNOWLEDGE.md`

## 接口约定

项目统一通过 `utils/request.js` 封装网络请求。

### 请求基础规则

- 默认基础地址：`https://localhost:3000/api`
- 默认超时时间：`5000ms`
- 默认请求头：`Content-Type: application/json`
- 登录后自动携带：`Authorization: Bearer <token>`
- 支持 `GET`、`POST`、`PUT`、`DELETE`、上传、SSE/分块流式请求

### 后端成功响应格式

普通接口默认期望后端返回：

```json
{
  "code": 200,
  "msg": "success",
  "data": {}
}
```

当 `code === 200` 时，请求 Promise 会直接 resolve `data`。

### 登录过期处理

当接口返回 `401` 且不是显式 `authRequired: false` 时，会：

1. 弹出“登录已过期”
2. 清空本地缓存
3. 跳转到 `/pages/login/index`

## 本地数据脚本

现行的演示数据统一使用后端 `campus-server` 的受保护脚本；请先阅读 `campus-server/scripts/demo/README.md`，在隔离 `_demo`/`_test` 库和模拟模式下执行 `npm run demo:seed`。

本目录的 `scripts/seed.js` 是保留的旧版用户侧脚本，仍由 `npm run seed` 显式调用，但需要 `RUN_LEGACY_USER_SEED=true` 且目标为本机地址；它不应作为默认数据初始化入口。该文件存在既有未提交改动，本轮不覆盖或删除。

```bash
npm run demo:seed  # 在 campus-server 目录执行
```

## 发布与打包

### 微信小程序

1. 在 HBuilderX 中选择“发行” -> “小程序-微信”
2. 填写或确认微信小程序 AppID
3. 生成微信小程序项目
4. 使用微信开发者工具打开生成目录
5. 预览、真机调试并上传

### App 或其他小程序端

uni-app 支持多端发布，具体可根据 `manifest.json` 中的目标平台配置进行扩展。

## GitHub 上传建议

上传到 GitHub 前建议确认：

- 不提交 `node_modules/`
- 不提交 `unpackage/`
- 不提交 `.hbuilderx/`
- 不提交真实生产密钥、Token、证书或隐私配置
- 将 `manifest.json` 中的 AppID 替换为自己的项目配置
- 将 `utils/config.js` 中的后端地址替换为示例地址或说明文档中的配置方式

当前 `.gitignore` 已忽略：

```text
node_modules/
unpackage/
.hbuilderx/
.DS_Store
```

## 开发规范建议

- 页面统一放在 `pages/`，新增页面后同步维护 `pages.json`
- 接口统一放在 `apis/`，避免页面中直接写请求路径
- 跨页面状态统一放在 `store/`
- 通用 UI 抽象到 `components/`
- 业务工具函数放在 `utils/`
- 可复用页面逻辑放在 `composables/`
- 静态图片、图标放在 `static/`

## 后续可优化方向

- 增加 `.env` 环境变量配置，区分开发、测试、生产接口地址
- 为 `package.json` 增加 uni-app CLI 运行与构建脚本
- 增加 ESLint、Prettier、Stylelint
- 增加基础单元测试或关键页面冒烟测试
- 将 `apis/ai.js` 的基础地址统一改为从 `utils/config.js` 读取
- 为 GitHub README 补充运行截图和接口文档链接

## 许可证

当前项目 `package.json` 中声明为 `ISC`。如需开源发布，可根据实际情况调整为 MIT、Apache-2.0 或其他许可证。
