<template>
  <view
    class="bg-white rounded-lg m-20 shadow-sm transition hover-shadow"
    @click="handleClick"
    :data-id="item.data.id"
  >
    <view class="flex-start p-20 pt-30">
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
        }}</view
      >
      <view class="text-secondary text-sm">{{
        item.data.time || item.data.create_time || "刚刚"
      }}</view>
    </view>
    <view class="flex p-20">
      <view class="flex-1 mr-20">
        <view class="text-base text-primary">{{
          item.data.title || item.data.name
        }}</view>
        <view
          class="text-secondary text-sm mt-20"
          v-if="item.data.desc_content || item.data.content"
          >{{ item.data.desc_content || item.data.content }}</view
        >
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
    <view class="flex items-center p-20 pt-0 border-top">
      <view class="flex-center mr-30">
        <image
          class="w-28 h-28 mr-10"
          src="/static/icons/eye.png"
          mode="aspectFit"
        />
        <text class="text-secondary text-sm">{{
          item.data.view_count || 0
        }}</text>
      </view>
      <!-- 只有失物招领和二手交易显示点赞和评论 -->
      <template v-if="item.source_type !== 'errand'">
        <view class="flex-center mr-30">
          <image
            class="w-28 h-28 mr-10"
            src="/static/icons/comment.png"
            mode="aspectFit"
          />
          <text class="text-secondary text-sm">{{
            item.data.comment_count || 0
          }}</text>
        </view>
        <view class="flex-center">
          <image
            class="w-28 h-28 mr-10"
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
        <text class="text-primary font-bold text-lg"
          >¥{{ item.data.price || 0 }}</text
        >
      </view>
    </view>
  </view>
</template>

<script setup>
const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["click"]);

const handleClick = (e) => {
  emit("click", e);
};
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

/* 页面个性化样式 */
.m-20 {
  margin: $spacing-20;
}

.pt-30 {
  padding-top: 30rpx;
}

.px-12 {
  padding-left: $spacing-12;
  padding-right: $spacing-12;
}

.py-4 {
  padding-top: 4rpx;
  padding-bottom: 4rpx;
}

.w-160 {
  width: $spacing-160;
}

.h-160 {
  height: $spacing-160;
}

.mr-30 {
  margin-right: 30rpx;
}

.ml-auto {
  margin-left: auto;
}

.mr-10 {
  margin-right: 10rpx;
}
</style>
