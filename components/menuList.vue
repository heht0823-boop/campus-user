<template>
  <view class="menu-list">
    <view
      class="menu-list__item"
      v-for="item in menuItems"
      :key="item.id"
      @click="handleItemClick(item.path)"
    >
      <view class="menu-list__left">
        <view class="menu-list__icon">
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
@import "@/styles/common.scss";
@import "@/styles/variables.scss";

.menu-list {
  background: $bg-white;
  border-radius: $border-radius-lg;
  margin-bottom: $spacing-16;
  box-shadow: $shadow-sm;
  overflow: hidden;
  transition: all 0.3s ease;
}

.menu-list--hover {
  box-shadow: $shadow-md;
}

.menu-list__item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-24;
  border-bottom: $border-width solid $border-color;
  transition: all 0.3s ease;
  cursor: pointer;
}

.menu-list__item:last-child {
  border-bottom: none;
}

.menu-list__item--hover {
  background-color: $bg-light;
  padding-left: $spacing-32;
}

.menu-list__item--active {
  background-color: $bg-light;
  transform: scale(0.98);
}

.menu-list__left {
  display: flex;
  align-items: center;
}

.menu-list__icon {
  width: 64rpx;
  height: 64rpx;
  background: $bg-light;
  border-radius: $border-radius-md;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: $spacing-16;
  transition: all 0.3s ease;
  box-shadow: $shadow-sm;
}

.menu-list__item--hover .menu-list__icon {
  transform: scale(1.05);
  background: $bg-main;
  box-shadow: $shadow-md;
}

.menu-list__icon-img {
  width: 32rpx;
  height: 32rpx;
  transition: all 0.3s ease;
}

.menu-list__item--hover .menu-list__icon-img {
  filter: brightness(0) invert(1);
  transform: scale(1.1);
}

.menu-list__text {
  font-size: $font-content;
  color: $text-title;
  transition: color 0.3s ease;
}

.menu-list__item--hover .menu-list__text {
  color: $main-color;
}

.menu-list__arrow {
  width: 24rpx;
  height: 24rpx;
  transition: transform 0.3s ease;
}

.menu-list__item--hover .menu-list__arrow {
  transform: translateX(8rpx) rotate(3deg);
}
</style>
