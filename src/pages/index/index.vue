<route type="home" lang="json">
{
  "style": {
    "navigationBarTitleText": "首页",
    "navigationBarTextStyle": "black",
    "navigationBarBackgroundColor": "#ffffff",
    "backgroundColor": "#ffffff"
  }
}
</route>

<template>
  <view class="content pt-safe-4">
    <uni-badge text="1"></uni-badge>
    <button type="primary">测试</button>
    <image class="w-[200rpx] h-[200rpx] mt-[200rpx] mb-[50rpx] mx-[auto]" src="/static/logo.png" />
    <view class="text-area bg-red-500">
      <text class="title">{{ title }}</text>
    </view>
  </view>
</template>

<script setup lang="ts">
const title = ref('Hello')

onLoad(() => {
  console.log('onLoad')
})
</script>

<style>
.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.text-area {
  display: flex;
  justify-content: center;
}

.title {
  font-size: 36rpx;
  color: #8f8f94;
}
</style>
