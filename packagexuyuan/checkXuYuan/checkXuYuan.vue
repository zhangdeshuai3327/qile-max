<template>
  <view class="container">
    <mescroll-body
      ref="mescrollRef"
      @init="mescrollInit"
      @down="downCallback"
      @up="init"
      :down="downOption"
      :up="upOption"
    >
      <Header
        backColor="#3D3834"
        titleColor="#3D3834"
        title="许愿材料"
      ></Header>

      <view class="search f-j-c">
        <view class="f-c ml20">
          <image
            style="width: 40rpx; height: 40rpx; margin-right: 20rpx"
            :src="$indexImg('img/icon-search.png')"
            mode=""
          ></image>
          <input type="text" placeholder="搜索热门商品" />
        </view>
        <view class="btn f-c-c">搜索</view>
      </view>

      <view class="title"
        >已选 <text>{{ selectType || 0 }}</text> 种
        <text>{{ selectNum || 0 }}</text> 个</view
      >

      <view class="cang-list" v-if="list">
        <view v-for="(item, index) in list" class="cang-item mb40">
          <view class="relative">
            <image :src="item.imgurl" mode=""></image>
            <image
              :src="$indexImg('img/k23.png')"
              class="absolute suo"
              mode=""
            ></image>
            <image
              v-if="item.order_type == 2"
              :class="item.shang_id >= 14 ? 'image5' : 'image4'"
              class="absolute"
              :src="$indexImg('img/w' + item.shang_id + '.png')"
              mode=""
            ></image>
            <image
              v-if="item.order_type == 3"
              class="image3 absolute"
              :src="$indexImg('img/p' + item.shang_id + '.png')"
              mode=""
            ></image>
            <view class="absolute back">x{{ item.count }}</view>
          </view>
          <view class="omit">
            {{ item.title }}
          </view>
          <view class="omit price mt10">
            ￥{{ Number(item.out_money).toFixed(2) }}
          </view>
          <view class="bottom-box f-j-c">
            <view @click="jian(item, index)" class="minus-btn">-</view>
            <view class="quantity-display">{{ item.buy_num }}</view>
            <view @click="jia(item, index)" class="plus-btn">+</view>
          </view>
        </view>
      </view>
    </mescroll-body>

    <view class="indexBottom fixed f-j-c z-8">
      <view @click="quanxuan" class="f-c-c">
        <image
          style="width: 35rpx; height: 35rpx"
          class="mr10"
          :src="$indexImg(total_1 ? 'img/k31.png' : 'img/k30.png')"
          mode=""
        ></image>
        <text style="font-family: Source Han Sans, Source Han Sans;
font-weight: 400;
font-size: 28rpx;
color: #A19F9D;">全选</text></view
      >
      <view class="btn f-c-c" @click="submitSend">确定</view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      list: [],
      total_1: false,
      selectList: [],
      selectTypeMap: {},
    };
  },
  computed: {
    selectNum() {
      let num = 0;

      if (this.list) {
        this.list.forEach((v) => {
          num = Number(v.buy_num) + Number(num);
        });
      }

      return num;
    },
    selectType() {
      const set = new Set();
      this.list.forEach((v) => {
        if (v.buy_num > 0 && v.order_type != null) {
          set.add(v.order_type);
        }
      });
      return set.size;
    },
  },
  onLoad(option) {
    if (option.list) {
      this.selectList = JSON.parse(option.list);
    }
  },
  methods: {
    init(page) {
      this.$request({
        url: "warehouse2",
        data: { is_ys: 3, page: page.num },
        success: (res) => {
          if (page.num == 1) {
            this.list = (res.list.data || []).map((v) => {
              this.$set(v, "buy_num", 0);
              this.selectList.forEach((i) => {
                if (v.id == i.id) {
                  this.$set(v, "count", v.count - i.buy_num);
                }
              });
              return v;
            });
          } else {
            const newList = res.list.data || [];
            newList.forEach((v) => {
              this.$set(v, "buy_num", 0);
              this.selectList.forEach((i) => {
                if (v.id == i.id) {
                  this.$set(v, "count", v.count - i.buy_num);
                }
              });
            });
            this.list.push(...newList);
          }
        },
      });
    },
    changeTypeMap(item) {
      if (item.order_type != null) {
        if (item.buy_num > 0) {
          this.$set(this.selectTypeMap, item.id, item.order_type);
        } else {
          this.$delete(this.selectTypeMap, item.id);
        }
      }
    },
    jian(item, i) {
      if (item.buy_num == 0) {
        return;
      } else {
        item.buy_num = item.buy_num - 1;
        this.$set(this.list[i], "buy_num", item.buy_num);
        this.changeTypeMap(item);
      }
    },
    jia(item, i) {
      if (item.buy_num == item.count) {
        return;
      } else {
        item.buy_num = item.buy_num + 1;
        this.$set(this.list[i], "buy_num", item.buy_num);
        this.changeTypeMap(item);
      }
    },
    submitSend() {
      let arr = [];
      this.list.forEach((v) => {
        if (v.buy_num > 0) {
          arr.push(v);
        }
      });
      const eventChannel = this.getOpenerEventChannel();
      eventChannel.emit("someEvent", arr);
      uni.navigateBack();
    },
    quanxuan() {
      this.total_1 = !this.total_1;

      if (this.total_1) {
        this.list.forEach((v) => {
          v.buy_num = v.count;
        });
      } else {
        this.list.forEach((v) => {
          v.buy_num = 0;
        });
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import "checkXuYuan.scss";
</style>