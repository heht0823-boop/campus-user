<template>
  <view class="menu-list hover-shadow">
    <view
      class="menu-list__item hover-scale"
      v-for="item in menuItems"
      :key="item.id"
      @click="handleItemClick(item.path)"
    >
      <view class="menu-list__left">
        <view class="menu-list__icon hover-scale">
          <image
            :src="item.icon"
            class="menu-list__icon-img"
            mode="aspectFit"
          ></image>
        </view>
        <text class="menu-list__text">{{ item.name }}</text>
      </view>
      <image
        src="/static/icons/arrow-right.png"
        class="menu-list__arrow"
      ></image>
    </view>
  </view>
</template>

<script setup>
const props = defineProps({
  menuItems: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["itemClick"]);

const handleItemClick = (path) => {
  emit("itemClick", path);
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

.menu-list {
  background: $bg-white;
  border-radius: $border-radius-xl;
  box-shadow: $shadow-sm;
  overflow: hidden;
  transition: all $transition-base;
}

.menu-list__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-28;
  border-bottom: $border-width solid $border-light;
  transition: all $transition-base;
  cursor: pointer;
}

.menu-list__item:last-child {
  border-bottom: none;
}

.menu-list__item:active {
  background-color: $bg-light;
}

.menu-list__left {
  display: flex;
  align-items: center;
}

.menu-list__icon {
  width: 72rpx;
  height: 72rpx;
  background: $bg-light;
  border-radius: $border-radius-md;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: $spacing-20;
  box-shadow: $shadow-sm;
  transition: all $transition-base;
}

.menu-list__item:active .menu-list__icon {
  transform: scale(1.05);
  background: $bg-primary;
  box-shadow: $shadow-md;
}

.menu-list__item:active .menu-list__icon-img {
  filter: brightness(0) invert(1);
  transform: scale(1.1);
}

.menu-list__icon-img {
  width: 36rpx;
  height: 36rpx;
  transition: all $transition-base;
}

.menu-list__text {
  font-size: $font-content;
  color: $text-primary;
  font-weight: $font-weight-medium;
  transition: color $transition-base;
}

.menu-list__item:active .menu-list__text {
  color: $primary;
}

.menu-list__arrow {
  width: 28rpx;
  height: 28rpx;
  transition: transform $transition-base;
  flex-shrink: 0;
}

.menu-list__item:active .menu-list__arrow {
  transform: translateX(8rpx);
}
</style>
