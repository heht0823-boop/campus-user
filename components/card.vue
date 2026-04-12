<template>
  <view class="card" @click="handleClick" :data-id="item.data.id">
    <view class="news-header flex-start p-20 pt-30">
      <view
        class="news-tag rounded-sm mr-20"
        :class="{
          tag: true,
          'tag-info': item.source_type === 'lost_found',
          'tag-success': item.source_type === 'errand',
          'tag-warning': item.source_type === 'secondhand',
          'tag-error':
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
      <view class="news-time text-tip">{{
        item.data.time || item.data.create_time || "刚刚"
      }}</view>
    </view>
    <view class="news-content flex p-20">
      <view class="news-left flex-1 mr-20">
        <view class="news-title text-content">{{
          item.data.title || item.data.name
        }}</view>
        <view
          class="news-info text-tip mt-20"
          v-if="item.data.desc_content || item.data.content"
          >{{ item.data.desc_content || item.data.content }}</view
        >
      </view>
      <view
        class="news-right rounded-md overflow-hidden"
        v-if="item.data.images && item.data.images.length > 0"
      >
        <image :src="item.data.images[0]" class="news-img" mode="aspectFill" />
      </view>
      <view
        class="news-right rounded-md overflow-hidden"
        v-else-if="item.data.cover"
      >
        <image :src="item.data.cover" class="news-img" mode="aspectFill" />
      </view>
    </view>
    <!-- 统计信息在卡片底部 -->
    <view class="news-stat flex items-center p-20 pt-0 border-top">
      <view class="view-comment-box flex-center mr-30">
        <image
          class="icon-eye mr-10"
          src="/static/icons/eye.png"
          mode="aspectFit"
        />
        <text class="text-tip">{{ item.data.view_count || 0 }}</text>
      </view>
      <!-- 只有失物招领和二手交易显示点赞和评论 -->
      <template v-if="item.source_type !== 'errand'">
        <view class="view-comment-box flex-center mr-30">
          <image
            class="icon-comment mr-10"
            src="/static/icons/comment.png"
            mode="aspectFit"
          />
          <text class="text-tip">{{ item.data.comment_count || 0 }}</text>
        </view>
        <view class="view-comment-box flex-center">
          <image
            class="icon-like mr-10"
            src="/static/icons/like.png"
            mode="aspectFit"
          />
          <text class="text-tip">{{ item.data.like_count || 0 }}</text>
        </view>
      </template>
      <!-- 跑腿订单显示价格 -->
      <view v-else class="price-box ml-auto">
        <text class="text-main font-weight-bold"
          >¥{{ item.data.price || 0 }}</text
        >
      </view>
    </view>
  </view>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";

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

<style scoped>
.card {
  background: #fff;
  border-radius: 24rpx;
  margin: 20rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-4rpx);
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
}

.news-right {
  width: 160rpx;
  height: 160rpx;
}

.news-img {
  width: 100%;
  height: 100%;
}

.icon-eye {
  width: 28rpx;
  height: 28rpx;
}

.icon-comment {
  width: 28rpx;
  height: 28rpx;
}

.icon-like {
  width: 28rpx;
  height: 28rpx;
}
</style>
