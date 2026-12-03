<template>
  <view class="page-container publishes-page">
    <view class="page-header">
      <AppHeader title="我的发布" show-back>
        <template #right>
          <view class="publishes-page__publish" @tap="go(publishPath)">
            <image
              class="publishes-page__publish-icon"
              src="/static/icons/publish.png"
              mode="aspectFit"
            />
          </view>
        </template>
      </AppHeader>
    </view>

    <view class="page-body publishes-page__body">
      <view class="publishes-page__seg">
        <text
          v-for="item in tabs"
          :key="item.value"
          class="publishes-page__seg-item"
          :class="{ 'publishes-page__seg-active': tabType === item.value }"
          @tap="switchType(item.value)"
        >
          {{ item.text }}
        </text>
      </view>

      <template v-if="displayPublishes.length">
        <view
          v-for="item in displayPublishes"
          :key="item.id"
          class="publishes-page__card"
        >
          <PublishManageCard
            :item="item"
            @detail="openPublish(item)"
            @edit="editPublish(item)"
            @remove="removePublish(item)"
            @republish="republishItem(item)"
            @toggle-complete="toggleComplete(item)"
          />
        </view>
      </template>

      <StateBlock
        v-else-if="businessStore.isLoading"
        :loading="true"
      />

      <StateBlock
        v-else
        :empty="true"
        empty-text="暂无发布记录"
      />
    </view>
    <AppDialog
      v-model="deleteVisible"
      title="删除发布"
      content="删除后该条发布将从校园圈下架，确认继续吗？"
      confirm-text="确认删除"
      cancel-text="取消"
      danger
      @confirm="confirmDelete"
    />
    <TabShell active="/pages/mine/index" />
  </view>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import AppDialog from "@/components/AppDialog.vue";
import AppHeader from "@/components/AppHeader.vue";
import PublishManageCard from "@/components/life/PublishManageCard.vue";
import StateBlock from "@/components/StateBlock.vue";
import TabShell from "@/components/TabShell.vue";
import { useBusinessStore } from "@/store/business";

const businessStore = useBusinessStore();
const deleteVisible = ref(false);
const pendingDelete = ref(null);
const tabType = ref("lost");
const tabs = [
  { text: "失物招领", value: "lost" },
  { text: "校园跑腿", value: "run" },
  { text: "二手交易", value: "second" },
];
const displayPublishes = computed(() => {
  const list = businessStore.publishes;
  return list.filter((item) => moduleType(item) === tabType.value);
});
const publishPath = computed(() => {
  const map = {
    lost: "/pages/life/publish-lost",
    run: "/pages/life/publish-errand",
    second: "/pages/life/publish-second",
  };
  return map[tabType.value] || "/pages/life/publish";
});

function switchType(value) {
  tabType.value = value;
}

function go(path) {
  uni.navigateTo({ url: path });
}

function moduleType(item = {}) {
  return item.moduleType || item.type || item.businessType || "";
}

function openPublish(item) {
  const routeMap = {
    lost: "/pages/life/lost-detail",
    run: "/pages/life/run-detail",
    second: "/pages/life/second-detail",
  };
  const target = routeMap[moduleType(item)];
  if (!target || !item.id) return;
  businessStore.detail = item;
  uni.navigateTo({ url: `${target}?id=${item.id}` });
}

function editPublish(item) {
  const editMap = {
    lost: "/pages/life/publish-lost",
    run: "/pages/life/publish-errand",
    second: "/pages/life/publish-second",
  };
  const target = editMap[moduleType(item)];
  if (!target) return;
  businessStore.detail = item;
  uni.navigateTo({ url: `${target}?mode=edit&id=${item.id}` });
}

function removePublish(item) {
  pendingDelete.value = item;
  deleteVisible.value = true;
}

async function confirmDelete() {
  if (!pendingDelete.value) return;
  try {
    await businessStore.removePublish(pendingDelete.value);
    uni.showToast({ title: "已下架", icon: "none" });
  } catch (error) {
    uni.showToast({ title: "删除失败", icon: "none" });
  } finally {
    pendingDelete.value = null;
  }
}

async function republishItem(item) {
  try {
    await businessStore.republish(item);
    uni.showToast({ title: "已重新发布", icon: "none" });
  } catch (error) {}
}

async function toggleComplete(item) {
  try {
    const action = Number(item.status) === 0 ? "complete" : "reopen";
    await businessStore.changePublishStatus(item, action);
    uni.showToast({ title: action === "complete" ? "已标记找到" : "已重新寻找", icon: "none" });
  } catch (error) {}
}

onMounted(() => {
  businessStore.fetchPublishes({ tabType: "publish", page: 1, pageSize: 60 });
});
</script>

<style lang="scss" scoped>
@import "@/styles/variables.scss";

.publishes-page {
  min-height: 100vh;
  padding-bottom: 160rpx;
  background: $surface;

  &__body {
    padding: 24rpx 52rpx 54rpx;
  }

  &__publish {
    width: 50rpx;
    height: 50rpx;
  }

  &__publish-icon {
    width: 100%;
    height: 100%;
  }

  &__seg {
    display: flex;
    height: 96rpx;
    margin-bottom: 36rpx;
    padding: 10rpx;
    border-radius: 28rpx;
    background: #e9eefc;
  }

  &__seg-item {
    flex: 1;
    height: 72rpx;
    border-radius: 20rpx;
    color: $text-secondary;
    font-size: 26rpx;
    line-height: 72rpx;
    text-align: center;
  }

  &__seg-active {
    background: #fff;
    color: $primary;
  }

  &__card {
    margin-bottom: 24rpx;
  }
}
</style>
