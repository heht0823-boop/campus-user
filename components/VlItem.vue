<template>
  <view>
    <slot :item="item" :index="index" />
  </view>
</template>

<script setup>
defineProps({
  item: { type: null, default: null },
  index: { type: Number, default: 0 },
})
</script>
