# 前端页面后端接口补齐清单

本文档基于当前 UniApp + Vue3 微信小程序前端页面、`apis/`、`store/`、`pages/` 的实际调用情况整理。目标是：后端补齐接口后，前端只需要在现有 `apis` 与 `store` 中接入，不需要重构页面结构。

## 1. 当前静态检查结论

- `pages.json` 已注册页面均存在。
- 页面静态路由目标均已注册。
- Vue SFC、页面模板、JS 脚本静态解析通过。
- SCSS 已补齐缺失变量：`$spacing-6`、`$spacing-10`、`$spacing-14`、`$spacing-18`、`$spacing-36`。
- 已修复旧登录路由大小写问题：统一为 `/pages/login/index`。
- 已修复收藏列表点击无跳转问题：按 `moduleType` 跳转到对应详情页。

## 2. 必须优先补齐的接口

### 2.1 获取业务详情

影响页面：

- `pages/life/second-detail.vue`
- `pages/life/run-detail.vue`
- `pages/life/lost-detail.vue`
- `pages/life/buy-confirm.vue`
- `pages/user/favorites.vue`

当前缺陷：

- 详情页目前依赖列表缓存或重新拉取前 50 条列表后匹配 `id`。
- 用户从收藏、分享、扫码、通知、刷新页面直接进入详情时，可能找不到详情。
- 列表接口不适合承载完整详情字段，如多图、完整评论、发布者完整信息。

建议接口：

`GET /api/businesses/:moduleType/:id`

请求参数：

| 参数 | 位置 | 类型 | 必传 | 说明 |
| --- | --- | --- | --- | --- |
| `moduleType` | path | string | 是 | `lost` `run` `second` |
| `id` | path | number | 是 | 业务 ID |

响应字段：

```json
{
  "id": 1,
  "moduleType": "second",
  "type": "second",
  "userId": 10,
  "publisherName": "string",
  "publisherAvatar": "string",
  "publisherCollege": "string",
  "publisherMajor": "string",
  "title": "string",
  "name": "string",
  "description": "string",
  "price": 3500,
  "location": "string",
  "startLocation": "string",
  "endLocation": "string",
  "eventTime": "2026-04-24T00:00:00.000Z",
  "deadline": "2026-04-24T00:00:00.000Z",
  "remark": "string",
  "status": 0,
  "statusText": "string",
  "viewCount": 0,
  "likeCount": 0,
  "commentCount": 0,
  "isLiked": false,
  "isFavorited": false,
  "image": "string",
  "imageList": ["string"],
  "comments": [
    {
      "id": 1,
      "userId": 2,
      "userName": "string",
      "userAvatar": "string",
      "content": "string",
      "parentId": null,
      "createTime": "2026-04-24T00:00:00.000Z"
    }
  ],
  "createTime": "2026-04-24T00:00:00.000Z"
}
```

前端对齐：

- `apis/business.js` 新增 `getBusinessDetail(moduleType, id)`。
- `store/business.js` 新增 `fetchDetail(moduleType, id)`，详情页优先调用详情接口，列表缓存只作为瞬时优化。

### 2.2 跑腿接单

影响页面：

- `pages/life/errand.vue`
- `pages/life/run-detail.vue`
- `pages/user/orders.vue`

当前缺陷：

- 页面存在“立即接单”按钮，但当前只能提示“接口文档未提供接单接口”。
- 接单后无法进入我的接单、我的订单状态闭环。

建议接口：

`POST /api/businesses/errand/:id/accept`

请求参数：

| 参数 | 位置 | 类型 | 必传 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | path | number | 是 | 跑腿任务 ID |
| `remark` | body | string | 否 | 接单备注 |

响应字段：

```json
{
  "orderId": 1,
  "orderNo": "ER202604260001",
  "businessType": "run",
  "businessId": 1,
  "businessTitle": "string",
  "publisherUserId": 10,
  "acceptUserId": 20,
  "amount": 15,
  "status": 1,
  "payStatus": 0,
  "createTime": "2026-04-26T00:00:00.000Z"
}
```

前端对齐：

- `apis/business.js` 新增 `acceptErrand(id, data)`。
- `store/business.js` 新增 `acceptErrandOrder(id, data)`，成功后刷新 `orders` 与 `publishes/accept`。

### 2.3 二手商品下单/确认购买

影响页面：

- `pages/life/buy-confirm.vue`
- `pages/life/second-detail.vue`
- `pages/user/orders.vue`

当前缺陷：

- 确认购买页已有收货联系人、电话、地址表单，但没有提交接口。
- 无法生成二手交易订单。

建议接口：

`POST /api/businesses/second-hand/:id/orders`

请求参数：

| 参数 | 位置 | 类型 | 必传 | 说明 |
| --- | --- | --- | --- | --- |
| `id` | path | number | 是 | 二手商品 ID |
| `contactName` | body | string | 是 | 收货人姓名 |
| `contactPhone` | body | string | 是 | 联系电话 |
| `address` | body | string | 是 | 校内收货/见面地址 |
| `remark` | body | string | 否 | 购买备注 |

响应字段：

```json
{
  "orderId": 1,
  "orderNo": "SH202604260001",
  "businessType": "second",
  "businessId": 1,
  "businessTitle": "string",
  "sellerUserId": 10,
  "buyerUserId": 20,
  "amount": 3500,
  "status": 0,
  "payStatus": 0,
  "contactName": "string",
  "contactPhone": "string",
  "address": "string",
  "createTime": "2026-04-26T00:00:00.000Z"
}
```

前端对齐：

- `apis/business.js` 新增 `createSecondHandOrder(id, data)`。
- `store/business.js` 新增 `createSecondOrder(id, data)`，成功后跳转或刷新 `pages/user/orders.vue`。

### 2.4 聊天消息历史

影响页面：

- `pages/chat/index.vue`
- 私信入口：二手详情、跑腿详情、失物详情、他人主页

当前缺陷：

- 现有接口支持创建会话、发送消息、会话列表，但没有消息历史接口。
- 私信页只能展示本次会话中新发送的消息，刷新后无法还原历史。

建议接口：

`GET /api/chats/sessions/:sessionId/messages`

请求参数：

| 参数 | 位置 | 类型 | 必传 | 说明 |
| --- | --- | --- | --- | --- |
| `sessionId` | path | number | 是 | 会话 ID |
| `page` | query | number | 否 | 页码 |
| `pageSize` | query | number | 否 | 每页数量 |
| `beforeId` | query | number | 否 | 向上翻历史时的游标 |

响应字段：

```json
{
  "session": {
    "sessionId": 1,
    "otherUserId": 2,
    "otherUserName": "string",
    "otherUserAvatar": "string",
    "lastMessage": "string",
    "lastMessageTime": "2026-04-26T00:00:00.000Z"
  },
  "list": [
    {
      "id": 1,
      "sessionId": 1,
      "senderId": 1,
      "receiverId": 2,
      "msgType": 1,
      "content": "string",
      "fileUrl": "string",
      "voiceDuration": null,
      "status": 1,
      "isMine": true,
      "createTime": "2026-04-26T00:00:00.000Z"
    }
  ],
  "total": 1,
  "page": 1,
  "pageSize": 20
}
```

建议补充接口：

`PUT /api/chats/sessions/:sessionId/read`

响应字段：

```json
{
  "sessionId": 1,
  "updatedCount": 3,
  "success": true
}
```

前端对齐：

- `apis/chat.js` 新增 `getChatMessages(sessionId, params)`、`readChatSession(sessionId)`。
- `store/chat.js` 新增 `messages`、`fetchMessages`、`markRead`。

### 2.5 他人主页详情

影响页面：

- `pages/user/other.vue`
- 二手、跑腿、失物详情里的发布者入口

当前缺陷：

- 他人主页目前只能使用业务详情缓存里的发布者字段。
- 刷新、分享进入时无法根据 `userId` 获取完整主页。

建议接口：

`GET /api/users/:userId/public-profile`

请求参数：

| 参数 | 位置 | 类型 | 必传 | 说明 |
| --- | --- | --- | --- | --- |
| `userId` | path | number | 是 | 目标用户 ID |

响应字段：

```json
{
  "user": {
    "id": 1,
    "name": "string",
    "avatar": "string",
    "college": "string",
    "major": "string",
    "className": "string",
    "authStatus": 2,
    "bio": "string",
    "isFollowed": false,
    "publishCount": 0,
    "likeCount": 0
  },
  "posts": [
    {
      "id": 1,
      "moduleType": "second",
      "title": "string",
      "description": "string",
      "image": "string",
      "likeCount": 0,
      "createTime": "2026-04-26T00:00:00.000Z"
    }
  ]
}
```

建议补充关注接口：

`POST /api/users/:userId/follow`

响应字段：

```json
{
  "userId": 1,
  "isFollowed": true,
  "message": "操作成功"
}
```

前端对齐：

- `apis/user.js` 新增 `getPublicProfile(userId)`、`toggleFollow(userId)`。
- 新建或扩展 `store/user.js`：`publicProfile`、`fetchPublicProfile(userId)`。

## 3. 建议补齐的详情接口

这些页面现在能通过列表缓存工作，但刷新或直接打开时不稳定。建议补齐详情接口，前端可无重构接入。

### 3.1 反馈详情

影响页面：`pages/feedback/detail.vue`

建议接口：

`GET /api/feedbacks/:id`

响应字段：

```json
{
  "id": 1,
  "userId": 1,
  "userName": "string",
  "userAvatar": "string",
  "title": "string",
  "content": "string",
  "imageList": ["string"],
  "status": 1,
  "handleDepartment": "string",
  "handleContent": "string",
  "handleTime": "2026-04-26T00:00:00.000Z",
  "satisfaction": null,
  "createTime": "2026-04-26T00:00:00.000Z"
}
```

### 3.2 消息详情与单条已读

影响页面：`pages/message/detail.vue`

建议接口：

`GET /api/messages/:id`

响应字段：

```json
{
  "id": 1,
  "type": 1,
  "title": "string",
  "content": "string",
  "relatedId": 1,
  "relatedType": "announcement|order|comment|feedback|business",
  "cover": "string",
  "isRead": 1,
  "createTime": "2026-04-26T00:00:00.000Z"
}
```

建议补充接口：

`PUT /api/messages/:id/read`

响应字段：

```json
{
  "id": 1,
  "isRead": 1,
  "success": true
}
```

### 3.3 成绩详情

影响页面：`pages/score/detail.vue`

建议接口：

`GET /api/scores/:id`

响应字段：

```json
{
  "id": 1,
  "courseId": 1,
  "courseName": "string",
  "teacherName": "string",
  "semester": "2025-2026-1",
  "score": 92,
  "gpa": 4,
  "credit": 4,
  "usualScore": 90,
  "midScore": 88,
  "finalScore": 95,
  "usualWeight": 20,
  "midWeight": 30,
  "finalWeight": 50,
  "classRank": 2,
  "rankingPercent": 5,
  "teacherComment": "string",
  "createTime": "2026-04-26T00:00:00.000Z"
}
```

### 3.4 课程详情与确认选课

影响页面：

- `pages/course/detail.vue`
- `pages/course/assistant.vue`

建议接口：

`GET /api/courses/:courseId`

响应字段：

```json
{
  "courseId": 1,
  "name": "string",
  "courseName": "string",
  "teacherId": 1,
  "teacherUserId": 10,
  "teacherName": "string",
  "teacherAvatar": "string",
  "credit": 4,
  "type": 2,
  "college": "string",
  "maxStudent": 40,
  "currentCount": 24,
  "description": "string",
  "tags": "社会学,城市设计",
  "semester": "2025-2026-1",
  "location": "string",
  "timeText": "string",
  "isSelected": false
}
```

建议补充接口：

`POST /api/courses/:courseId/select`

请求参数：

| 参数 | 位置 | 类型 | 必传 | 说明 |
| --- | --- | --- | --- | --- |
| `courseId` | path | number | 是 | 课程 ID |

响应字段：

```json
{
  "courseId": 1,
  "studentId": 1,
  "selected": true,
  "currentCount": 25,
  "message": "选课成功"
}
```

### 3.5 提交课程评教

影响页面：`pages/evaluation/detail.vue`

当前缺陷：

- 评教详情页已有评分和文本区域结构，但提交按钮处于禁用状态，缺少提交接口。

建议接口：

`POST /api/courses/:courseId/evaluation`

请求参数：

| 参数 | 位置 | 类型 | 必传 | 说明 |
| --- | --- | --- | --- | --- |
| `courseId` | path | number | 是 | 课程 ID |
| `score` | body | number | 是 | 评分，建议 1-5 |
| `content` | body | string | 否 | 文字评价 |

响应字段：

```json
{
  "evaluationId": 1,
  "courseId": 1,
  "evaluationStatus": 1,
  "evaluationScore": 5,
  "evaluationContent": "string",
  "evaluationTime": "2026-04-26T00:00:00.000Z"
}
```

### 3.6 考试详情

影响页面：`pages/exam/detail.vue`

建议接口：

`GET /api/exams/:id`

响应字段：

```json
{
  "id": 1,
  "courseId": 1,
  "courseName": "string",
  "examDate": "2026-04-26",
  "examTime": "09:00-11:00",
  "location": "string",
  "seat": "A-24",
  "status": "upcoming",
  "attendStatus": 1,
  "rules": ["string"],
  "mapImage": "string",
  "createTime": "2026-04-26T00:00:00.000Z"
}
```

### 3.7 班级通知详情

影响页面：

- `pages/class/index.vue`
- `pages/notice/detail.vue`

建议接口：

`GET /api/classes/notices/:noticeId`

响应字段：

```json
{
  "id": 1,
  "classId": 1,
  "title": "string",
  "content": "string",
  "type": "班级通知",
  "location": "string",
  "publisherName": "string",
  "publisherAvatar": "string",
  "createTime": "2026-04-26T00:00:00.000Z"
}
```

## 4. 校园卡建议增强接口

### 4.1 动态付款码

影响页面：`pages/card/paycode.vue`

当前缺陷：

- 页面现在只能显示校园卡号和余额。
- 若要实现真实付款码，需要后端返回一次性支付码、二维码内容、过期时间。

建议接口：

`GET /api/cards/pay-code`

响应字段：

```json
{
  "cardId": 1,
  "cardNo": "CARD202604240001",
  "balance": 128.5,
  "barcode": "20248829103391",
  "qrCodeContent": "campus-pay://pay?token=string",
  "expiresAt": "2026-04-26T10:30:00.000Z",
  "refreshInterval": 60
}
```

### 4.2 校园卡解除挂失

影响页面：后续可接入 `pages/card/loss.vue`

建议接口：

`POST /api/cards/loss-cancel`

请求参数：

| 参数 | 位置 | 类型 | 必传 | 说明 |
| --- | --- | --- | --- | --- |
| `phone` | body | string | 是 | 绑定手机号 |
| `password` | body | string | 是 | 登录或支付密码 |

响应字段：

```json
{
  "success": true,
  "status": 1,
  "message": "校园卡已恢复正常"
}
```

## 5. 个人中心建议增强接口

### 5.1 我的发布聚合列表

影响页面：

- `pages/mine/index.vue`
- 后续可新增“我的发布”页面

当前已有接口：

- `GET /api/businesses/my-publish?tabType=publish|accept`

建议响应字段补齐：

```json
{
  "list": [
    {
      "id": 1,
      "moduleType": "lost|run|second",
      "title": "string",
      "description": "string",
      "image": "string",
      "price": 15,
      "status": 0,
      "statusText": "string",
      "viewCount": 0,
      "commentCount": 0,
      "orderId": 1,
      "createTime": "2026-04-26T00:00:00.000Z"
    }
  ],
  "total": 1,
  "page": 1,
  "pageSize": 20
}
```

### 5.2 我的订单详情

影响页面：`pages/user/orders.vue`

建议接口：

`GET /api/businesses/orders/:orderId`

响应字段：

```json
{
  "id": 1,
  "orderNo": "ER202604260001",
  "businessType": "run",
  "businessId": 1,
  "businessTitle": "string",
  "amount": 15,
  "status": 1,
  "payStatus": 0,
  "buyerUserId": 1,
  "sellerUserId": 2,
  "publisherUserId": 2,
  "acceptUserId": 1,
  "contactName": "string",
  "contactPhone": "string",
  "address": "string",
  "businessSnapshot": {
    "title": "string",
    "description": "string",
    "image": "string",
    "location": "string"
  },
  "createTime": "2026-04-26T00:00:00.000Z"
}
```

## 6. 建议前端接入顺序

1. 先补 `GET /api/businesses/:moduleType/:id`，它能解决二手、跑腿、失物、收藏、确认购买多个页面的直达问题。
2. 再补跑腿接单和二手下单，完成生活服务交易闭环。
3. 再补聊天消息历史和他人主页，让私信与发布者主页可独立打开。
4. 最后补反馈、消息、成绩、课程、考试、班级通知等详情接口，消除所有“依赖列表缓存”的详情页隐患。
