<template>
  <view class="container">
    <mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
      :up="upOption">
      <Header backColor="#3D3834" titleColor="#3D3834" title="许愿材料"></Header>

      <view class="search f-j-c">
        <view class="f-c ml20">
          <image style="width: 40rpx; height: 40rpx; margin-right: 20rpx" :src="$indexImg('img/icon-search.png')"
            mode=""></image>
          <input type="text" placeholder="搜索热门商品" />
        </view>
        <view class="btn f-c-c">搜索</view>
      </view>

      <view class="title">已选 <text>{{ selectType || 0 }}</text> 种
        <text>{{ selectNum || 0 }}</text> 个
      </view>

      <view class="check-xuyuan-cang-wrap" v-if="list">
        <WarehouseCangList :list="list" mode="xuyuan" @minus="jian" @plus="jia" />
      </view>
    </mescroll-body>

    <view class="indexBottom fixed f-j-c z-8">
      <view @click="quanxuan" class="f-c-c">
        <image style="width: 35rpx; height: 35rpx" class="mr10"
          :src="$indexImg(total_1 ? 'img/k31.png' : 'img/k30.png')" mode=""></image>
        <text style="font-family: Source Han Sans, Source Han Sans;
font-weight: 400;
font-size: 28rpx;
color: #A19F9D;">全选</text>
      </view>
      <view class="btn f-c-c" @click="submitSend">确定</view>
    </view>
  </view>
</template>

<script>
import WarehouseCangList from "@/components/warehouse-cang-list/WarehouseCangList.vue";

export default {
  components: {
    WarehouseCangList,
  },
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
        /* 与盒库「赏品-待发货」一致，避免 is_ys:3 导致 is_wish 全量拦截；预售仅针对商城商品 */
        data: { type: 1, is_ys: 3, page: page.num },
        success: (res) => {
          const raw = (res.list && res.list.data) ? res.list.data : [];
          const total =
            res.list && res.list.total_number != null
              ? res.list.total_number
              : raw.length;
          if (page.num == 1) {
            this.list = raw.map((v) => {
              this.$set(v, "buy_num", 0);
              this.selectList.forEach((i) => {
                if (v.id == i.id) {
                  this.$set(v, "count", v.count - i.buy_num);
                }
              });
              return v;
            });
          } else {
            raw.forEach((v) => {
              this.$set(v, "buy_num", 0);
              this.selectList.forEach((i) => {
                if (v.id == i.id) {
                  this.$set(v, "count", v.count - i.buy_num);
                }
              });
            });
            this.list.push(...raw);
          }
          this.mescroll.endBySize(raw.length, total);
        },
        fail: () => {
          if (page.num === 1) this.list = [];
          this.mescroll.endBySize(0, 0);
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
    listIndex(item) {
      const i = this.list.indexOf(item);
      if (i !== -1) return i;
      const id = item && item.id;
      if (id == null) return -1;
      return this.list.findIndex((row) => row.id === id);
    },
    jian(item) {
      const i = this.listIndex(item);
      if (i === -1) return;
      if (item.buy_num == 0) {
        return;
      } else {
        item.buy_num = item.buy_num - 1;
        this.$set(this.list[i], "buy_num", item.buy_num);
        this.changeTypeMap(item);
      }
    },
    /** warehouse2 返回 item.is_wish 为真时不可作为许愿材料（加号 / 全选均拦截） */
    isWishBlocked(item) {
      const w = item && item.is_wish;
      return w === true || w === 1 || w === "1";
    },
    jia(item) {
      console.log('jia item ', item )
      const i = this.listIndex(item);
      if (i === -1) return;
      // if (this.isWishBlocked(item)) {
      //   this._A.toast(
      //     "不能添加\n此商品不可作为许愿材料",
      //     "none",
      //     null,
      //     3000
      //   );
      //   return;
      // }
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
          if (!this.isWishBlocked(v)) {
            v.buy_num = v.count;
          }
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