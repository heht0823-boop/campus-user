<template>
  <view
    class="bg-white rounded-lg m-20 shadow-sm transition"
    :class="{ active: isPressed }"
    @click="handleClick"
    @touchstart="isPressed = true"
    @touchend="isPressed = false"
    :data-id="item.data.id"
  >
    <view class="p-20 pt-32">
      <view class="flex items-center">
        <view
          class="rounded-sm mr-20 px-12 py-4 text-xs font-medium"
          :class="{
            'bg-info text-info': item.source_type === 'lost_found',
            'bg-success text-success': item.source_type === 'errand',
            'bg-warning text-warning': item.source_type === 'secondhand',
            'bg-error text-error':
              item.source_type !== 'lost_found' &&
              item.source_type !== 'errand' &&
              item.source_type !== 'secondhand',
          }"
        >{{
          item.source_type === "lost_found"
            ? "失物招领"
            : item.source_type === "errand"
              ? "跑腿代办"
              : item.source_type === "secondhand"
                ? "二手交易"
                : "其他"
        }}</view>
        <view class="text-secondary text-sm">{{
          item.data.time || item.data.create_time || "刚刚"
        }}</view>
      </view>
    </view>
    <view class="flex p-20">
      <view class="flex-1 mr-20">
        <view class="text-base text-primary">{{
          item.data.title || item.data.name
        }}</view>
        <view
          class="text-secondary text-sm"
          v-if="item.data.desc_content || item.data.content"
        >{{ item.data.desc_content || item.data.content }}</view>
      </view>
      <view
        class="w-160 h-160 rounded-md overflow-hidden"
        v-if="item.data.images && item.data.images.length > 0"
      >
        <image
          :src="item.data.images[0]"
          class="w-160 h-160"
          mode="aspectFill"
        />
      </view>
      <view
        class="w-160 h-160 rounded-md overflow-hidden"
        v-else-if="item.data.cover"
      >
        <image :src="item.data.cover" class="w-160 h-160" mode="aspectFill" />
      </view>
    </view>
    <!-- 统计信息在卡片底部 -->
    <view class="flex p-20 pt-0 border-top">
      <view class="flex items-center mr-32">
        <image
          class="mr-12 icon-card"
          src="/static/icons/eye.png"
          mode="aspectFit"
        />
        <text class="text-secondary text-sm">{{
          item.data.view_count || 0
        }}</text>
      </view>
      <!-- 只有失物招领和二手交易显示点赞和评论 -->
      <template v-if="item.source_type !== 'errand'">
        <view class="flex items-center mr-32">
          <image
            class="mr-12 icon-card"
            src="/static/icons/comment.png"
            mode="aspectFit"
          />
          <text class="text-secondary text-sm">{{
            item.data.comment_count || 0
          }}</text>
        </view>
        <view class="flex items-center">
          <image
            class="mr-12 icon-card"
            src="/static/icons/like.png"
            mode="aspectFit"
          />
          <text class="text-secondary text-sm">{{
            item.data.like_count || 0
          }}</text>
        </view>
      </template>
      <!-- 跑腿订单显示价格 -->
      <view v-else class="ml-auto">
        <text class="text-primary font-bold text-lg">¥{{ item.data.price || 0 }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["click"]);
const isPressed = ref(false);

const handleClick = (e) => {
  emit("click", e);
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.w-160 {
  width: $spacing-160;
}

.h-160 {
  height: $spacing-160;
}

.active {
  box-shadow: $shadow-md;
  transform: scale(0.98);
  transition: all 0.2s ease;
}
</style>
