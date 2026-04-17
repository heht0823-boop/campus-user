<template>
  <view class="errand-publish-page">
    <!-- 加载状态 -->
    <view v-if="errandStore.isLoading" class="errand-publish-page__loading">
      <text class="errand-publish-page__loading-text">{{
        isEditMode ? "保存中..." : "发布中..."
      }}</text>
    </view>

    <view v-else class="errand-publish-page__content">
      <view class="errand-publish-page__card">
        <!-- 服务类型 -->
        <view class="errand-publish-page__form-item">
          <text class="errand-publish-page__label">服务类型</text>
          <view class="errand-publish-page__type-tabs">
            <view
              v-for="(item, index) in types"
              :key="index"
              class="errand-publish-page__type-tab"
              :class="{
                'errand-publish-page__type-tab--active': form.type === index,
              }"
              @click="form.type = index"
            >
              {{ item }}
            </view>
          </view>
        </view>

        <!-- 任务描述 -->
        <view class="errand-publish-page__form-item">
          <text class="errand-publish-page__label">任务描述</text>
          <textarea
            class="errand-publish-page__textarea"
            v-model="form.content"
            placeholder="请详细描述需求（物品/时间/要求）"
            auto-height
          ></textarea>
        </view>

        <!-- 服务地址 -->
        <view class="errand-publish-page__form-item">
          <text class="errand-publish-page__label">服务地址</text>
          <input
            class="errand-publish-page__input"
            v-model="form.address"
            placeholder="请输入详细地点"
          />
        </view>

        <!-- 酬金 -->
        <view class="errand-publish-page__form-item">
          <text class="errand-publish-page__label">酬金（元）</text>
          <input
            class="errand-publish-page__input"
            v-model="form.price"
            type="digit"
            placeholder="请输入合理酬金"
          />
        </view>
      </view>

      <!-- 提交 -->
      <view class="errand-publish-page__action">
        <view
          class="errand-publish-page__btn"
          @click="submit"
          :disabled="errandStore.isLoading"
        >
          {{
            errandStore.isLoading
              ? isEditMode
                ? "保存中..."
                : "发布中..."
              : isEditMode
                ? "保存修改"
                : "立即发布"
          }}
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useErrandStore } from "@/store/errand";

const types = ref(["代取", "代买", "代办", "其他"]);
const form = ref({
  type: 0,
  content: "",
  address: "",
  price: "",
});

// 跑腿 store
const errandStore = useErrandStore();

// 编辑模式相关
const isEditMode = ref(false);
const errandId = ref("");

// 页面加载
onMounted(() => {
  const pages = getCurrentPages();
  const currentPage = pages[pages.length - 1];
  const options = currentPage.options;

  if (options.id && options.mode === "edit") {
    isEditMode.value = true;
    errandId.value = options.id;
    loadErrandDetail();
  }
});

// 加载订单详情
const loadErrandDetail = async () => {
  if (!errandId.value) return;

  uni.showLoading({ title: "加载中..." });
  try {
    const detail = await errandStore.fetchErrandDetail(errandId.value);
    if (detail) {
      // 回显数据
      form.value.type =
        types.value.indexOf(detail.title) !== -1
          ? types.value.indexOf(detail.title)
          : 0;
      form.value.content = detail.content || "";
      form.value.address = detail.address || "";
      form.value.price = detail.price ? detail.price.toString() : "";
    }
  } catch (error) {
    console.error("加载订单详情失败:", error);
    uni.showToast({ title: "加载失败", icon: "none" });
  } finally {
    uni.hideLoading();
  }
};

const submit = async () => {
  if (!form.value.content || !form.value.address || !form.value.price) {
    uni.showToast({ title: "请完善信息", icon: "none" });
    return;
  }

  try {
    if (isEditMode.value) {
      // 编辑模式
      await errandStore.update({
        id: errandId.value,
        title: types.value[form.value.type],
        content: form.value.content,
        address: form.value.address,
        price: parseFloat(form.value.price),
      });
      uni.showToast({ title: "修改成功" });
    } else {
      // 发布模式
      await errandStore.publish({
        title: types.value[form.value.type],
        content: form.value.content,
        address: form.value.address,
        price: parseFloat(form.value.price),
      });
      uni.showToast({ title: "发布成功" });
    }
    setTimeout(() => uni.navigateBack(), 1500);
  } catch (error) {
    console.error("操作失败:", error);
    uni.showToast({ title: error.message || "操作失败", icon: "none" });
  }
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.errand-publish-page {
  min-height: 100vh;
  background-color: $bg-page;
  padding-bottom: 96rpx;

  &__loading {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 100rpx;

    &-text {
      color: $text-secondary;
      font-size: $font-size-base;
    }
  }

  &__content {
    padding: $spacing-24;
  }

  &__card {
    background-color: $bg-white;
    border-radius: $border-radius-lg;
    box-shadow: $shadow-sm;
    padding: $spacing-24;
  }

  &__form-item {
    margin-bottom: $spacing-24;

    &:last-child {
      margin-bottom: 0;
    }
  }

  &__label {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $text-primary;
    margin-bottom: $spacing-16;
    display: block;
  }

  &__type-tabs {
    display: flex;
    flex-wrap: wrap;
    margin: 0 -$spacing-8;
  }

  &__type-tab {
    flex: 1 1 calc(25% - #{$spacing-16});
    margin: $spacing-8;
    padding: $spacing-12;
    border-radius: $border-radius-md;
    background-color: $bg-gray;
    color: $text-secondary;
    text-align: center;
    font-size: $font-size-sm;
    transition: $transition-base;

    &:active {
      opacity: 0.8;
    }

    &--active {
      background-color: $primary;
      color: $text-white;
    }
  }

  &__textarea {
    width: 100%;
    min-height: 120rpx;
    padding: $spacing-16;
    border: $border-width solid $border-light;
    border-radius: $border-radius-md;
    font-size: $font-size-base;
    color: $text-primary;
    background-color: $bg-white;
    resize: none;

    &::placeholder {
      color: $text-placeholder;
    }
  }

  &__input {
    width: 100%;
    padding: $spacing-16;
    border: $border-width solid $border-light;
    border-radius: $border-radius-md;
    font-size: $font-size-base;
    color: $text-primary;
    background-color: $bg-white;

    &::placeholder {
      color: $text-placeholder;
    }
  }

  &__action {
    padding: $spacing-32;
  }

  &__btn {
    background-color: $primary;
    color: $text-white;
    border-radius: $border-radius-lg;
    padding: $spacing-20;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    text-align: center;
    transition: $transition-base;

    &:active {
      opacity: 0.9;
    }

    &:disabled {
      opacity: 0.6;
    }
  }
}
</style>
