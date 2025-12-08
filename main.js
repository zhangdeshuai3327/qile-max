import Vue from 'vue'
import App from './App'
import store from './store' //VUEX
import uView from 'uview-ui'
import mFuliVue from './components/m-fuli.vue'
import PayPopVue from './components/payPop/PayPop.vue'
import collarCouponsVue from './components/coupons/collarCoupons/collarCoupons.vue'
import signPop from './components/coupons/signPop/signPop.vue'
import rulePopVue from './components/coupons/rulePop/rulePop.vue'
import enterGroup from './components/coupons/enterGroup/enterGroup.vue'
import VersionUpdateVue from './components/VersionUpdate.vue'

import indexGongVue from './components/coupons/indexGong/indexGong.vue'

Vue.component('up-app',VersionUpdateVue)
Vue.component('indexGong',indexGongVue)
Vue.component('enterGroup',enterGroup)
Vue.component('rulePopVue',rulePopVue)
Vue.component('signPop',signPop)
Vue.component('collarCouponsPop',collarCouponsVue)
Vue.component('mFuli',mFuliVue)
Vue.component('PayPop',PayPopVue)

import '@/units/Common.js' //加载js文件

// let token = "b5f67c0023d96a5b02083b2793affcb5"
// uni.setStorageSync("token",token)

const systemInfo = uni.getSystemInfoSync();
let statusBarHeight = systemInfo.statusBarHeight;

// 在 H5 端和部分 App 端无法获取到正确的 statusBarHeight，需要手动模拟
if (!statusBarHeight || statusBarHeight === 0) {
  // 判断是否是 iOS/Android 然后给出一个默认值（单位 rpx）
  if (/(iPhone|iPad|iPod)/i.test(systemInfo.platform)) {
    statusBarHeight = 44; // iOS 一般为 44px
  } else {
    statusBarHeight = 25; // Android 常见为 25px 或 24px
  }

  // 如果你使用的是 rpx 单位，在 uni-app 中可进行转换
  // 注意：这里返回的 statusBarHeight 是 px 单位，uni.upx2px 会自动适配
}

Vue.prototype.$globalData = {
  statusBarHeight, // 动态适配后的状态栏高度
  _barHeight: 38,
  get barHeight() {
    return this._barHeight;
  },
  set barHeight(value) {
    this._barHeight = value;
  },
  get totalHeight() {
    return this.statusBarHeight + this.barHeight;
  }
}

Vue.config.productionTip = false
App.mpType = 'app'

const app = new Vue({
	...App,
	store
})
app.$mount()