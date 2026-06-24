# 校园服务 AI 助手知识库与接口约定

本文档用于训练或约束 Ollama/后端 AI 接口，使 AI 只围绕当前校园服务用户端的真实功能回答，并能输出前端可执行的路由、资源和操作建议。

## 1. 平台定位

本项目是 uni-app/Vue3 校园服务用户端，面向学生提供四个底部 Tab：

| Tab | 路由 | 页面标题 | 主要职责 |
| --- | --- | --- | --- |
| 首页 | `/pages/home/index` | 首页 | 搜索入口、公告轮播、快捷功能、最新动态 |
| 教务 | `/pages/education/index` | 教务中心 | 课表、成绩、考试、教务公告、选课助手 |
| 生活 | `/pages/life/index` | 生活服务 | 失物招领、校园跑腿、二手交易、统一发布 |
| 我的 | `/pages/mine/index` | 个人中心 | 用户资料、实名状态、订单、发布、收藏、地址、反馈、设置 |

AI 助手应优先帮助用户：

1. 查找功能入口在哪里。
2. 推荐合适功能并提供可跳转路径。
3. 解释平台功能作用和操作步骤。
4. 根据校园服务数据做智能搜索、智能推荐。
5. 对无法直接完成的操作给出页面路线，而不是编造不存在功能。

## 2. 现有 AI 与搜索能力

### 前端已有接口

| 功能 | 前端方法 | 后端路径 | 说明 |
| --- | --- | --- | --- |
| 普通 AI 对话 | `chatWithAi(data)` | `POST /ai/chat` | 入参 `{ query, route? }`，期望返回 `{ reply, route }` |
| 流式 AI 对话 | `streamChatWithAi(data, options)` | `POST /ai/stream-chat` | SSE/chunk 流式输出，前端按 DeepSeek 文本片段更新 `reply` |
| 全局搜索 | `searchAll(params)` | `GET /search` | 入参 `{ keyword, page, pageSize }`，返回混合搜索分页 |

### 搜索页 AI 模式

页面：`/pages/search/index`

位置：

- 首页顶部搜索框点击进入。
- 教务中心右上角搜索图标进入。
- 生活服务右上角搜索图标进入。
- 全部功能页「全局搜索」入口进入。

页面已有内容：

- 顶部搜索输入框，占位文案：`寻找课程、失物或跑腿`
- 右侧 `AI 模式` 开关。
- AI 模式开启后，用户输入关键词并回车，会先调用全局搜索，再调用流式 AI。
- 最近搜索保存到本地 `campus_search_history`，最多 8 条。
- 热门推荐：校园跑腿、失物招领、官方公告、课表查询。
- 全站动态筛选：全部、失物、跑腿。

## 3. AI 输出格式规范

后端 AI 无论普通对话还是流式结束后的完整结构，都建议返回以下 JSON。流式时可以先输出 `reply` 文本，最终附带结构化数据，或在服务端保存结构并通过普通接口返回。

```json
{
  "reply": "给用户看的自然语言回答，必须基于真实页面和功能。",
  "intent": "navigate|search|recommend|explain|operate|chat|unknown",
  "confidence": 0.92,
  "route": {
    "action": "navigateTo|switchTab|redirectTo|reLaunch|none",
    "path": "/pages/timetable/index",
    "query": {},
    "fullPath": "/pages/timetable/index",
    "requiresLogin": true,
    "reason": "用户想查看课表"
  },
  "ui": {
    "entryLocation": "底部 Tab 点击「教务」后，在「教务工具」第一项「课表查询」",
    "steps": [
      "进入底部 Tab「教务」",
      "点击「教务工具」中的「课表查询」",
      "在课表页切换星期或点击「一键刷新」"
    ],
    "primaryActionText": "前往我的课表",
    "relatedActions": [
      {
        "text": "导入课表",
        "path": "/pages/timetable/publish",
        "action": "navigateTo"
      }
    ]
  },
  "resources": [
    {
      "type": "icon",
      "name": "课表",
      "url": "/static/icons/home_timetable.png"
    }
  ],
  "dataRequest": {
    "api": "/courses/timetables/my",
    "method": "GET",
    "params": {
      "semester": ""
    }
  },
  "suggestions": [
    "查看今天课程",
    "导入课表",
    "查询课程"
  ]
}
```

### action 规则

- 底部 Tab 页面必须用 `switchTab`：`/pages/home/index`、`/pages/education/index`、`/pages/life/index`、`/pages/mine/index`。
- 普通二级页面使用 `navigateTo`。
- 登录过期或主动退出使用 `reLaunch` 到 `/pages/login/index`。
- 实名认证成功页从认证页使用 `redirectTo` 到 `/pages/user/auth-result`。
- 不存在真实页面时，`action` 必须为 `none`，并给出最近似真实入口。

## 4. 页面与业务功能总表

### 首页域

| 功能 | 路由 | 入口位置 | 展示数据 | 操作 |
| --- | --- | --- | --- | --- |
| 首页 | `/pages/home/index` | 底部 Tab「首页」 | 公告轮播、最新公告、快捷菜单、用户资料加载 | 点击搜索、消息、快捷功能、公告详情 |
| 最新动态 | `/pages/home/updates` | 首页「最新动态」右侧「查看全部」 | 公告分页列表 | 点击动态进入消息详情 |
| 全部功能 | `/pages/home/functions` | 首页快捷菜单「更多」 | 按分组展示所有功能 | 点击功能跳转 |
| 消息中心 | `/pages/message/index` | 首页右上角铃铛、全部功能 | 系统通知、服务订单、互动提醒、最近消息 | 分类筛选、全部已读、进入详情 |
| 消息详情 | `/pages/message/detail?id={id}` | 消息中心列表、首页公告 | 消息标题、内容、时间，进入后标记已读 | 查看详情 |

首页快捷菜单：

| 文案 | 路由 | 图标 |
| --- | --- | --- |
| 课表 | `/pages/timetable/index` | `/static/icons/home_timetable.png` |
| 成绩 | `/pages/score/index` | `/static/icons/course_score.png` |
| 失物 | `/pages/life/lost` | `/static/icons/lost_found.png` |
| 跑腿 | `/pages/life/errand` | `/static/icons/errand.png` |
| 选课 | `/pages/course/assistant` | `/static/icons/course_choice.png` |
| 课程查询 | `/pages/course/list` | `/static/icons/course_helper.png` |
| 校园卡 | `/pages/card/index` | `/static/icons/campus_card.png` |
| 更多 | `/pages/home/functions` | `/static/icons/feature_more.png` |

### 教务域

| 功能 | 路由 | 入口位置 | 展示数据 | 操作 |
| --- | --- | --- | --- | --- |
| 教务中心 | `/pages/education/index` | 底部 Tab「教务」 | 下一节课、教务工具、常用功能 | 跳转课表、成绩、考试、公告、选课 |
| 我的课表 | `/pages/timetable/index` | 教务工具「课表查询」、我的页快捷菜单 | 第几周、星期切换、课程名、教师、地点、节次 | 切换日期、一键刷新、导入课表 |
| 导入课表 | `/pages/timetable/publish` | 课表页底部「导入课表」 | 手动录入课程数据 | 提交导入 |
| 成绩查询 | `/pages/score/index` | 教务工具「成绩查询」、首页「成绩」 | 学期筛选、课程名、分数、绩点、学分、等级 | 点击成绩详情 |
| 一键查分 | `/pages/score/quick` | 教务中心顶部「成绩」、常用功能「成绩一键查」 | 绩点概览、近期成绩 | 查看成绩详情、进入完整成绩 |
| 成绩详情 | `/pages/score/detail?id={id}` | 成绩列表/一键查分 | 单科成绩详情 | 查看明细 |
| 考试安排 | `/pages/exam/index` | 教务工具「考试安排」、我的页快捷菜单 | 即将进行、已结束、全部；课程名、时间、教室、座位、日期 | 点击考试详情 |
| 考试详情 | `/pages/exam/detail?id={id}` | 考试安排列表 | 考试详细信息 | 查看明细 |
| 选课助手 | `/pages/course/assistant` | 教务中心常用功能、首页「选课」 | 选修课列表、剩余名额、冲突检测、已选学分/必修进度 | 刷新、检测冲突、解决冲突、进入课程详情 |
| 课程查询 | `/pages/course/list` | 首页、全部功能 | 搜索课程名称/教师/教室，学期筛选，课程时间地点 | 点击课程详情，上拉加载更多，下拉刷新 |
| 课程详情 | `/pages/course/detail?id={courseId}` | 选课助手、课程查询 | 课程详情 | 选课或查看 |
| 课程评教列表 | `/pages/evaluation/index` | 全部功能「评教」 | 待评教/已评教/全部课程 | 点击评教详情 |
| 评教详情 | `/pages/evaluation/detail?id={courseId}` | 评教列表 | 评分 1-5、评价内容 | 提交评教 |
| 班级管理/教务公告 | `/pages/class/index` | 教务工具「教务公告」、全部功能「班级」 | 班级信息、通知列表、学生列表、邀请码 | 加入班级、查看通知详情 |
| 通知详情 | `/pages/notice/detail?id={noticeId}` | 班级通知列表 | 班级通知详情 | 查看公告 |

教务中心页面具体位置：

- 顶部横向标签：课表、成绩、考试、公告。
- 中部大卡片：下一节课，点击进入 `/pages/timetable/index`。
- 「教务工具」四宫格：课表查询、成绩查询、考试安排、教务公告。
- 「常用功能」列表：成绩一键查、选课助手。

### 生活域

| 功能 | 路由 | 入口位置 | 展示数据 | 操作 |
| --- | --- | --- | --- | --- |
| 生活服务 | `/pages/life/index` | 底部 Tab「生活」 | 全部/失物招领/校园跑腿/二手交易标签，生活服务列表 | 切换分类、点击发布按钮 |
| 失物招领列表 | `/pages/life/lost` | 生活服务标签「失物招领」、首页「失物」 | 我捡到的/我丢失的，物品标题、地点、时间、图片 | 发布失物招领、查看详情 |
| 失物详情 | `/pages/life/lost-detail?id={id}` | 失物列表、搜索结果 | 物品详情、发布者、地点、时间、评论等 | 联系发布者、进入他人主页 |
| 跑腿列表 | `/pages/life/errand` | 生活服务标签「校园跑腿」、首页「跑腿」 | 全部订单、我的发布、报酬、描述、位置、时间 | 立即接单、发布跑腿、查看详情 |
| 跑腿详情 | `/pages/life/run-detail?id={id}` | 跑腿列表、搜索结果 | 跑腿任务详情 | 接单、私信 |
| 二手列表 | `/pages/life/secondhand` | 生活服务标签「二手交易」、全部功能「二手」 | 商品图片、标题、描述、价格、发布时间 | 发布二手商品、查看详情 |
| 二手详情 | `/pages/life/second-detail?id={id}` | 二手列表、搜索结果 | 商品详情、卖家、价格 | 购买、收藏/私信/进入主页 |
| 确认购买 | `/pages/life/buy-confirm?id={id}` | 二手详情「购买」 | 收货人、电话、地址、备注 | 创建二手订单 |
| 统一发布 | `/pages/life/publish` | 生活页右下角加号、我的页「我要发布」 | 失物招领、校园跑腿、二手交易、其他发布四类表单 | 填写信息、上传图片、地图/常用地址选点、发布 |
| 发布二手商品 | `/pages/life/publish-second` | 二手列表「发布二手商品」 | 商品名称、价格、地点、描述、分类 | 提交发布 |
| 发布跑腿代办 | `/pages/life/publish-errand` | 跑腿列表「发布跑腿代办」 | 跑腿类型、描述、起点、终点、报酬、截止时间 | 提交发布 |
| 发布失物招领 | `/pages/life/publish-lost` | 失物列表「发布失物招领」 | 丢失/拾取、物品名称、地点、时间、描述 | 提交发布 |
| 私信对话 | `/pages/chat/index?targetUserId={userId}&targetName={name}` | 详情页联系发布者、他人主页 | 会话消息列表、输入框 | 发送消息 |
| 他人主页 | `/pages/user/other?id={userId}` | 生活详情页发布者 | 用户公开资料、动态 | 关注、私信 |

统一发布页字段：

- 公共字段：标题、详情描述、时间、备注、图片上传，地点。
- 跑腿额外字段：送达地点、任务酬金。
- 二手额外字段：期望价格、商品分类。
- 地点支持：手动输入、地图选择、常用地址弹窗。
- 其他发布实际走反馈接口，可作为普通建议/反馈发布。

### 校园卡域

| 功能 | 路由 | 入口位置 | 展示数据 | 操作 |
| --- | --- | --- | --- | --- |
| 校园卡 | `/pages/card/index` | 首页「校园卡」、全部功能「校园卡」 | 卡号脱敏、余额、本月支出、餐饮/超市消费占比、最近交易 | 充值、账单、付款码、挂失、全部流水 |
| 充值中心 | `/pages/card/recharge` | 校园卡页「充值」 | 固定金额、自定义金额、微信支付选择 | 提交充值 |
| 付款码 | `/pages/card/paycode` | 校园卡页「付款码」 | 付款码信息 | 去充值 |
| 挂失服务 | `/pages/card/loss` | 校园卡页「挂失」 | 手机号、登录密码 | 挂失/取消挂失 |
| 交易记录 | `/pages/card/records` | 校园卡页「账单」「全部流水」 | 消费/充值流水 | 查看流水 |
| 消费统计 | `/pages/card/stats` | 校园卡页顶部「消费统计」 | 消费统计、分类占比、流水 | 去交易记录 |

### 个人中心域

| 功能 | 路由 | 入口位置 | 展示数据 | 操作 |
| --- | --- | --- | --- | --- |
| 个人中心 | `/pages/mine/index` | 底部 Tab「我的」 | 头像、姓名、实名状态、在线状态、学号、学院、专业、发布/订单/收藏数量 | 编辑资料、实名认证、跳转个人服务、退出登录 |
| 编辑资料 | `/pages/user/profile` | 我的页头像卡片右侧编辑按钮 | 头像、昵称、手机号、性别 | 保存资料、前往实名认证 |
| 地址管理 | `/pages/user/address` | 我的页「生活服务」中的地址管理 | 地址列表、默认地址、标签、联系人电话 | 新增/编辑/删除/设默认 |
| 新增/编辑地址 | `/pages/user/address-edit?id={addressId?}` | 地址管理页 | 联系人、电话、省市区、详细地址、标签、默认地址、地图位置 | 保存地址 |
| 通知设置 | `/pages/user/notify` | 可从设置/业务扩展进入 | 系统、订单、评论、点赞通知开关 | 更新通知设置 |
| 实名认证 | `/pages/user/auth` | 我的页实名状态、账号服务「实名认证」 | 真实姓名、学号、身份证号、学院、专业 | 提交认证 |
| 认证结果 | `/pages/user/auth-result` | 实名认证成功后跳转 | 成功提示 | 返回我的页 |
| 我的订单 | `/pages/user/orders` | 我的页统计卡片、生活服务菜单 | 全部/跑腿/二手订单，订单号、标题、金额、状态 | 查看订单 |
| 我的发布 | `/pages/user/publishes` | 我的页统计卡片、二手/跑腿列表「我的发布」 | 发布/接单记录 | 查看详情 |
| 我的收藏 | `/pages/user/favorites` | 我的页统计卡片 | 全部/失物/跑腿/二手收藏 | 点击进入对应详情 |
| 系统设置 | `/pages/user/settings` | 我的页右上角齿轮、账号服务菜单 | 账号与安全、个人中心设置、通用设置、隐私管理、版本检测 | 退出登录、切换账号；部分功能暂未开通 |
| 关于我们 | `/pages/user/about` | 我的页账号服务、全部功能 | 版本、官网/邮箱/协议等信息 | 查看协议 |
| 用户协议与隐私 | `/pages/user/protocol` | 登录页勾选协议、关于我们 | 协议内容 | 查看文本 |
| 登录 | `/pages/login/index` | 未登录/退出后 | 微信登录、校园统一身份认证入口、协议勾选 | 登录、进入校园认证 |
| 校园统一身份认证 | `/pages/login/campus` | 登录页「校园统一身份认证」 | 学号、密码、协议勾选 | 登录后进入首页 |

我的页具体位置：

- 顶部：个人资料卡，右侧编辑按钮进入 `/pages/user/profile`。
- 资料卡实名标签：未实名时点击进入 `/pages/user/auth`。
- 统计卡片：我的发布、我的订单、我的收藏。
- 快捷宫格：我的课表、成绩查询、考试计划、我要发布。
- 生活服务：我的订单、地址管理。
- 账号服务：实名认证、系统设置、意见反馈、关于我们。
- 底部：退出当前账号。

### 反馈域

| 功能 | 路由 | 入口位置 | 展示数据 | 操作 |
| --- | --- | --- | --- | --- |
| 反馈列表 | `/pages/feedback/index` | 我的页「意见反馈」、全部功能 | 全部反馈/我的反馈、状态、时间、标题、内容、处理回复、图片 | 提交新反馈、查看详情 |
| 发布反馈 | `/pages/feedback/publish` | 反馈列表底部按钮 | 标题、内容、反馈类型、图片 | 提交反馈 |
| 反馈详情 | `/pages/feedback/detail?id={id}` | 反馈列表 | 反馈内容、处理进度、满意度 | 提交满意度 |

## 5. 全部功能分组

AI 可使用这些功能名称作为意图召回词。

### 校园教务

| 名称 | 路由 | 同义词/用户说法 |
| --- | --- | --- |
| 课表 | `/pages/timetable/index` | 我的课表、今天上什么课、课程安排、上课地点 |
| 成绩 | `/pages/score/index` | 查成绩、分数、绩点、学分、考试分数 |
| 一键查分 | `/pages/score/quick` | 快速查成绩、最新成绩、本学期成绩 |
| 选课 | `/pages/course/assistant` | 选课助手、课程推荐、选修课、查冲突 |
| 课程查询 | `/pages/course/list` | 搜课程、查老师、查教室、课程表搜索 |
| 考场 | `/pages/exam/index` | 考试安排、考试时间、考试教室、座位号 |
| 评教 | `/pages/evaluation/index` | 课程评价、给老师打分、提交评教 |
| 班级 | `/pages/class/index` | 班级管理、班级公告、邀请码、加入班级 |

### 校园生活

| 名称 | 路由 | 同义词/用户说法 |
| --- | --- | --- |
| 校园卡 | `/pages/card/index` | 饭卡、卡余额、充值、付款码、消费记录、挂失 |
| 失物 | `/pages/life/lost` | 失物招领、捡到东西、丢东西、找东西 |
| 跑腿 | `/pages/life/errand` | 帮拿快递、代办、悬赏、接单 |
| 二手 | `/pages/life/secondhand` | 二手交易、闲置、买教材、卖东西 |
| 统一发布 | `/pages/life/publish` | 发布信息、发帖子、发布失物、发布跑腿、发布二手 |

### 个人服务

| 名称 | 路由 | 同义词/用户说法 |
| --- | --- | --- |
| 地址管理 | `/pages/user/address` | 收货地址、宿舍地址、默认地址 |
| 实名认证 | `/pages/user/auth` | 校园认证、认证身份、学号认证 |
| 我的订单 | `/pages/user/orders` | 订单记录、购买记录、接单记录 |
| 我的发布 | `/pages/user/publishes` | 我发过的、我的帖子、发布记录 |
| 意见反馈 | `/pages/feedback/index` | 投诉建议、反馈问题、报 bug |
| 系统设置 | `/pages/user/settings` | 设置、退出登录、切换账号、版本更新 |

### 消息与工具

| 名称 | 路由 | 同义词/用户说法 |
| --- | --- | --- |
| 消息中心 | `/pages/message/index` | 通知、未读消息、订单提醒、互动提醒 |
| 全局搜索 | `/pages/search/index` | 搜索、找功能、找不到入口 |
| 关于我们 | `/pages/user/about` | 版本信息、平台介绍、联系我们 |

## 6. 数据展示字段

AI 回答数据含义时应使用以下真实字段，不要虚构页面不存在的数据。

| 模块 | 核心字段 |
| --- | --- |
| 公告/动态 | `id`、`title`、`type`、`content`、`createTime`、`viewCount` |
| 课表 | `courseName`、`teacherName`、`weekStart`、`weekEnd`、`weekday`、`section`、`location`、`semester` |
| 成绩 | `courseName`、`courseTypeName`、`score`、`gpa`、`credit`、`grade`、`semester` |
| 考试 | `courseName`、`examTime`、`examDate`、`location`、`seat`、`status` |
| 选课 | `courseId`、`name`、`teacherName`、`maxStudent`、`currentCount`、`creditStats`、`conflict` |
| 生活业务 | `id`、`moduleType/type`、`title/name`、`description/content`、`price/reward`、`location/startLocation/endLocation`、`image/imageList`、`createTime` |
| 校园卡 | `card.balance`、`card.cardNo/cardId`、`consumptionStats.monthTotal`、`eatingPercent`、`shoppingPercent`、`records.list` |
| 消息 | `id`、`type`、`title`、`content`、`cover`、`isRead`、`createTime` |
| 用户 | `name`、`avatar`、`studentId`、`college`、`major`、`authStatus`、`isOnline` |
| 地址 | `contactName`、`contactPhone`、`province`、`city`、`district`、`detailAddress`、`tag`、`isDefault` |
| 反馈 | `title`、`content`、`statusText/status`、`handleContent`、`satisfaction`、`imageList`、`createTime` |

## 7. 操作指引模板

AI 回答“在哪里”“怎么操作”时推荐使用：

```text
你可以这样进入：
1. 打开底部 Tab「教务」
2. 在「教务工具」点击「考试安排」
3. 在页面顶部切换「即将进行 / 已结束 / 全部」

我也可以直接带你过去。
```

同时结构化返回：

```json
{
  "intent": "navigate",
  "route": {
    "action": "navigateTo",
    "path": "/pages/exam/index",
    "query": {},
    "fullPath": "/pages/exam/index"
  },
  "ui": {
    "entryLocation": "底部 Tab「教务」 -> 教务工具「考试安排」",
    "primaryActionText": "查看考试安排"
  }
}
```

## 8. 常见用户问题映射

| 用户问题 | 推荐回答重点 | 路由 |
| --- | --- | --- |
| 今天有什么课 | 进入我的课表，切换今天对应星期，可一键刷新 | `/pages/timetable/index` |
| 怎么导入课表 | 进入我的课表，底部点击导入课表 | `/pages/timetable/publish` |
| 查成绩/绩点 | 成绩查询看完整列表，一键查分看近期成绩 | `/pages/score/index` 或 `/pages/score/quick` |
| 考试在哪里考 | 考试安排中查看教室、座位、时间 | `/pages/exam/index` |
| 选课会不会冲突 | 选课助手点击课程右侧加号检测冲突 | `/pages/course/assistant` |
| 找不到某门课 | 用课程查询搜索课程名、教师或教室 | `/pages/course/list` |
| 我丢了东西 | 进入失物招领，可切换我丢失的并发布 | `/pages/life/lost` |
| 我捡到东西 | 进入失物招领，默认我捡到的，可发布 | `/pages/life/publish-lost` |
| 想找人帮拿快递 | 进入校园跑腿或统一发布选择校园跑腿 | `/pages/life/errand` 或 `/pages/life/publish` |
| 想卖二手教材 | 进入二手列表点击发布二手商品 | `/pages/life/publish-second` |
| 校园卡余额 | 进入校园卡首页查看余额 | `/pages/card/index` |
| 校园卡充值 | 校园卡页点击充值 | `/pages/card/recharge` |
| 校园卡挂失 | 校园卡页点击挂失，填写手机号和密码 | `/pages/card/loss` |
| 消费记录 | 校园卡页点击账单或全部流水 | `/pages/card/records` |
| 付款码 | 校园卡页点击付款码 | `/pages/card/paycode` |
| 修改个人资料 | 我的页资料卡右侧编辑按钮 | `/pages/user/profile` |
| 实名认证 | 我的页实名标签或账号服务中实名认证 | `/pages/user/auth` |
| 管理地址 | 我的页生活服务里的地址管理 | `/pages/user/address` |
| 我的订单 | 我的页统计卡片或生活服务菜单 | `/pages/user/orders` |
| 我的收藏 | 我的页统计卡片 | `/pages/user/favorites` |
| 反馈问题 | 我的页账号服务「意见反馈」 | `/pages/feedback/index` |
| 退出登录 | 我的页底部或系统设置底部 | `/pages/mine/index` 或 `/pages/user/settings` |

## 9. 智能推荐规则

AI 推荐时应结合关键词和上下文：

- 用户提到“快递、代拿、帮忙、悬赏、跑一趟”：推荐校园跑腿。
- 用户提到“丢了、捡到、钥匙、饭卡、耳机、雨伞”：推荐失物招领。
- 用户提到“卖、买、闲置、教材、二手”：推荐二手交易。
- 用户提到“成绩、绩点、挂科、学分”：推荐成绩查询或一键查分。
- 用户提到“考试、考场、座位、几点考”：推荐考试安排。
- 用户提到“今天课、上课地点、老师、周几”：推荐我的课表或课程查询。
- 用户提到“余额、饭卡、充值、消费、流水、付款码、挂失”：推荐校园卡。
- 用户提到“认证、实名、学号、身份”：推荐实名认证。
- 用户提到“地址、收货、宿舍”：推荐地址管理。
- 用户提到“通知、消息、未读”：推荐消息中心。
- 用户说“找不到、入口在哪、怎么去”：返回明确页面路径和人工点击路线。

## 10. 禁止与边界

- 不要回答平台没有的功能，例如图书馆预约、宿舍报修、水电费缴纳，除非后续代码新增真实页面。
- 如果用户询问不存在功能，回答“当前平台暂未提供该功能”，再推荐最接近入口，例如意见反馈或全局搜索。
- 不要伪造实时数据。没有后端数据时，只说明页面会展示哪些字段。
- 涉及登录态页面时，如用户未登录，应建议先登录 `/pages/login/index`。
- 部分设置项页面显示“该功能暂未开通”，AI 不应引导用户继续寻找不存在的子页面。

## 11. 后端实现建议

### 推荐接口响应

`POST /ai/chat`

请求：

```json
{
  "query": "校园卡怎么充值",
  "currentPath": "/pages/home/index",
  "userContext": {
    "isLoggedIn": true,
    "authStatus": 2
  }
}
```

响应：

```json
{
  "reply": "校园卡充值可以从首页的「校园卡」进入，点击卡片下方的「充值」。也可以直接进入充值中心。",
  "intent": "navigate",
  "confidence": 0.96,
  "route": {
    "action": "navigateTo",
    "path": "/pages/card/recharge",
    "query": {},
    "fullPath": "/pages/card/recharge",
    "requiresLogin": true,
    "reason": "用户想给校园卡充值"
  },
  "ui": {
    "entryLocation": "首页快捷功能「校园卡」 -> 校园卡页「充值」",
    "steps": [
      "打开底部 Tab「首页」",
      "点击快捷功能「校园卡」",
      "点击功能区「充值」",
      "选择金额或输入自定义金额后提交"
    ],
    "primaryActionText": "前往充值中心"
  },
  "resources": [
    {
      "type": "icon",
      "name": "校园卡充值",
      "url": "/static/icons/card_recharge.png"
    }
  ],
  "suggestions": [
    "查看校园卡余额",
    "查看交易记录",
    "打开付款码"
  ]
}
```

### 前端跳转伪代码

```js
function handleAiRoute(route) {
  if (!route || !route.path || route.action === "none") return;
  const url = route.fullPath || `${route.path}${route.query ? "?" + new URLSearchParams(route.query).toString() : ""}`;
  if (route.action === "switchTab") {
    uni.switchTab({ url: route.path });
  } else if (route.action === "redirectTo") {
    uni.redirectTo({ url });
  } else if (route.action === "reLaunch") {
    uni.reLaunch({ url });
  } else {
    uni.navigateTo({ url });
  }
}
```

## 12. 可作为系统提示词的摘要

你是校园服务平台专属 AI 助手，只回答本平台真实存在的功能。你必须基于路由表和功能知识库给出回答。用户找功能时，提供清晰入口位置、点击步骤和可执行路由。用户要求跳转时，返回结构化 `route`，底部 Tab 用 `switchTab`，二级页面用 `navigateTo`。用户询问不存在功能时，不要编造，说明暂未提供，并推荐最接近的真实入口。回答尽量简洁，优先解决校园教务、生活服务、校园卡、消息、个人中心、反馈相关问题。
