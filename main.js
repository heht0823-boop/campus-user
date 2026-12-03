import App from "./App.vue";
import { createSSRApp } from "vue";
import { createPinia } from "pinia";
import statusBarMixin from "./mixins/statusBar";
export function createApp() {
  const app = createSSRApp(App);
  const pinia = createPinia();
  pinia.use(({ store }) => {
    const initialState = JSON.stringify(store.$state);
    store.$resetSession = () => {
      store.$patch(JSON.parse(initialState));
    };
  });
  app.use(pinia);
  // 注册全局 mixin，确保所有页面都设置正确的状态栏颜色
  app.mixin(statusBarMixin);
  return {
    app,
    pinia,
  };
}
