<template>
  <view class="menu-list">
    <view
      class="menu-list__item"
      v-for="(item, index) in menuItems"
      :key="item.id"
      :class="{ 'menu-list__item--last': index === menuItems.length - 1 }"
      @click="handleItemClick(item.path)"
    >
      <view class="menu-list__item-content">
        <view class="menu-list__icon-container">
          <image
            :src="item.icon"
            class="menu-list__icon"
            mode="aspectFit"
          ></image>
        </view>
        <text class="menu-list__item-name">
          {{ item.name }}
        </text>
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
@import "@/styles/variables.scss";

.menu-list {
  background: $bg-white;
  border-radius: $border-radius-xl;
  box-shadow: $shadow-sm;
  overflow: hidden;
  transition: $transition-base;

  &__item {
    display: flex;
    align-items: center;
    padding: $spacing-28;
    border-bottom: $border-width solid $border-light;
    transition: $transition-base;

    &--last {
      border-bottom: none;
    }

    &:active {
      background-color: $bg-light;

      .menu-list__icon-container {
        transform: scale(1.05);
        background: $bg-primary;
        box-shadow: $shadow-md;
      }

      .menu-list__item-name {
        color: $primary;
      }
    }

    &-content {
      display: flex;
      align-items: center;
    }
  }

  &__icon-container {
    width: 72rpx;
    height: 72rpx;
    background: $bg-light;
    border-radius: $border-radius-md;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: $spacing-20;
    box-shadow: $shadow-sm;
    transition: $transition-base;
  }

  &__icon {
    width: 40rpx;
    height: 40rpx;
    transition: $transition-base;
  }

  &__item-name {
    font-size: $font-size-base;
    color: $text-primary;
    font-weight: $font-weight-medium;
    transition: $transition-base;
    margin-top: $spacing-16;
  }

  &__arrow {
    width: 32rpx;
    height: 32rpx;
    margin-left: $spacing-32;
    margin-top: $spacing-16;
    transition: $transition-base;
  }
}
</style>
