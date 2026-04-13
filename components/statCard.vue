<template>
  <view class="stat-card">
    <view class="stat-card__content">
      <view class="stat-card__item" v-for="item in stats" :key="item.id">
        <text class="stat-card__number">{{ item.num }}</text>
        <text class="stat-card__label">{{ item.name }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
const props = defineProps({
  stats: {
    type: Array,
    default: () => [],
  },
});
</script>

<style lang="scss" scoped>
@import "@/styles/common.scss";
@import "@/styles/variables.scss";

.stat-card {
  background: $bg-white;
  border-radius: $border-radius-lg;
  padding: $spacing-24;
  margin-bottom: $spacing-16;
  box-shadow: $shadow-sm;
  transition: all 0.3s ease;
}

.stat-card--hover {
  box-shadow: $shadow-md;
  transform: translateY(-2rpx);
}

.stat-card__content {
  display: flex;
  justify-content: space-around;
  text-align: center;
}

.stat-card__item {
  flex: 1;
  padding: $spacing-16 0;
  transition: all 0.3s ease;
  position: relative;
}

.stat-card__item--hover {
  transform: translateY(-4rpx);
}

.stat-card__item:not(:last-child)::after {
  content: "";
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  width: $border-width;
  height: 60%;
  background-color: $border-color;
}

.stat-card__number {
  display: block;
  font-size: $font-title;
  font-weight: $font-weight-bold;
  color: $main-color;
  margin-bottom: $spacing-8;
  transition: color 0.3s ease;
}

.stat-card__item--hover .stat-card__number {
  color: darken($main-color, 10%);
}

.stat-card__label {
  font-size: $font-desc;
  color: $text-desc;
  transition: color 0.3s ease;
}

.stat-card__item--hover .stat-card__label {
  color: $text-title;
}
</style>
