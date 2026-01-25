<template>
  <view class="luck-bag-container">
    <!-- Tab切换 -->
    <view class="tab">
      <view @click="changeNavIndex(index)" class="tab-item" :class="{ 'tab-active': navIndex == index }"
        v-for="(item, index) in tabNav" :key="index">
        {{ item.title }}
      </view>
    </view>

    <!-- 福袋列表 -->
    <view class="list">
      <!-- 列表内容 -->
      <block v-if="list.length > 0">
        <view @click="handleItemClick(item)" v-for="(item, index) in list" :key="index" class="list-item">
          <!-- 福袋图片 -->
          <view class="item-image">
            <image :src="item.imgurl" mode="aspectFill"></image>
          </view>

          <!-- 福袋信息 -->
          <view class="item-content">
            <!-- 新人福袋 -->
            <view v-if="navIndex == 0" class="content-wrapper">
              <view class="item-title">{{ item.title }}</view>
              <view class="item-price"><text class="item-price-symbol">¥</text>{{ item.price }}</view>
              <view class="item-time" v-if="item.money_end_time">{{ item.money_end_time }}</view>
              <view class="item-progress">
                消费满 <text class="progress-highlight">{{ item.xiaofei }}/{{ item.flow_amount }}</text> 可购买
              </view>
            </view>

            <!-- 月消费满额福袋 -->
            <view v-if="navIndex == 1" class="content-wrapper">
              <view class="item-title">{{ item.title }}</view>
              <view class="item-price"><text class="item-price-symbol">¥</text>{{ item.price }}</view>
              <view class="item-time" v-if="item.money_end_time">{{ item.money_end_time }}</view>
              <view class="item-progress">
                消费满<text class="progress-highlight">{{ item.xiaofei }}/{{ item.flow_amount }}</text>可购买
              </view>
            </view>

            <!-- 活动福袋 -->
            <view v-if="navIndex == 2" class="content-wrapper">
              <view class="item-title">{{ item.title }}</view>
              <view class="item-price-wrapper price-wrapper-type2">
                <text class="item-price"> <text class="item-price-symbol">¥</text>{{ item.price }}</text>
                <text v-if="item.original_price" class="item-original-price"><text class="item-price-symbol">¥</text>{{
                  item.original_price }}</text>
              </view>
              <view v-if="item.count1 > 0 || item.count2 > 0" class="item-tags">
                <image v-if="item.count1 > 0" class="tag-icon" :src="$indexImg('img/goods-itme-tag2.png')"
                  mode="aspectFit"></image>
                <image v-if="item.count2 > 1" class="tag-icon" :src="$indexImg('img/goods-itme-tag1.png')"
                  mode="aspectFit"></image>
              </view>
            </view>
          </view>
        </view>
      </block>

      <!-- 空状态 -->
      <view v-if="!loading && list.length === 0" class="empty-state">
        <text class="empty-text">暂无福袋</text>
      </view>

      <!-- 加载状态 -->
      <view v-if="loading" class="loading-state">
        <text class="loading-text">加载中...</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'LuckBagList',
  props: {
    // 是否自动加载数据
    autoLoad: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      tabNav: [
        { title: '新人福袋', cateId: 3 },
        { title: '月消费满额福袋', cateId: 1 },
        { title: '活动福袋', cateId: 2 }
      ],
      navIndex: 0,
      list: [],
      loading: false
    }
  },
  watch: {
    // 监听autoLoad变化，当变为true时加载数据
    autoLoad: {
      handler(newVal) {
        if (newVal && this.list.length === 0) {
          this.loadData();
        }
      },
      immediate: true
    }
  },
  methods: {
    // 加载福袋数据
    loadData() {
      if (this.loading) return;

      this.loading = true;
      const cateId = this.tabNav[this.navIndex].cateId;

      this.$request({
        url: 'bag_goods',
        data: {
          cate_id: cateId
        },
        success: res => {
          this.list = res.list || [];
          this.loading = false;
          this.$emit('loaded', res);
        },
        fail: () => {
          this.loading = false;
        }
      });
    },

    // 切换Tab
    changeNavIndex(index) {
      if (this.navIndex === index) return;

      this.navIndex = index;
      this.loadData();
    },

    // 点击福袋项
    handleItemClick(item) {
      this._A.go('packageLuckybag/bagDetail/bagDetail?id=' + item.id);
    }
  }
}
</script>

<style lang="scss" scoped>
.luck-bag-container {
  width: 690rpx;
  margin: 0 auto;
  padding-bottom: 20rpx;
  margin-top: 40rpx;

  // Tab切换样式
  .tab {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12rpx;
    margin-bottom: 30rpx;

    .tab-item {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: Source Han Sans, Source Han Sans;
font-weight: 400;
font-size: 24rpx;
color: #3D3834;
      text-align: center;
      transition: all 0.3s ease;

      &:active {
        opacity: 0.8;
      }
    }

    .tab-active {
      color: #FFFFFF;
      font-weight: 600;
      height: 42rpx;
      background: linear-gradient(270deg, #FFD54B 0%, #FF6927 100%);
      border-radius: 48rpx;
    }
  }

  // 福袋列表样式
  .list {
    width: 100%;

    .list-item {
      width: 100%;
      min-height: 218rpx;
      margin-bottom: 20rpx;
      display: flex;
      align-items: center;
      background: #fff;
      border-radius: 20rpx;
      padding: 20rpx;
      box-sizing: border-box;
      overflow: hidden;
      transition: all 0.3s ease;

      &:active {
        transform: scale(0.98);
        opacity: 0.9;
      }

      &:last-child {
        margin-bottom: 0;
      }
    }

    .item-price-symbol {
      font-size: 24rpx;
      margin-right:4rpx;
    }

    // 福袋图片
    .item-image {
      width: 178rpx;
      height: 178rpx;
      flex-shrink: 0;
      margin-right: 20rpx;
      border-radius: 16rpx;
      overflow: hidden;
      background: #fff;

      image {
        width: 100%;
        height: 100%;
        display: block;
      }
    }

    // 福袋内容区域
    .item-content {
      flex: 1;
      height: 178rpx;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }

    .content-wrapper {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
    }

    // 标题
    .item-title {
      font-family: Source Han Sans, Source Han Sans;
      font-weight: 500;
      color: #3D3834;
      font-size: 28rpx;
      line-height: 40rpx;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      line-clamp: 2;
      -webkit-box-orient: vertical;
      margin-bottom: 8rpx;
    }

    // 价格
    .item-price {
      font-family: Source Han Sans CN, Source Han Sans CN;
      font-weight: 700;
      font-size: 32rpx;
      color: #FF6927;
      line-height: 40rpx;
      margin-bottom: 4rpx;

    }

    // 价格包装器（活动福袋用）
    .item-price-wrapper {
      display: flex;
      align-items: center;
      gap: 12rpx;
      margin-bottom: 8rpx;

      .item-price {
        margin-bottom: 0;
      }

      .item-original-price {
        font-size: 24rpx;
        color: #B5825D;
        text-decoration: line-through;
        font-weight: 400;
      }
    }
    
    .price-wrapper-type2{
      margin-top: 80rpx;
    }

    // 时间
    .item-time {
      font-family: Source Han Sans CN, Source Han Sans CN;
      font-weight: 400;
      font-size: 24rpx;
      color: #A19F9D;
      line-height: 32rpx;
      margin-bottom: 4rpx;
    }

    // 进度条文本
    .item-progress {
      font-family: Source Han Sans CN, Source Han Sans CN;
      font-weight: 400;
      font-size: 24rpx;
      color: #A19F9D;
      line-height: 32rpx;

      .progress-highlight {
        color: #FF6927;
        font-weight: 400;
      }
    }

    // 标签
    .item-tags {
      display: flex;
      align-items: center;
      gap: 8rpx;

      .tag-icon {
        width: 76rpx;
        height: 32rpx;
      }
    }

    // 空状态
    .empty-state {
      width: 100%;
      padding: 100rpx 0;
      display: flex;
      align-items: center;
      justify-content: center;

      .empty-text {
        font-size: 28rpx;
        color: #B5825D;
      }
    }

    // 加载状态
    .loading-state {
      width: 100%;
      padding: 60rpx 0;
      display: flex;
      align-items: center;
      justify-content: center;

      .loading-text {
        font-size: 26rpx;
        color: #B5825D;
      }
    }
  }
}
</style>
