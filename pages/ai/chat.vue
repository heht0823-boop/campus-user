<template>
  <view class="page-container ai-chat">
    <view class="page-header">
      <AppHeader title="AI 助手" show-back>
        <template #right>
          <image
            class="ai-chat__head-icon"
            src="/static/icons/ai_assistant.png"
            mode="aspectFit"
          />
        </template>
      </AppHeader>
    </view>

    <scroll-view
      class="ai-chat__body"
      scroll-y
      :scroll-into-view="lastMessageId"
      :scroll-with-animation="true"
    >
      <view class="ai-chat__hero">
        <view class="ai-chat__hero-icon">
          <image
            class="ai-chat__hero-image"
            src="/static/icons/ai_assistant.png"
            mode="aspectFit"
          />
        </view>
        <view class="ai-chat__hero-copy">
          <text class="ai-chat__hero-title">校园服务 AI 助手</text>
          <text class="ai-chat__hero-desc"
            >已接入 DeepSeek 云端大模型，更精准理解你的需求</text
          >
        </view>
      </view>

      <view class="ai-chat__suggestions">
        <text
          v-for="item in quickPrompts"
          :key="item"
          class="ai-chat__suggestion"
          @tap="askWithText(item)"
          >{{ item }}</text
        >
      </view>

      <view class="ai-chat__messages">
        <template v-for="message in messages" :key="message.id">
          <view
            :id="message.id"
            class="ai-chat__message"
            :class="{
              'ai-chat__message--user': message.role === 'user',
              'ai-chat__message--error': message.status === 'error',
              'ai-chat__message--empty': message.status === 'empty',
            }"
          >
            <!-- 用户消息 -->
            <template v-if="message.role === 'user'">
              <view class="ai-chat__bubble ai-chat__bubble--user">
                <text class="ai-chat__text" user-select>{{
                  message.content
                }}</text>
              </view>
            </template>

            <!-- AI 加载占位 - 仅三点动画 -->
            <template
              v-else-if="message.status === 'pending' && !message.content"
            >
              <view class="ai-chat__bubble ai-chat__bubble--placeholder">
                <view class="ai-chat__dots ai-chat__dots--inline">
                  <view class="ai-chat__dot ai-chat__dot--sm"></view>
                  <view class="ai-chat__dot ai-chat__dot--sm"></view>
                  <view class="ai-chat__dot ai-chat__dot--sm"></view>
                </view>
              </view>
            </template>

            <!-- AI 打字中 -->
            <template v-else-if="message.status === 'streaming'">
              <view class="ai-chat__bubble ai-chat__bubble--streaming">
                <text class="ai-chat__text" user-select>{{
                  message.content
                }}</text>
                <text class="ai-chat__cursor">|</text>
              </view>
            </template>

            <!-- AI 正常回复 -->
            <template v-else-if="message.status === 'done'">
              <view class="ai-chat__bubble">
                <text class="ai-chat__text" user-select>{{
                  message.content
                }}</text>
              </view>

              <!-- 操作步骤 -->
              <view v-if="messageSteps(message).length" class="ai-chat__steps">
                <text class="ai-chat__steps-title">📋 推荐步骤</text>
                <text
                  v-for="(step, si) in messageSteps(message)"
                  :key="si"
                  class="ai-chat__step"
                  >{{ si + 1 }}. {{ step }}</text
                >
              </view>

              <!-- 路由跳转卡片 -->
              <view
                v-if="hasMessageRoute(message)"
                class="ai-chat__route-card"
                @tap="runRoute(message.ai)"
              >
                <view class="ai-chat__route-icon">
                  <image
                    class="ai-chat__route-image"
                    :src="routeIcon(message.ai)"
                    mode="aspectFit"
                  />
                </view>
                <view class="ai-chat__route-copy">
                  <text class="ai-chat__route-title">{{
                    messagePrimaryText(message)
                  }}</text>
                  <text class="ai-chat__route-desc">{{
                    messageRouteDesc(message)
                  }}</text>
                </view>
                <image
                  class="ai-chat__route-arrow"
                  src="/static/icons/arrow_right.png"
                  mode="aspectFit"
                />
              </view>

              <!-- 推荐功能 -->
              <view
                v-if="messageResources(message).length"
                class="ai-chat__resources"
              >
                <text class="ai-chat__resources-title">🔗 推荐功能</text>
                <view class="ai-chat__resources-grid">
                  <view
                    v-for="(res, ri) in messageResources(message)"
                    :key="ri"
                    class="ai-chat__resource-chip flex-col-center"
                    @tap="goResource(res)"
                  >
                    <image
                      class="ai-chat__resource-icon"
                      :src="validateIcon(res.url)"
                      mode="aspectFit"
                    />
                    <text class="ai-chat__resource-text">{{
                      res.name || "功能"
                    }}</text>
                  </view>
                </view>
              </view>

              <!-- 追问建议 -->
              <view
                v-if="messageSuggestions(message).length"
                class="ai-chat__hints"
              >
                <text
                  v-for="(hint, hi) in messageSuggestions(message)"
                  :key="hi"
                  class="ai-chat__hint"
                  @tap="askWithText(hint)"
                  >{{ hint }}</text
                >
              </view>
            </template>

            <!-- AI 出错/断流 - 带重试 -->
            <template v-else-if="message.status === 'error'">
              <view class="ai-chat__bubble ai-chat__bubble--error">
                <text class="ai-chat__error-text">{{
                  message.errorText || "AI 回复中断"
                }}</text>
                <view class="ai-chat__retry" @tap="retryMessage(message)">
                  <image
                    class="ai-chat__retry-icon"
                    src="/static/icons/refresh_code.png"
                    mode="aspectFit"
                  />
                  <text class="ai-chat__retry-text">点击重试</text>
                </view>
              </view>
            </template>

            <!-- AI 空回复 -->
            <template v-else>
              <view class="ai-chat__bubble ai-chat__bubble--empty">
                <text class="ai-chat__empty-emoji">🤔</text>
                <text class="ai-chat__empty-text"
                  >暂无回复，换个问题试试？</text
                >
              </view>
            </template>
          </view>
        </template>

        <view id="last-message"></view>
      </view>
    </scroll-view>

    <view class="ai-chat__composer">
      <view class="ai-chat__input-wrap">
        <input
          class="ai-chat__input"
          v-model="draft"
          confirm-type="send"
          placeholder="问我校园卡、跑腿、课表、成绩..."
          :disabled="isLoading"
          @confirm="ask"
        />
      </view>
      <button class="ai-chat__send" :disabled="isLoading" @tap="ask">
        <image
          class="ai-chat__send-icon"
          src="/static/icons/ai_send.png"
          mode="aspectFit"
        />
      </button>
    </view>
  </view>
</template>

<script setup>
import { computed, ref, nextTick } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import { chatWithAi, streamChatWithAi } from "@/apis/ai";
import { ROUTE_ICON_MAP } from "@/data/knowledge/campusKnowledge";
import {
  getAiUserContext,
  getCurrentPagePath,
  runAiRoute,
  validateIcon,
  validateRoute,
} from "@/utils/aiRoute";

const quickPrompts = [
  "帮我拿快递怎么发布",
  "校园卡怎么充值",
  "怎么看我的课表",
  "失物招领在哪里",
];
const draft = ref("");
const isLoading = ref(false);
const lastQuery = ref("");
const messages = ref([
  {
    id: "ai-welcome",
    role: "assistant",
    status: "done",
    content:
      "你好，我是校园 AI 助手。你可以直接说想做什么，我会给你推荐入口和操作步骤。",
  },
]);

const lastMessageId = computed(() => "last-message");

function makeId(role) {
  return `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function findMsgIndex(id) {
  return messages.value.findIndex((m) => m.id === id);
}

function setMessage(id, patch) {
  const idx = findMsgIndex(id);
  if (idx >= 0) {
    messages.value[idx] = { ...messages.value[idx], ...patch };
  }
}

function askWithText(text) {
  draft.value = text;
  ask();
}

function routeIcon(ai) {
  const resources = ai?.resources || [];
  const icon = resources.find((r) => r.type === "icon");
  return icon?.url || "/static/icons/ai_route.png";
}

function messageSteps(message) {
  const steps = message?.ai?.ui?.steps;
  return Array.isArray(steps) ? steps : [];
}

function hasMessageRoute(message) {
  return Boolean(message?.ai?.route?.path);
}

function messagePrimaryText(message) {
  return message?.ai?.ui?.primaryActionText || "前往推荐入口";
}

function messageRouteDesc(message) {
  return message?.ai?.route?.reason || message?.ai?.ui?.entryLocation || "";
}

function messageResources(message) {
  const resources = message?.ai?.resources;
  const routableIcons = new Set(Object.values(ROUTE_ICON_MAP));
  return Array.isArray(resources) ? resources.filter((item) => routableIcons.has(item?.url)) : [];
}

function messageSuggestions(message) {
  const suggestions = message?.ai?.suggestions;
  return Array.isArray(suggestions) ? suggestions : [];
}

function goResource(res) {
  const matched = Object.entries(ROUTE_ICON_MAP).find(([, v]) => v === res.url);
  if (matched) {
    const validated = validateRoute({ path: matched[0], action: "navigateTo" });
    if (validated.action !== "none") {
      runAiRoute({ route: validated });
      return;
    }
  }
  uni.showToast({ title: "未找到对应服务", icon: "none" });
}

function retryMessage(message) {
  if (isLoading.value) return;
  const idx = findMsgIndex(message.id);
  if (idx >= 0) {
    messages.value.splice(idx, 1);
  }
  doStreamAsk(lastQuery.value || draft.value);
}

async function ask() {
  const query = draft.value.trim();
  if (!query || isLoading.value) return;
  draft.value = "";
  lastQuery.value = query;
  doStreamAsk(query);
}

async function doStreamAsk(query) {
  if (!query) return;
  isLoading.value = true;

  const userMsgId = makeId("user");
  const aiMsgId = makeId("ai");

  messages.value.push({
    id: userMsgId,
    role: "user",
    status: "done",
    content: query,
  });
  messages.value.push({
    id: aiMsgId,
    role: "assistant",
    status: "pending",
    content: "",
  });

  await nextTick();

  try {
    const result = await streamChatWithAi(
      {
        query,
        currentPath: "/pages/ai/chat",
        userContext: getAiUserContext(),
      },
      {
        hideLoading: true,
        onMessage: (chunk, fullText) => {
          setMessage(aiMsgId, { status: "streaming", content: fullText });
        },
      },
    );

    const reply = result?.reply || "";
    if (!reply) {
      setMessage(aiMsgId, { status: "empty", content: "" });
    } else {
      setMessage(aiMsgId, { status: "done", content: reply, ai: result });
    }
  } catch (error) {
    try {
      const fallback = await chatWithAi(
        {
          query,
          currentPath: "/pages/ai/chat",
          userContext: getAiUserContext(),
        },
        { hideLoading: true },
      );
      const reply = fallback?.reply || "";
      setMessage(aiMsgId, {
        status: reply ? "done" : "empty",
        content: reply,
        ai: fallback,
      });
    } catch (fallbackError) {
      const errMsg =
        fallbackError?.errMsg ||
        fallbackError?.message ||
        error?.errMsg ||
        error?.message ||
        "";
      const isTimeout = /timeout|超时/i.test(errMsg);
      const is500 = /500|empty content|返回空内容/i.test(errMsg);
      let errorText = "回复中断，点击重试";
      if (isTimeout) errorText = "AI 响应超时，点击重试";
      else if (is500) errorText = "AI 服务暂时不可用，点击重试";

      setMessage(aiMsgId, {
        status: "error",
        content: "",
        errorText,
      });
    }
  } finally {
    isLoading.value = false;
  }
}

function runRoute(ai) {
  runAiRoute(ai);
}

onLoad((options = {}) => {
  const query = decodeURIComponent(options.query || "");
  if (query) {
    draft.value = query;
    ask();
  } else {
    getCurrentPagePath();
  }
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.ai-chat {
  min-height: 100vh;
  background: $surface;

  &__head-icon {
    width: 42rpx;
    height: 42rpx;
  }

  &__body {
    height: calc(100vh - 220rpx);
    padding: $spacing-16 $spacing-32 180rpx;
    box-sizing: border-box;
  }

  &__hero {
    display: flex;
    align-items: center;
    padding: $spacing-32;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: $shadow-ambient;
  }

  &__hero-icon,
  &__route-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    border-radius: $radius-xl;
    background: $surface_container_high;
  }

  &__hero-icon {
    width: 92rpx;
    height: 92rpx;
    margin-right: $spacing-24;
  }

  &__hero-image {
    width: 56rpx;
    height: 56rpx;
  }

  &__hero-copy,
  &__route-copy {
    flex: 1;
    min-width: 0;
  }

  &__hero-title,
  &__hero-desc,
  &__text,
  &__steps-title,
  &__step,
  &__route-title,
  &__route-desc,
  &__resources-title,
  &__resource-text,
  &__hint {
    display: block;
  }

  &__hero-title {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__hero-desc {
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 1.55;
  }

  &__suggestions {
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-16;
    margin-top: $spacing-28;
  }

  &__suggestion {
    padding: $spacing-12 $spacing-20;
    border-radius: 32rpx;
    background: $surface_container_lowest;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__messages {
    margin-top: $spacing-32;
  }

  &__message {
    margin-bottom: $spacing-28;
  }

  &__message--user {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
  }

  /* ===== 气泡基础 ===== */
  &__bubble {
    display: inline-block;
    max-width: 88%;
    padding: $spacing-24 $spacing-28;
    border-radius: $radius-2xl $radius-2xl $radius-2xl $radius-sm;
    background: $surface_container_lowest;
    box-shadow: $shadow-sm;
    box-sizing: border-box;
    overflow-wrap: break-word;
    word-break: break-word;
  }

  &__bubble--user {
    border-radius: $radius-2xl $radius-2xl $radius-sm $radius-2xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
  }

  &__text {
    display: inline;
    color: inherit;
    font-size: $font-size-sm-rpx;
    line-height: 1.75;
    white-space: pre-wrap;
    word-break: break-all;
    overflow-wrap: anywhere;
  }

  /* ===== 占位骨架 (三点跳动在气泡左侧) ===== */
  &__bubble--placeholder {
    min-height: 64rpx;
    display: flex;
    align-items: center;
  }

  &__dots--inline {
    display: flex;
    align-items: center;
  }

  &__dot--sm {
    width: 14rpx;
    height: 14rpx;
    margin-right: 8rpx;
    border-radius: $radius-full;
    background: $primary;
    animation: dot-fade 1.4s ease-in-out infinite;

    &:nth-child(2) {
      animation-delay: 0.2s;
    }
    &:nth-child(3) {
      animation-delay: 0.4s;
      margin-right: 0;
    }
  }

  @keyframes dot-fade {
    0%,
    80%,
    100% {
      opacity: 0.2;
      transform: scale(0.8);
    }
    40% {
      opacity: 1;
      transform: scale(1);
    }
  }

  /* ===== 打字中状态 ===== */
  &__bubble--streaming {
    min-height: 44rpx;
    word-break: break-all;
  }

  &__cursor {
    display: inline;
    color: $primary;
    font-size: $font-size-sm-rpx;
    font-weight: $font-weight-medium;
    margin-left: 2rpx;
    animation: cursor-blink 2s step-end infinite;
  }

  @keyframes cursor-blink {
    0%,
    49%,
    100% {
      opacity: 1;
    }
    50%,
    99% {
      opacity: 0;
    }
  }

  /* ===== 错误/断流状态 ===== */
  &__bubble--error {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    min-height: 64rpx;
    background: rgba(255, 59, 48, 0.04);
    border: 2rpx solid rgba(255, 59, 48, 0.12);
  }

  &__error-text {
    color: $text-placeholder;
    font-size: $font-size-xs-rpx;
    line-height: 1.6;
  }

  &__retry {
    display: flex;
    align-items: center;
    margin-top: $spacing-16;
    padding: $spacing-10 $spacing-20;
    border-radius: $radius-lg;
    background: rgba(47, 107, 255, 0.08);
  }

  &__retry-icon {
    width: 28rpx;
    height: 28rpx;
    margin-right: $spacing-8;
  }

  &__retry-text {
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  /* ===== 空内容状态 ===== */
  &__bubble--empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: $spacing-40 $spacing-28;
    background: rgba(238, 242, 255, 0.5);
  }

  &__empty-emoji {
    font-size: 48rpx;
    margin-bottom: $spacing-16;
  }

  &__empty-text {
    color: $text-placeholder;
    font-size: $font-size-xs-rpx;
    text-align: center;
  }

  /* ===== 结构化推荐卡片 ===== */
  &__steps,
  &__route-card,
  &__resources,
  &__hints {
    max-width: 88%;
    margin-top: $spacing-16;
    padding: $spacing-24;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
  }

  &__steps-title {
    margin-bottom: $spacing-12;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__step {
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 1.6;
  }

  &__route-card {
    display: flex;
    align-items: center;
    box-shadow: inset 0 0 0 2rpx rgba(47, 107, 255, 0.12);
  }

  &__route-icon {
    width: 72rpx;
    height: 72rpx;
    margin-right: $spacing-20;
  }

  &__route-image {
    width: 40rpx;
    height: 40rpx;
  }

  &__route-title {
    color: $primary;
    font-size: $font-size-sm-rpx;
    font-weight: $font-weight-medium;
  }

  &__route-desc {
    margin-top: $spacing-6;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 1.45;
  }

  &__route-arrow {
    width: 28rpx;
    height: 28rpx;
    margin-left: $spacing-16;
  }

  &__resources-title {
    margin-bottom: $spacing-16;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__resources-grid {
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-16;
  }

  &__resource-chip {
    padding: $spacing-16 $spacing-20;
    border-radius: $radius-lg;
    background: $surface_container_low;
    min-width: 148rpx;
  }

  &__resource-icon {
    width: 44rpx;
    height: 44rpx;
    margin-bottom: $spacing-8;
  }

  &__resource-text {
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    text-align: center;
  }

  &__hints {
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-12;
  }

  &__hint {
    padding: $spacing-10 $spacing-20;
    border-radius: 28rpx;
    background: rgba(47, 107, 255, 0.08);
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  /* ===== 底部输入区 ===== */
  &__composer {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    align-items: center;
    padding: $spacing-24 $spacing-32 calc(24rpx + env(safe-area-inset-bottom));
    background: rgba(255, 255, 255, 0.86);
    backdrop-filter: blur(20rpx);
    box-shadow: 0 -12rpx 40rpx rgba(29, 46, 81, 0.08);
  }

  &__input-wrap {
    flex: 1;
    min-width: 0;
    height: 88rpx;
    padding: 0 $spacing-28;
    border-radius: 44rpx;
    background: $surface_container_high;
    box-sizing: border-box;
  }

  &__input {
    width: 100%;
    height: 88rpx;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__send {
    width: 88rpx;
    height: 88rpx;
    margin-left: $spacing-16;
    border-radius: $radius-full;
    background: linear-gradient(135deg, $primary, $primary_container);
  }

  &__send-icon {
    width: 42rpx;
    height: 42rpx;
  }
}
</style>
