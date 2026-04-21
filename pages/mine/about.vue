<template>
  <view class="bg-page">
    <!-- 内容区域 -->
    <view class="">
      <!-- Logo 和名称 -->
      <view class="">
        <view class="">
          <text class="">加里敦</text>
        </view>
        <text class="">加里敦大学校园服务平台</text>
        <text class="">Version 1.0.0</text>
      </view>

      <!-- 功能介绍 -->
      <view class="">
        <text class="">平台介绍</text>
        <text class="">
          加里敦大学校园服务平台是为全校师生提供的一站式校园服务应用，涵盖课表查询、成绩查询、失物招领、跑腿代办、二手交易等多项功能，致力于提升校园生活便利性。
        </text>
      </view>

      <!-- 联系方式 -->
      <view class="">
        <text class="">联系我们</text>
        <view class="">
          <text class="">客服电话：</text>
          <text class="">400-123-4567</text>
        </view>
        <view class="">
          <text class="">电子邮箱：</text>
          <text class="">service@jialidun.edu.cn</text>
        </view>
        <view class="">
          <text class="">办公地址：</text>
          <text class="">加里敦大学行政楼 101 室</text>
        </view>
      </view>

      <!-- 版权信息 -->
      <view class="">
        <text class="">Copyright © 2024 加里敦大学</text>
        <text class="">All Rights Reserved</text>
      </view>
    </view>
  </view>
</template>

<script setup></script>

<style scoped>

@import "@/styles/variables.scss";

  min-height: 100vh;
}

  padding: $spacing-32;
}

  display: flex;
  flex-direction: column;
  align-items: center;
  padding: $spacing-48 0;
  margin-bottom: $spacing-32;
}

  width: 160rpx;
  height: 160rpx;
  border-radius: $border-radius-lg;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: $spacing-24;
  box-shadow: $shadow-md;
}

  font-size: $font-size-2xl;
  font-weight: $font-weight-bold;
  color: $text-white;
}

  font-size: $font-size-lg;
  color: $text-primary;
  font-weight: $font-weight-medium;
  margin-bottom: $spacing-12;
}

  font-size: $font-size-sm;
  color: $text-secondary;
}

  background-color: $bg-white;
  border-radius: $border-radius-lg;
  box-shadow: $shadow-sm;
  padding: $spacing-24;
  margin-bottom: $spacing-20;
}

  font-size: $font-size-base;
  color: $text-primary;
  font-weight: $font-weight-bold;
  margin-bottom: $spacing-16;
  display: block;
}

  font-size: $font-size-base;
  color: $text-regular;
  display: block;
}

  display: flex;
  align-items: center;
  margin-bottom: $spacing-16;
}

  margin-bottom: 0;
}

  font-size: $font-size-base;
  color: $text-secondary;
  min-width: 160rpx;
}

  font-size: $font-size-base;
  color: $text-primary;
  flex: 1;
}

  text-align: center;
  padding: $spacing-48 0;
}

  font-size: $font-size-sm;
  color: $text-secondary;
  display: block;
  margin-bottom: $spacing-8;
}

</style>
