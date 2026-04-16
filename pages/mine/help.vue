<template>
  <view class="min-h-screen bg-page p-24">
    <view class="bg-white rounded-xl p-32 shadow-sm">
      <text class="text-xl font-bold text-primary mb-24 block">常见问题</text>
      <view class="mb-16" v-for="(q, i) in faqs" :key="i">
        <text class="font-medium text-base block mb-8">Q: {{ q.q }}</text>
        <text class="text-secondary text-sm block">{{ q.a }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
const faqs = [
  { q: '如何实名认证？', a: '请在"我的"页面点击"实名认证"，填写学号和姓名。' },
  { q: '跑腿订单如何取消？', a: '在"我的订单"中找到对应订单，点击取消。' },
  { q: '如何发布二手交易信息？', a: '在"生活"页面点击右下角的发布按钮，选择"二手交易"类型，填写相关信息即可。' },
  { q: '失物招领信息如何发布？', a: '在"生活"页面点击右下角的发布按钮，选择"失物招领"类型，填写相关信息即可。' },
  { q: '校园卡挂失后如何解挂？', a: '请携带本人身份证到校园卡服务中心办理解挂手续。' }
];
</script>

<style scoped lang="scss">
@import "@/styles/variables.scss";

.min-h-screen {
  min-height: 100vh;
}

.p-24 {
  padding: $spacing-24;
}

.bg-white {
  background-color: $bg-white;
}

.rounded-xl {
  border-radius: $border-radius-xl;
}

.p-32 {
  padding: $spacing-32;
}

.shadow-sm {
  box-shadow: $shadow-sm;
}

.text-xl {
  font-size: $font-size-xl;
}

.font-bold {
  font-weight: $font-weight-bold;
}

.text-primary {
  color: $text-primary;
}

.mb-24 {
  margin-bottom: $spacing-24;
}

.block {
  display: block;
}

.mb-16 {
  margin-bottom: $spacing-16;
}

.font-medium {
  font-weight: $font-weight-medium;
}

.text-base {
  font-size: $font-size-base;
}

.mb-8 {
  margin-bottom: $spacing-8;
}

.text-secondary {
  color: $text-secondary;
}

.text-sm {
  font-size: $font-size-sm;
}
</style>