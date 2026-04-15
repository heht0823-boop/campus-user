<template>
  <view
    class="bg-white rounded-lg m-20 shadow-sm transition hover-shadow"
    :data-id="item.data.id"
      <view
        class="rounded-sm mr-20 px-12 py-4 text-xs font-medium"
    <view class="flex-start p-20 pt-32">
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
              ? "跑腿代办"
              : item.source_type === "secondhand"
                ? "二手交易"
                : "其他"
        }}</view
      >
      <view class="text-secondary text-sm">{{
        item.data.time || item.data.create_time || "刚刚"
        }}</view
      >
      <view class="text-secondary text-sm">{{
        item.data.time || item.data.create_time || "刚刚"
      }}</view>
          item.data.title || item.data.name
        }}</view>
        <view
          class="text-secondary text-sm mt-20"
          v-if="item.data.desc_content || item.data.content"
          >{{ item.data.desc_content || item.data.content }}</view
        >
          class="text-secondary text-sm mt-20"
      <view
          >{{ item.data.desc_content || item.data.content }}</view
        >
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
      <view class="flex-center mr-32">
        <image
          class="mr-12 icon-card"
      <view class="flex-center mr-32">
          mode="aspectFit"
        />
        <text class="text-secondary text-sm">{{
          item.data.view_count || 0
        }}</text>
      </view>
      <!-- 只有失物招领和二手交易显示点赞和评论 -->
      <template v-if="item.source_type !== 'errand'">
        <view class="flex-center mr-32">
          <image
            class="mr-12 icon-card"
        <view class="flex-center mr-32">
            mode="aspectFit"
          />
          <text class="text-secondary text-sm">{{
            item.data.comment_count || 0
          }}</text>
        </view>
        <view class="flex-center">
          <image
            class="mr-12 icon-card"
        <view class="flex-center">
            mode="aspectFit"
          />
          <text class="text-secondary text-sm">{{
            item.data.like_count || 0
          }}</text>
        </view>
      </template>
      <!-- 跑腿订单显示价格 -->
      <view v-else class="ml-auto">
        <text class="text-primary font-bold text-lg"
          >¥{{ item.data.price || 0 }}</text
        >
        <text class="text-primary font-bold text-lg"
          >¥{{ item.data.price || 0 }}</text
        >
    </view>
  </view>
</template>

<script setup>
const props = defineProps({
    required: true,
  },
});

const emit = defineEmits(["click"]);

const handleClick = (e) => {
  emit("click", e);
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.w-160 {
  width: $spacing-160;
}
/* 页面个性化样式 */

.h-160 {
  height: $spacing-160;
}
</style>
