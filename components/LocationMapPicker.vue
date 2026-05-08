<template>
  <view class="location-map">
    <map
      class="location-map__map"
      :latitude="mapState.latitude"
      :longitude="mapState.longitude"
      :scale="scale"
      :markers="markers"
      enable-zoom
      enable-scroll
      @tap="selectByTap"
      @regionchange="handleRegionChange"
    />
    <view class="location-map__toolbar" :class="{ 'location-map__toolbar--hidden': !toolbarVisible }">
      <view class="location-map__info">
        <text class="location-map__title">{{ selectedTitle }}</text>
        <text class="location-map__address">{{ selectedAddress }}</text>
      </view>
      <view class="location-map__zoom">
        <button class="location-map__zoom-button" @tap.stop="changeScale(1)">
          <image class="location-map__zoom-icon" src="/static/icons/map_add.png" mode="aspectFit" />
        </button>
        <button class="location-map__zoom-button" @tap.stop="changeScale(-1)">
          <image class="location-map__zoom-icon" src="/static/icons/map_minus.png" mode="aspectFit" />
        </button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed, reactive, ref, watch } from "vue";
import { reverseGeocode } from "@/utils/location";

const props = defineProps({
  location: {
    type: Object,
    default: () => ({}),
  },
});
const emit = defineEmits(["select"]);

const DEFAULT_LOCATION = {
  latitude: 39.90923,
  longitude: 116.397428,
};
const scale = ref(16);
const toolbarVisible = ref(true);
let toolbarTimer = null;
let isScalingMap = false;
const mapState = reactive({
  latitude: props.location.latitude || DEFAULT_LOCATION.latitude,
  longitude: props.location.longitude || DEFAULT_LOCATION.longitude,
});
const selected = ref(props.location || {});

const markers = computed(() => [
  {
    id: 1,
    latitude: mapState.latitude,
    longitude: mapState.longitude,
    width: 34,
    height: 34,
    iconPath: "/static/icons/map_address.png",
  },
]);
const selectedTitle = computed(() => selected.value.name || "点击地图选择位置");
const selectedAddress = computed(() => selected.value.address || "可拖动、缩放地图后点选具体地点");

watch(
  () => props.location,
  (value = {}) => {
    selected.value = value;
    if (value.latitude && value.longitude) {
      mapState.latitude = Number(value.latitude);
      mapState.longitude = Number(value.longitude);
    }
  },
  { deep: true },
);

uni.getLocation({
  type: "gcj02",
  success(res) {
    if (props.location.latitude && props.location.longitude) return;
    mapState.latitude = res.latitude;
    mapState.longitude = res.longitude;
    resolveSelectedLocation({
      latitude: res.latitude,
      longitude: res.longitude,
    });
  },
  fail() {
    uni.showToast({ title: "请开启位置权限后使用地图选点", icon: "none" });
  },
});

function changeScale(delta) {
  hideToolbarBriefly();
  scale.value = Math.max(5, Math.min(20, scale.value + delta));
}

function hideToolbarBriefly() {
  toolbarVisible.value = false;
  if (toolbarTimer) clearTimeout(toolbarTimer);
  toolbarTimer = setTimeout(() => {
    toolbarVisible.value = true;
  }, 700);
}

function handleRegionChange(event) {
  const { type, causedBy } = event.detail || {};
  if (type === "begin" && causedBy === "scale") {
    isScalingMap = true;
    toolbarVisible.value = false;
    return;
  }
  if (type === "end" && isScalingMap) {
    isScalingMap = false;
    hideToolbarBriefly();
  }
}

async function resolveSelectedLocation({ latitude, longitude }) {
  if (!latitude || !longitude) return;
  mapState.latitude = latitude;
  mapState.longitude = longitude;
  try {
    const location = await reverseGeocode({ latitude, longitude });
    selected.value = location;
    emit("select", location);
  } catch (error) {
    const location = {
      name: "已选择地图位置",
      address: `地图坐标：${latitude.toFixed(6)}, ${longitude.toFixed(6)}`,
      latitude,
      longitude,
    };
    selected.value = location;
    emit("select", location);
    uni.showToast({ title: error?.message || "地址解析失败", icon: "none" });
  }
}

function selectByTap(event) {
  const { latitude, longitude } = event.detail || {};
  resolveSelectedLocation({ latitude, longitude });
}
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.location-map {
  position: relative;
  height: 360rpx;
  overflow: hidden;
  border-radius: $radius-2xl;
  background: $surface_container_low;
  box-shadow: 0 16rpx 40rpx rgba(56, 80, 130, 0.08);

  &__map {
    width: 100%;
    height: 100%;
  }

  &__toolbar {
    position: absolute;
    left: $spacing-20;
    right: $spacing-20;
    bottom: $spacing-20;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: $spacing-18 $spacing-20;
    border-radius: $radius-xl;
    background: rgba(255, 255, 255, 0.94);
    box-shadow: 0 10rpx 28rpx rgba(29, 46, 81, 0.14);
    opacity: 1;
    transform: translateY(0);
    transition: opacity 0.2s ease, transform 0.2s ease;
  }

  &__toolbar--hidden {
    opacity: 0;
    pointer-events: none;
    transform: translateY(24rpx);
  }

  &__title,
  &__address {
    display: block;
  }

  &__title {
    max-width: 440rpx;
    color: $text-primary;
    font-size: $font-size-sm-rpx;
    line-height: 1.25;
  }

  &__address {
    max-width: 440rpx;
    margin-top: $spacing-6;
    color: $text-secondary;
    font-size: $font-size-xs-rpx;
    line-height: 1.3;
  }

  &__zoom {
    display: flex;
    gap: $spacing-8;
    flex-shrink: 0;
  }

  &__zoom-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 52rpx;
    height: 52rpx;
    padding: 0;
    border-radius: $radius-full;
    background: $surface_container_low;
    color: $primary;
    font-size: $font-size-lg-rpx;
    line-height: 52rpx;
  }

  &__zoom-icon {
    width: 28rpx;
    height: 28rpx;
  }
}
</style>
