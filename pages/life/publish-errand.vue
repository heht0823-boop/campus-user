<template>
  <view class="page-container publish-errand">
    <view class="page-header">
      <AppHeader :title="isEdit ? '编辑跑腿' : '发布跑腿'" show-back />
    </view>

    <view class="page-body publish-errand__body">
      <text class="publish-errand__label">选择服务类型</text>
      <view class="publish-errand__types">
        <view
          v-for="item in types"
          :key="item.value"
          class="publish-errand__type"
          :class="{ 'publish-errand__type--active': form.runType === item.value }"
          @tap="form.runType = item.value"
        >
          <view class="publish-errand__type-icon" :class="[`publish-errand__type-icon--${item.tone}`]">
            <image class="publish-errand__type-image" :src="item.icon" mode="aspectFit" />
          </view>
          <text class="publish-errand__type-title">{{ item.value }}</text>
          <text class="publish-errand__type-desc">{{ item.desc }}</text>
        </view>
      </view>

      <view class="publish-errand__card">
        <view class="publish-errand__field">
          <text class="publish-errand__field-label">任务详情描述*</text>
          <textarea class="publish-errand__textarea" v-model="form.description" placeholder="请输入具体的要求，例如：帮我在南区食堂买一份黄焖鸡，不加辣..." />
        </view>
        <view class="publish-errand__field">
          <text class="publish-errand__field-label">备注</text>
          <input class="publish-errand__input" v-model="form.remark" placeholder="有什么需要注意的" />
        </view>
        <PhotoSlots v-model="imagePaths" title="图片上传" />
      </view>

      <view class="publish-errand__card">
        <view class="publish-errand__field">
          <view class="publish-errand__label-row">
            <image class="publish-errand__label-icon" src="/static/icons/publish_time_line.png" mode="aspectFit" />
            <text class="publish-errand__field-label publish-errand__field-label--inline">截止时间*</text>
          </view>
          <picker mode="date" :value="form.deadline" @change="chooseTime">
            <view class="publish-errand__input-wrap">
              <input class="publish-errand__input" :value="form.deadline" disabled placeholder="请输入具体的截止日期" />
              <image class="publish-errand__right-icon" src="/static/icons/publish_calendar_line.png" mode="aspectFit" />
            </view>
          </picker>
        </view>

        <view class="publish-errand__field">
          <view class="publish-errand__label-row">
            <image class="publish-errand__label-icon" src="/static/icons/publish_location_line.png" mode="aspectFit" />
            <text class="publish-errand__field-label publish-errand__field-label--inline">地址 / 地点*</text>
          </view>
          <view class="publish-errand__route">
            <view class="publish-errand__route-item">
              <text class="publish-errand__route-label">从</text>
              <view class="publish-errand__route-wrap">
                <input class="publish-errand__input publish-errand__route-input" v-model="form.fromLocation" placeholder="哪里" />
                <text class="publish-errand__route-action" @tap="openAddressPopup('from')">选点</text>
              </view>
            </view>
            <view class="publish-errand__route-item">
              <text class="publish-errand__route-label">到</text>
              <view class="publish-errand__route-wrap">
                <input class="publish-errand__input publish-errand__route-input" v-model="form.toLocation" placeholder="哪里" />
                <text class="publish-errand__route-action" @tap="openAddressPopup('to')">选点</text>
              </view>
            </view>
          </view>
        </view>

        <view class="publish-errand__field publish-errand__field--last">
          <view class="publish-errand__label-row">
            <image class="publish-errand__label-icon" src="/static/icons/publish_reward_line.png" mode="aspectFit" />
            <text class="publish-errand__field-label publish-errand__field-label--inline">任务酬金（元）</text>
          </view>
          <input class="publish-errand__input" v-model="form.reward" type="digit" placeholder="￥ 0.00" />
          <text class="publish-errand__hint">提示：合理的酬金能帮助您更快找到接单人</text>
        </view>
      </view>
    </view>

    <view class="publish-errand__footer">
      <view class="publish-errand__summary">
        <view class="publish-errand__summary-price">
          <text class="publish-errand__summary-label">预计支出</text>
          <text class="publish-errand__summary-value">￥ {{ displayReward }}</text>
        </view>
        <view class="publish-errand__safe">
          <image class="publish-errand__safe-icon" src="/static/icons/publish_info_line.png" mode="aspectFit" />
          <text class="publish-errand__safe-text">担保支付</text>
        </view>
      </view>
      <button class="publish-errand__button" @tap="submit">
        <image class="publish-errand__button-icon" src="/static/icons/publish_rocket_white.png" mode="aspectFit" />
        <text class="publish-errand__button-text">{{ isEdit ? "保存修改" : "立即发布" }}</text>
      </button>
    </view>

    <view v-if="addressPopupVisible" class="publish-errand__popup" @tap="addressPopupVisible = false">
      <view class="publish-errand__popup-panel" @tap.stop>
        <view class="publish-errand__popup-head flex-between">
          <text class="publish-errand__popup-title">选择{{ addressTarget === "from" ? "取件" : "送达" }}地点</text>
          <text class="publish-errand__popup-close" @tap="addressPopupVisible = false">关闭</text>
        </view>
        <view v-if="userStore.addresses.length" class="publish-errand__address-list">
          <view v-for="item in userStore.addresses" :key="item.id" class="publish-errand__address-card" @tap="selectAddress(item)">
            <text class="publish-errand__address-name">{{ item.contactName }} {{ item.tag || "" }}</text>
            <text class="publish-errand__address-detail">{{ formatUserAddress(item) }}</text>
          </view>
        </view>
        <view class="publish-errand__map-head">
          <text class="publish-errand__map-title">在地图上标注并选择地址</text>
          <text class="publish-errand__map-desc">{{ selectedMapAddress || "点击地图选择校内具体地点" }}</text>
        </view>
        <LocationMapPicker :location="selectedMapLocation" @select="applyMapLocation" />
        <button class="publish-errand__map-button" @tap="confirmMapLocation">使用地图地址</button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed, reactive, ref } from "vue";
import { onLoad } from "@dcloudio/uni-app";
import AppHeader from "@/components/AppHeader.vue";
import LocationMapPicker from "@/components/LocationMapPicker.vue";
import PhotoSlots from "@/components/PhotoSlots.vue";
import { useBusinessStore } from "@/store/business";
import { useUserStore } from "@/store/user";
import { formatUserAddress } from "@/utils/location";

const businessStore = useBusinessStore();
const userStore = useUserStore();
const imagePaths = ref([]);
const addressPopupVisible = ref(false);
const addressTarget = ref("from");
const selectedMapLocation = ref({});
const selectedMapAddress = ref("");
const editId = ref("");
const isEdit = computed(() => Boolean(editId.value));
const types = [
  { value: "代买物品", desc: "帮买零食、奶茶、文具等", icon: "/static/icons/run_buy_line.png", tone: "blue" },
  { value: "取送快递", desc: "快递代领、代发快递", icon: "/static/icons/run_express_line.png", tone: "green" },
  { value: "代办事务", desc: "图书馆还书、文件签字等", icon: "/static/icons/run_task_line.png", tone: "blue" },
  { value: "其他服务", desc: "更多校园互助需求", icon: "/static/icons/run_more_line.png", tone: "red" },
];
const form = reactive({
  runType: "代买物品",
  description: "",
  fromLocation: "",
  toLocation: "",
  reward: "",
  deadline: "",
  remark: "",
});

const displayReward = computed(() => {
  const value = Number(form.reward || 0);
  return value.toFixed(2);
});

function chooseTime(event) {
  form.deadline = event.detail.value;
}

async function openAddressPopup(target) {
  addressTarget.value = target;
  addressPopupVisible.value = true;
  try {
    await userStore.fetchAddresses(true);
  } catch (error) {
      console.error('发布失败:', error);
      uni.showToast({ title: error?.msg || error?.message || '发布失败，请稍后重试', icon: 'none' });
    }
}

function fillAddress(value) {
  if (addressTarget.value === "from") form.fromLocation = value;
  else form.toLocation = value;
}

function selectAddress(item) {
  fillAddress(formatUserAddress(item));
  addressPopupVisible.value = false;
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
  fillAddress(selectedMapAddress.value);
  addressPopupVisible.value = false;
}

async function submit() {
  if (!form.runType || !form.description || !form.fromLocation || !form.toLocation || !form.reward || !form.deadline) {
    uni.showToast({ title: "请完整填写跑腿信息", icon: "none" });
    return;
  }
  try {
    const payload = { ...form, reward: Number(form.reward), imageList: imagePaths.value.slice(0, 3) };
    if (isEdit.value) await businessStore.editPublish("run", editId.value, payload);
    else await businessStore.createErrand(payload);
    uni.showToast({ title: isEdit.value ? "修改成功" : "发布成功", icon: "none" });
    uni.navigateBack({ delta: 1 });
  } catch (error) {
      console.error('发布失败:', error);
      uni.showToast({ title: error?.msg || error?.message || '发布失败，请稍后重试', icon: 'none' });
    }
}

onLoad(async (options) => {
  if (options?.mode !== "edit" || !options?.id) return;
  editId.value = options.id;
  const item = await businessStore.fetchDetail("run", editId.value);
  form.runType = String(item.title || "").replace(/^跑腿任务-/, "") || "其他服务";
  form.description = item.description || "";
  form.fromLocation = item.startLocation || "";
  form.toLocation = item.endLocation || "";
  form.reward = item.price || "";
  form.deadline = String(item.deadline || "").slice(0, 10);
  form.remark = item.remark || "";
  imagePaths.value = [...(item.imageList || [])];
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.publish-errand {
  min-height: 100vh;
  background: $surface;

  &__body {
    padding: $spacing-16 $spacing-40 420rpx;
  }

  &__label {
    display: block;
    margin-bottom: $spacing-24;
    color: $text-primary;
    font-size: $font-size-base-rpx;
  }

  &__types {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: $spacing-24;
  }

  &__type {
    min-height: 184rpx;
    padding: $spacing-28;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
    box-shadow: inset 0 0 0 2rpx transparent;
  }

  &__type--active {
    box-shadow: inset 0 0 0 4rpx $primary;
  }

  &__type-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 72rpx;
    height: 72rpx;
    margin-bottom: $spacing-20;
    border-radius: $radius-full;
    background: $bg-info;
  }

  &__type-icon--green {
    background: $bg-success;
  }

  &__type-icon--red {
    background: #fff0f4;
  }

  &__type-image {
    width: 40rpx;
    height: 40rpx;
  }

  &__type-title,
  &__type-desc {
    display: block;
  }

  &__type-title {
    color: $text-primary;
    font-size: $font-size-base-rpx;
    line-height: 1.3;
  }

  &__type-desc {
    margin-top: $spacing-12;
    color: $text-secondary;
    font-size: 22rpx;
    line-height: 1.3;
  }

  &__card {
    margin-top: $spacing-40;
    padding: $spacing-32;
    border-radius: $radius-xl;
    background: $surface_container_lowest;
  }

  &__field {
    margin-bottom: $spacing-28;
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

  &__field-label--inline {
    margin-bottom: 0;
  }

  &__label-row {
    display: flex;
    align-items: center;
    margin-bottom: $spacing-14;
  }

  &__label-icon {
    width: 28rpx;
    height: 28rpx;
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

  &__textarea {
    height: 240rpx;
    padding: $spacing-28;
    line-height: 1.6;
  }

  &__input-wrap {
    position: relative;
  }

  &__right-icon {
    position: absolute;
    right: $spacing-20;
    top: 50%;
    width: 72rpx;
    height: 72rpx;
    padding: $spacing-16;
    border-radius: $radius-lg;
    background: rgba(255, 255, 255, 0.42);
    transform: translateY(-50%);
  }

  &__route {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $spacing-24;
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

  &__popup {
    position: fixed;
    z-index: 20;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    align-items: flex-end;
    background: rgba(29, 46, 81, 0.38);
  }

  &__popup-panel {
    width: 100%;
    max-height: 82vh;
    padding: $spacing-36;
    overflow-y: auto;
    border-radius: 44rpx 44rpx 0 0;
    background: $surface_container_lowest;
  }

  &__popup-head {
    margin-bottom: $spacing-24;
  }

  &__popup-title {
    color: $text-primary;
    font-size: $font-size-lg-rpx;
  }

  &__popup-close {
    color: $primary;
    font-size: $font-size-sm-rpx;
  }

  &__address-list {
    display: flex;
    flex-direction: column;
    gap: $spacing-16;
    margin-bottom: $spacing-28;
  }

  &__address-card {
    padding: $spacing-24;
    border-radius: $radius-xl;
    background: $surface_container_low;
  }

  &__address-name,
  &__address-detail,
  &__map-title,
  &__map-desc {
    display: block;
  }

  &__address-name,
  &__map-title {
    color: $text-primary;
    font-size: $font-size-sm-rpx;
  }

  &__address-detail,
  &__map-desc {
    margin-top: $spacing-8;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 1.4;
  }

  &__map-head {
    margin-bottom: $spacing-20;
  }

  &__map-button {
    height: 88rpx;
    margin-top: $spacing-24;
    border-radius: $radius-xl;
    background: linear-gradient(135deg, $primary, $primary_container);
    color: $on_primary;
    font-size: $font-size-sm-rpx;
  }
}
</style>
