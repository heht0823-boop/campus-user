<template>
  <view class="page-container publish-page">
    <view class="page-header">
      <AppHeader title="发布信息" show-back />
    </view>

    <view class="page-body publish-page__body">
      <view class="publish-page__type-panel">
        <text class="publish-page__label">选择发布类型</text>
        <view class="publish-page__types">
          <view
            v-for="item in types"
            :key="item.type"
            class="publish-page__type"
            :class="{ 'publish-page__type--active': activeType === item.type }"
            @tap="selectType(item.type)"
          >
            <image class="publish-page__type-icon" :src="item.icon" mode="aspectFit" />
            <text class="publish-page__type-title">{{ item.title }}</text>
            <text class="publish-page__type-subtitle">{{ item.subtitle }}</text>
          </view>
        </view>
      </view>

      <view class="publish-page__form">
        <template v-if="activeType === 'lost'">
          <view class="publish-page__seg flex-between">
            <text class="publish-page__seg-item" :class="{ 'publish-page__seg-item--active': lostForm.lostType === 2 }" @tap="lostForm.lostType = 2">捡到物品</text>
            <text class="publish-page__seg-item" :class="{ 'publish-page__seg-item--active': lostForm.lostType === 1 }" @tap="lostForm.lostType = 1">丢失物品</text>
          </view>
          <view class="publish-page__field">
            <text class="publish-page__field-label">物品名称</text>
            <input class="publish-page__input" v-model="lostForm.name" placeholder="例如：蓝色帆布包" />
          </view>
          <view class="publish-page__field">
            <view class="publish-page__label-row">
              <image class="publish-page__label-icon" src="/static/icons/publish_location_line.png" mode="aspectFit" />
              <text class="publish-page__field-label">地点</text>
            </view>
            <view class="publish-page__action-input">
              <input class="publish-page__input publish-page__input--with-action" v-model="lostForm.location" placeholder="例如：图书馆三楼阅览室" />
              <text class="publish-page__action-text" @tap="openAddressPopup('lost')">获取</text>
            </view>
          </view>
          <view class="publish-page__field">
            <view class="publish-page__label-row">
              <image class="publish-page__label-icon" src="/static/icons/publish_time_line.png" mode="aspectFit" />
              <text class="publish-page__field-label">时间</text>
            </view>
            <picker mode="date" :value="lostForm.lostTime" @change="chooseTime('lost', $event)">
              <view class="publish-page__input-wrap">
                <input class="publish-page__input" :value="lostForm.lostTime" disabled placeholder="请选择时间" />
                <image class="publish-page__right-icon" src="/static/icons/publish_calendar_line.png" mode="aspectFit" />
              </view>
            </picker>
          </view>
          <PhotoSlots v-model="imagePaths" title="图片上传" />
          <view class="publish-page__field">
            <text class="publish-page__field-label">详细描述</text>
            <textarea class="publish-page__textarea" v-model="lostForm.content" placeholder="请详细描述物品特征、包含内容等，方便失主确认..." />
          </view>
          <view class="publish-page__field publish-page__field--last">
            <text class="publish-page__field-label">备注</text>
            <input class="publish-page__input publish-page__input--short" v-model="lostForm.remark" placeholder="有什么需要注意的" />
          </view>
        </template>

        <template v-else-if="activeType === 'run'">
          <text class="publish-page__section-title">选择服务类型</text>
          <view class="publish-page__run-types">
            <view
              v-for="item in runTypes"
              :key="item.value"
              class="publish-page__run-type"
              :class="{ 'publish-page__run-type--active': runForm.runType === item.value }"
              @tap="runForm.runType = item.value"
            >
              <view class="publish-page__run-icon-wrap" :class="[`publish-page__run-icon-wrap--${item.tone}`]">
                <image class="publish-page__run-icon" :src="item.icon" mode="aspectFit" />
              </view>
              <text class="publish-page__run-title">{{ item.value }}</text>
              <text class="publish-page__run-desc">{{ item.desc }}</text>
            </view>
          </view>
          <view class="publish-page__field">
            <text class="publish-page__field-label">任务详情描述*</text>
            <textarea class="publish-page__textarea" v-model="runForm.description" placeholder="请输入具体的要求，例如：帮我在南区食堂买一份黄焖鸡..." />
          </view>
          <view class="publish-page__field">
            <text class="publish-page__field-label">备注</text>
            <input class="publish-page__input publish-page__input--short" v-model="runForm.remark" placeholder="有什么需要注意的" />
          </view>
          <PhotoSlots v-model="imagePaths" title="图片上传" />
          <view class="publish-page__field">
            <view class="publish-page__label-row">
              <image class="publish-page__label-icon" src="/static/icons/publish_time_line.png" mode="aspectFit" />
              <text class="publish-page__field-label">截止时间*</text>
            </view>
            <picker mode="date" :value="runForm.deadline" @change="chooseTime('run', $event)">
              <view class="publish-page__input-wrap">
                <input class="publish-page__input" :value="runForm.deadline" disabled placeholder="请输入具体的截止日期" />
                <image class="publish-page__right-icon" src="/static/icons/publish_calendar_line.png" mode="aspectFit" />
              </view>
            </picker>
          </view>
          <view class="publish-page__field">
            <view class="publish-page__label-row">
              <image class="publish-page__label-icon" src="/static/icons/publish_location_line.png" mode="aspectFit" />
              <text class="publish-page__field-label">地址 / 地点*</text>
            </view>
            <view class="publish-page__route">
              <view class="publish-page__route-item">
                <text class="publish-page__route-label">从</text>
                <view class="publish-page__route-wrap">
                  <input class="publish-page__input publish-page__route-input" v-model="runForm.fromLocation" placeholder="哪里" />
                  <text class="publish-page__route-action" @tap="openAddressPopup('runFrom')">选点</text>
                </view>
              </view>
              <view class="publish-page__route-item">
                <text class="publish-page__route-label">到</text>
                <view class="publish-page__route-wrap">
                  <input class="publish-page__input publish-page__route-input" v-model="runForm.toLocation" placeholder="哪里" />
                  <text class="publish-page__route-action" @tap="openAddressPopup('runTo')">选点</text>
                </view>
              </view>
            </view>
          </view>
          <view class="publish-page__field publish-page__field--last">
            <view class="publish-page__label-row">
              <image class="publish-page__label-icon" src="/static/icons/publish_reward_line.png" mode="aspectFit" />
              <text class="publish-page__field-label">任务酬金（元）</text>
            </view>
            <input class="publish-page__input" v-model="runForm.reward" type="digit" placeholder="￥ 0.00" />
            <text class="publish-page__hint">提示：合理的酬金能帮助您更快找到接单人</text>
          </view>
        </template>

        <template v-else-if="activeType === 'second'">
          <PhotoSlots v-model="imagePaths" title="宝贝图片（最多3张）" />
          <view class="publish-page__field">
            <text class="publish-page__field-label">商品名称*</text>
            <input class="publish-page__input" v-model="secondForm.name" placeholder="例如：九成新 iPad Pro 11寸" />
          </view>
          <view class="publish-page__row">
            <view class="publish-page__field publish-page__half">
              <text class="publish-page__field-label">期望价格 (¥)*</text>
              <input class="publish-page__input" v-model="secondForm.price" type="digit" placeholder="0.00" />
            </view>
            <view class="publish-page__field publish-page__half">
              <text class="publish-page__field-label">交易地点*</text>
              <view class="publish-page__input-wrap">
                <input class="publish-page__input publish-page__input--icon" v-model="secondForm.location" placeholder="如：西区食堂" />
                <image class="publish-page__mini-icon" src="/static/icons/publish_location_line.png" mode="aspectFit" />
                <text class="publish-page__mini-action" @tap="openAddressPopup('second')">获取</text>
              </view>
            </view>
          </view>
          <view class="publish-page__field">
            <text class="publish-page__field-label">商品分类*</text>
            <input class="publish-page__input" v-model="secondForm.secondCategory" placeholder="如：数码、教材、生活用品" />
          </view>
          <view class="publish-page__field publish-page__field--last">
            <text class="publish-page__field-label">详细描述*</text>
            <textarea class="publish-page__textarea" v-model="secondForm.description" placeholder="描述一下宝贝的购入时间、成色、规格等，能更快卖出哦..." />
          </view>
        </template>

        <template v-else>
          <view class="publish-page__field">
            <text class="publish-page__field-label">标题*</text>
            <input class="publish-page__input" v-model="feedbackForm.title" placeholder="给你的发布起个吸引人的标题..." />
          </view>
          <view class="publish-page__field publish-page__field--last">
            <text class="publish-page__field-label">详情描述*</text>
            <textarea class="publish-page__textarea" v-model="feedbackForm.content" placeholder="描述一下具体情况或建议..." />
          </view>
          <PhotoSlots v-model="imagePaths" title="图片上传" />
        </template>
      </view>
    </view>

    <view v-if="addressPopupVisible" class="publish-page__popup" @tap="addressPopupVisible = false">
      <view class="publish-page__popup-panel" @tap.stop>
        <view class="publish-page__popup-head flex-between">
          <text class="publish-page__popup-title">选择常用地址</text>
          <text class="publish-page__popup-close" @tap="addressPopupVisible = false">关闭</text>
        </view>

        <view v-if="userStore.isLoading" class="publish-page__address-empty">
          <image class="publish-page__empty-icon" src="/static/icons/address_deraction.png" mode="aspectFit" />
          <text class="publish-page__empty-title">正在获取地址</text>
          <text class="publish-page__empty-desc">请稍等片刻</text>
        </view>

        <view v-else-if="userStore.addresses.length" class="publish-page__address-list">
          <view v-for="item in userStore.addresses" :key="item.id" class="publish-page__address-card" @tap="selectAddress(item)">
            <view class="publish-page__address-tags">
              <text class="publish-page__address-tag" v-if="item.isDefault === 1">默认</text>
              <text class="publish-page__address-tag" v-if="item.tag">{{ item.tag }}</text>
            </view>
            <text class="publish-page__address-name">{{ item.contactName }} {{ maskPhone(item.contactPhone) }}</text>
            <text class="publish-page__address-detail">{{ formatUserAddress(item) }}</text>
          </view>
        </view>

        <view v-else class="publish-page__address-empty">
          <image class="publish-page__empty-icon" src="/static/icons/address_deraction.png" mode="aspectFit" />
          <text class="publish-page__empty-title">还没有可用地址</text>
          <text class="publish-page__empty-desc">新增后可以在发布时快速填入地点</text>
          <button class="publish-page__empty-button" @tap="goAddAddress">新增地址</button>
        </view>

        <view class="publish-page__map-head">
          <text class="publish-page__map-title">在地图上标注并选择地址</text>
          <text class="publish-page__map-desc">{{ selectedMapAddress || "点击地图选择校内具体地点" }}</text>
        </view>
        <LocationMapPicker :location="selectedMapLocation" @select="applyMapLocation" />
        <button class="publish-page__map-button" @tap="confirmMapLocation">使用地图地址</button>
      </view>
    </view>

    <view class="publish-page__footer">
      <view v-if="activeType === 'run'" class="publish-page__summary">
        <view>
          <text class="publish-page__summary-label">预计支出</text>
          <text class="publish-page__summary-value">￥ {{ displayReward }}</text>
        </view>
        <view class="publish-page__safe">
          <image class="publish-page__safe-icon" src="/static/icons/publish_info_line.png" mode="aspectFit" />
          <text class="publish-page__safe-text">担保支付</text>
        </view>
      </view>
      <button class="publish-page__button" :disabled="isSubmitting" @tap="submit">
        <image class="publish-page__button-icon" src="/static/icons/publish_rocket_white.png" mode="aspectFit" />
        <text class="publish-page__button-text">{{ isSubmitting ? "发布中..." : "立即发布" }}</text>
      </button>
    </view>
  </view>
</template>

<script setup>
import { computed, reactive, ref } from "vue";
import AppHeader from "@/components/AppHeader.vue";
import LocationMapPicker from "@/components/LocationMapPicker.vue";
import PhotoSlots from "@/components/PhotoSlots.vue";
import { useBusinessStore } from "@/store/business";
import { useFeedbackStore } from "@/store/feedback";
import { useUserStore } from "@/store/user";
import { formatUserAddress } from "@/utils/location";

const businessStore = useBusinessStore();
const feedbackStore = useFeedbackStore();
const userStore = useUserStore();
const activeType = ref("lost");
const imagePaths = ref([]);
const isSubmitting = ref(false);
const addressPopupVisible = ref(false);
const addressTarget = ref("lost");
const selectedMapLocation = ref({});
const selectedMapAddress = ref("");

const types = [
  { type: "lost", title: "失物招领", subtitle: "Lost & Found", icon: "/static/icons/publish_lost_brand.png" },
  { type: "run", title: "校园跑腿", subtitle: "Campus Runner", icon: "/static/icons/publish_errand_brand.png" },
  { type: "second", title: "二手交易", subtitle: "Pre-loved", icon: "/static/icons/publish_second_brand.png" },
  { type: "feedback", title: "其他发布", subtitle: "General Post", icon: "/static/icons/publish_other_brand.png" },
];

const runTypes = [
  { value: "代买物品", desc: "帮买零食、奶茶、文具等", icon: "/static/icons/run_buy_line.png", tone: "blue" },
  { value: "取送快递", desc: "快递代领、代发快递", icon: "/static/icons/run_express_line.png", tone: "green" },
  { value: "代办事务", desc: "图书馆还书、文件签字等", icon: "/static/icons/run_task_line.png", tone: "blue" },
  { value: "其他服务", desc: "更多校园互助需求", icon: "/static/icons/run_more_line.png", tone: "red" },
];

const lostForm = reactive({ lostType: 2, name: "", location: "", lostTime: "", content: "", remark: "" });
const runForm = reactive({ runType: "代买物品", description: "", fromLocation: "", toLocation: "", reward: "", deadline: "", remark: "" });
const secondForm = reactive({ name: "", price: "", location: "", description: "", secondCategory: "二手闲置" });
const feedbackForm = reactive({ title: "", content: "" });
const displayReward = computed(() => Number(runForm.reward || 0).toFixed(2));

function selectType(type) {
  activeType.value = type;
  imagePaths.value = [];
}

function chooseTime(type, event) {
  const value = event.detail.value;
  if (type === "run") runForm.deadline = value;
  else lostForm.lostTime = value;
}

async function openAddressPopup(target) {
  addressTarget.value = target;
  addressPopupVisible.value = true;
  try {
    await userStore.fetchAddresses(true);
  } catch (error) {}
}

function selectAddress(item) {
  const value = formatUserAddress(item);
  fillAddressTarget(value);
  addressPopupVisible.value = false;
}

function fillAddressTarget(value) {
  if (addressTarget.value === "lost") lostForm.location = value;
  if (addressTarget.value === "runFrom") runForm.fromLocation = value;
  if (addressTarget.value === "runTo") runForm.toLocation = value;
  if (addressTarget.value === "second") secondForm.location = value;
}

function applyMapLocation(location = {}) {
  selectedMapLocation.value = location;
  selectedMapAddress.value = location.detailAddress || location.address || location.name || "";
}

function confirmMapLocation() {
  if (!selectedMapAddress.value) {
    uni.showToast({ title: "请先在地图上选择地址", icon: "none" });
    return;
  }
  fillAddressTarget(selectedMapAddress.value);
  addressPopupVisible.value = false;
}

function goAddAddress() {
  addressPopupVisible.value = false;
  uni.navigateTo({ url: "/pages/user/address-edit" });
}

function maskPhone(phone = "") {
  return phone.replace(/^(\d{3})\d+(\d{4})$/, "$1 **** $2");
}

function validate() {
  if (activeType.value === "lost" && (!lostForm.name || !lostForm.location || !lostForm.lostTime || !lostForm.content)) {
    uni.showToast({ title: "请完整填写失物信息", icon: "none" });
    return false;
  }
  if (activeType.value === "run" && (!runForm.runType || !runForm.description || !runForm.fromLocation || !runForm.toLocation || !runForm.reward || !runForm.deadline)) {
    uni.showToast({ title: "请完整填写跑腿信息", icon: "none" });
    return false;
  }
  if (activeType.value === "second" && (!secondForm.name || !secondForm.price || !secondForm.location || !secondForm.description || !secondForm.secondCategory)) {
    uni.showToast({ title: "请完整填写商品信息", icon: "none" });
    return false;
  }
  if (activeType.value === "feedback" && (!feedbackForm.title || !feedbackForm.content)) {
    uni.showToast({ title: "请完整填写发布内容", icon: "none" });
    return false;
  }
  return true;
}

async function submit() {
  if (isSubmitting.value || !validate()) return;
  isSubmitting.value = true;
  const imageList = imagePaths.value.slice(0, 3);
  try {
    if (activeType.value === "lost") {
      await businessStore.createLostFound({ ...lostForm, imageList });
    } else if (activeType.value === "run") {
      await businessStore.createErrand({ ...runForm, reward: Number(runForm.reward), imageList });
    } else if (activeType.value === "second") {
      await businessStore.createSecondHand({ ...secondForm, price: Number(secondForm.price), imageList });
    } else {
      await feedbackStore.publish({ title: feedbackForm.title, content: feedbackForm.content, feedbackType: "其他发布", imageList });
    }
    uni.showToast({ title: "发布成功", icon: "none" });
    uni.navigateBack({ delta: 1 });
  } catch (error) {
      console.error('发布失败:', error);
      uni.showToast({ title: error?.msg || error?.message || '发布失败，请稍后重试', icon: 'none' });
    } finally {
    isSubmitting.value = false;
  }
}
</script>

<style lang="scss">
@import "@/styles/variables.scss";

.publish-page {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-24 $spacing-36 380rpx;
  }

  &__type-panel {
    position: sticky;
    z-index: 8;
    top: 0;
    margin: 0 -36rpx;
    padding: $spacing-32;
    border-radius: 0 0 $radius-2xl $radius-2xl;
    background: rgba(246, 246, 255, 0.96);
    backdrop-filter: blur(18rpx);
    box-shadow: 0 18rpx 48rpx rgba(29, 46, 81, 0.06);
  }

  &__label,
  &__section-title {
    display: block;
    margin-bottom: $spacing-24;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__types,
  &__run-types {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: $spacing-28;
  }

  &__type,
  &__run-type {
    padding: $spacing-32;
    border-radius: $radius-xl;
    background: $surface_container_low;
    box-shadow: inset 0 0 0 2rpx transparent;
  }

  &__type {
    min-height: 202rpx;
  }

  &__run-types {
    margin-bottom: $spacing-40;
  }

  &__run-type {
    min-height: 190rpx;
  }

  &__type--active,
  &__run-type--active {
    background: rgba(237, 246, 255, 0.96);
    box-shadow: inset 0 0 0 4rpx $primary;
  }

  &__type-icon {
    width: 72rpx;
    height: 72rpx;
    margin-bottom: $spacing-20;
  }

  &__run-icon-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 72rpx;
    height: 72rpx;
    margin-bottom: $spacing-20;
    border-radius: $radius-full;
    background: $bg-info;
  }

  &__run-icon-wrap--green {
    background: $bg-success;
  }

  &__run-icon-wrap--red {
    background: #fff0f4;
  }

  &__run-icon {
    width: 40rpx;
    height: 40rpx;
  }

  &__type-title,
  &__type-subtitle,
  &__run-title,
  &__run-desc {
    display: block;
  }

  &__type-title,
  &__run-title {
    color: $text-primary;
    font-size: $font-size-base-rpx;
    line-height: 1.3;
  }

  &__type-subtitle,
  &__run-desc {
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: 22rpx;
    line-height: 1.3;
  }

  &__form {
    margin-top: $spacing-48;
    padding: $spacing-36;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 18rpx 48rpx rgba(29, 46, 81, 0.06);
  }

  &__seg {
    height: 88rpx;
    margin-bottom: $spacing-32;
    padding: $spacing-8;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__seg-item {
    width: 50%;
    height: 72rpx;
    border-radius: $radius-lg;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 72rpx;
    text-align: center;
  }

  &__seg-item--active {
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
  }

  &__field {
    margin-bottom: $spacing-36;
  }

  &__field--last {
    margin-bottom: 0;
  }

  &__field-label {
    display: block;
    margin-bottom: $spacing-14;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__label-row {
    display: flex;
    align-items: center;
    margin-bottom: $spacing-14;
  }

  &__label-row &__field-label {
    margin-bottom: 0;
  }

  &__label-icon {
    width: 34rpx;
    height: 34rpx;
    margin-right: $spacing-8;
  }

  &__input,
  &__textarea {
    box-sizing: border-box;
    width: 100%;
    border-radius: $radius-lg;
    background: $surface_container_high;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__input {
    height: 88rpx;
    padding: 0 $spacing-28;
  }

  &__input--short {
    height: 80rpx;
  }

  &__textarea {
    height: 220rpx;
    padding: $spacing-28;
    line-height: 1.6;
  }

  &__action-input,
  &__input-wrap {
    position: relative;
  }

  &__input--with-action {
    padding-right: 104rpx;
  }

  &__input--icon {
    padding-right: 108rpx;
  }

  &__action-text {
    position: absolute;
    right: $spacing-8;
    top: 0;
    height: 88rpx;
    padding: 0 $spacing-20;
    color: $error-color;
    font-size: $font-size-sm-rpx;
    line-height: 88rpx;
  }

  &__right-icon,
  &__mini-icon {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
  }

  &__right-icon {
    right: $spacing-20;
    width: 40rpx;
    height: 40rpx;
  }

  &__mini-icon {
    right: 76rpx;
    width: 28rpx;
    height: 28rpx;
  }

  &__mini-action {
    position: absolute;
    top: 0;
    right: $spacing-16;
    height: 88rpx;
    color: $primary;
    font-size: 22rpx;
    line-height: 88rpx;
  }

  &__row,
  &__route {
    display: flex;
    justify-content: space-between;
    gap: $spacing-24;
  }

  &__half {
    flex: 1;
    min-width: 0;
  }

  &__route-item {
    display: flex;
    align-items: center;
    flex: 1;
    min-width: 0;
  }

  &__route-label {
    flex-shrink: 0;
    margin-right: $spacing-12;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__route-input {
    padding-right: 72rpx;
  }

  &__route-wrap {
    position: relative;
    flex: 1;
    min-width: 0;
  }

  &__route-action {
    position: absolute;
    top: 0;
    right: $spacing-16;
    height: 88rpx;
    color: $primary;
    font-size: 22rpx;
    line-height: 88rpx;
  }

  &__hint {
    display: block;
    margin-top: $spacing-14;
    color: $text-secondary;
    font-size: 22rpx;
  }

  &__popup {
    position: fixed;
    z-index: 20;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: $spacing-40;
    background: rgba(29, 46, 81, 0.38);
  }

  &__popup-panel {
    width: 100%;
    max-height: 76vh;
    padding: $spacing-36;
    overflow-y: auto;
    border-radius: $radius-2xl;
    background: $surface_container_lowest;
    box-shadow: 0 24rpx 64rpx rgba(29, 46, 81, 0.18);
  }

  &__popup-head {
    margin-bottom: $spacing-28;
  }

  &__popup-title {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
    font-weight: $font-weight-medium;
  }

  &__popup-close {
    padding: $spacing-8 $spacing-18;
    border-radius: 28rpx;
    background: $surface_container_low;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__address-list {
    display: flex;
    flex-direction: column;
    gap: $spacing-24;
  }

  &__address-card {
    padding: $spacing-32;
    border-radius: $radius-xl;
    background: #eef2ff;
  }

  &__address-tag {
    margin-right: $spacing-12;
    padding: $spacing-4 $spacing-16;
    border-radius: $radius-xl;
    background: $bg-info;
    color: $primary;
    font-size: $font-size-xs-rpx;
  }

  &__address-name,
  &__address-detail,
  &__empty-title,
  &__empty-desc {
    display: block;
  }

  &__address-name {
    margin-top: $spacing-20;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__address-detail {
    margin-top: $spacing-12;
    color: $text-secondary;
    font-size: $font-size-sm-rpx;
    line-height: 1.5;
  }

  &__address-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: $spacing-40 0 $spacing-16;
    text-align: center;
  }

  &__empty-icon {
    width: 112rpx;
    height: 112rpx;
    margin-bottom: $spacing-24;
    opacity: 0.42;
  }

  &__empty-title {
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__empty-desc {
    margin-top: $spacing-10;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__empty-button {
    height: 80rpx;
    margin-top: $spacing-32;
    padding: 0 $spacing-48;
    border-radius: 40rpx;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-sm-rpx;
  }

  &__map-head {
    margin: $spacing-32 0 $spacing-20;
  }

  &__map-title,
  &__map-desc {
    display: block;
  }

  &__map-title {
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__map-desc {
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 1.4;
  }

  &__map-button {
    height: 88rpx;
    margin-top: $spacing-24;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-sm-rpx;
  }

  &__footer {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    padding: $spacing-32 52rpx calc(34rpx + env(safe-area-inset-bottom));
    border-radius: 48rpx 48rpx 0 0;
    background: rgba(255, 255, 255, 0.82);
    backdrop-filter: blur(20rpx);
    box-shadow: 0 -18rpx 52rpx rgba(29, 46, 81, 0.1);
  }

  &__summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: $spacing-24;
  }

  &__summary-label,
  &__safe-text {
    display: block;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
  }

  &__summary-value {
    display: block;
    margin-top: $spacing-8;
    color: $primary;
    font-size: $font-size-xl-rpx;
  }

  &__safe {
    display: flex;
    align-items: center;
  }

  &__safe-icon {
    width: 28rpx;
    height: 28rpx;
    margin-right: $spacing-8;
  }

  &__button {
    height: 104rpx;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-base-rpx;
  }

  &__button-icon {
    width: 40rpx;
    height: 40rpx;
    margin-right: $spacing-12;
  }
}
</style>
