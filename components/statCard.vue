<template>
  <view class="stat-card hover-shadow">
    <view class="stat-card__content">
      <view
        class="stat-card__item hover-scale"
        v-for="item in stats"
        :key="item.id"
      >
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
@import "@/styles/index.scss";

.stat-card {
  background: $bg-white;
  border-radius: $border-radius-xl;
  padding: $spacing-32;
  box-shadow: $shadow-sm;
  transition: all $transition-base;
}

.stat-card__content {
  display: flex;
  justify-content: space-around;
  text-align: center;
}

.stat-card__item {
  flex: 1;
  padding: $spacing-20 0;
  transition: all $transition-base;
  position: relative;
}

.stat-card__item:not(:last-child)::after {
  content: "";
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  width: $border-width;
  height: 60%;
  background-color: $border-light;
}

.stat-card__number {
  display: block;
  font-size: $font-2xl;
  font-weight: $font-weight-bold;
  color: $primary;
  margin-bottom: $spacing-12;
}

.stat-card__label {
  font-size: $font-desc;
  color: $text-regular;
  line-height: 1.4;
}
</style>
