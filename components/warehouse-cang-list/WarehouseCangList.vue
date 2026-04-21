<template>
  <view class="warehouse-cang-list">
    <view
      v-for="(item, index) in list"
      :key="itemKey(item, index)"
      :class="rowClass"
    >
      <!-- 仓库页 -->
      <template v-if="mode === 'warehouse'">
        <view class="relative">
          <image :src="item.imgurl" mode=""></image>
          <image
            class="absolute is_available"
            v-if="item.is_available"
            src="/static/images/is_available.png"
            mode=""
          ></image>
          <view
            v-if="warehouseKind == 2 && ysTail(item.is_available) > 0"
            class="ys-badge"
            >待支付尾款</view
          >
          <image
            :src="$indexImg(item.is_lock == 1 ? 'img/k24.png' : 'img/k23.png')"
            class="absolute suo"
            mode=""
          ></image>
          <image
            v-if="warehouseKind == 1 && item.order_type == 2"
            :class="item.shang_id >= 14 ? 'image5' : 'image4'"
            class="absolute"
            :src="$indexImg('img/w' + item.shang_id + '.png')"
            mode=""
          ></image>
          <image
            v-if="warehouseKind == 1 && item.order_type == 3"
            class="image3 absolute"
            :src="$indexImg('img/p' + item.shang_id + '.png')"
            mode=""
          ></image>
          <view class="absolute back">x{{ item.count }}</view>
        </view>
        <view class="omit cang-title">
          {{ item.title }}
        </view>
        <template v-if="warehouseKind == 1">
          <view class="omit price mt10">
            ￥{{ Number(warehouseUnitPrice(item)).toFixed(2) }}
          </view>
        </template>
        <template v-else>
          <view class="ys-money">
            <view class="ys-money-row ys-deposit-text omit"
              >已支付定金 <text>¥{{ ysDepositText(item) }}</text></view
            >
            <view class="ys-money-row ys-deposit-text omit">
              需支付尾款
              <text class="ys-tail-text">¥{{ item.tail_price }}</text></view
            >
          </view>
        </template>
      </template>

      <!-- 许愿选材料 -->
      <template v-else>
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
        <view class="omit cang-title">
          {{ item.title }}
        </view>
        <view class="omit price mt10">
          ￥{{ Number(item.out_money).toFixed(2) }}
        </view>
      </template>

      <view class="bottom-box f-j-c">
        <!-- 微信端用 data-index + dataset 取行号，避免 @tap="fn(item/index)" 参数丢失 -->
        <view
          :data-index="index"
          @tap.stop="emitMinus"
          class="minus-btn"
          >-</view
        >
        <view class="quantity-display">{{ item.buy_num }}</view>
        <view
          :data-index="index"
          @tap.stop="emitPlus"
          class="plus-btn"
          >+</view
        >
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: "WarehouseCangList",
  props: {
    list: {
      type: Array,
      default() {
        return [];
      },
    },
    /** warehouse：与 strangeWarehouse 一致；xuyuan：许愿材料页 */
    mode: {
      type: String,
      default: "warehouse",
      validator: (v) => ["warehouse", "xuyuan"].indexOf(v) !== -1,
    },
    /** 仅 mode=warehouse：1 待发货 2 预售，对应原 current1 */
    warehouseKind: {
      type: Number,
      default: 1,
    },
    /**
     * 与 `pages/strangeWarehouse/strangeWarehouse` 的 WAREHOUSE_SOURCE_TYPE 一致。
     * 许愿(7) 待发货与保险柜 `safe.vue` 一致展示 out_money，避免与 price 混用。
     */
    warehouseSourceType: {
      type: Number,
      default: 0,
    },
  },
  computed: {
    rowClass() {
      const base = ["cang-item", "mb40"];
      if (this.mode === "warehouse" && this.warehouseKind == 2) {
        base.push("cang-item--ys");
      }
      return base;
    },
  },
  methods: {
    itemKey(item, index) {
      const id = item.goodslist_id != null ? item.goodslist_id : item.id;
      return id + "-" + index;
    },
    rowIndexFromTap(e) {
      if (!e) return -1;
      const ds =
        e.currentTarget && e.currentTarget.dataset
          ? e.currentTarget.dataset
          : e.target && e.target.dataset
            ? e.target.dataset
            : null;
      if (!ds) return -1;
      const raw = ds.index !== undefined ? ds.index : ds.idx;
      if (raw === undefined || raw === "") return -1;
      const n = Number(raw);
      return isNaN(n) ? -1 : n;
    },
    emitMinus(e) {
      const idx = this.rowIndexFromTap(e);
      if (idx < 0) return;
      const item = this.list[idx];
      if (item == null) return;
      this.$emit("minus", item);
    },
    emitPlus(e) {
      const idx = this.rowIndexFromTap(e);
      if (idx < 0) return;
      const item = this.list[idx];
      if (item == null) return;
      this.$emit("plus", item);
    },
    ysTail(item) {
      if (item == null) return 0;
      if (item.old_price != null && item.old_price !== "")
        return Number(item.old_price);
      if (item.tail_money != null && item.tail_money !== "")
        return Number(item.tail_money);
      if (item.weikuan_money != null && item.weikuan_money !== "")
        return Number(item.weikuan_money);
      if (item.balance_money != null && item.balance_money !== "")
        return Number(item.balance_money);
      return 0;
    },
    ysDeposit(item) {
      if (item == null) return 0;
      if (item.deposit != null && item.deposit !== "") return Number(item.deposit);
      if (item.paid_deposit != null && item.paid_deposit !== "")
        return Number(item.paid_deposit);
      return 0;
    },
    ysDepositText(item) {
      return this.ysDeposit(item).toFixed(2);
    },
    /** 盒柜列表单价：许愿待发货与保险柜、send/safe 侧统一用 out_money */
    warehouseUnitPrice(item) {
      if (item == null) return 0;
      if (
        this.mode === "warehouse" &&
        this.warehouseKind === 1 &&
        this.warehouseSourceType === 7
      ) {
        const o = item.out_money;
        if (o != null && o !== "") return Number(o);
      }
      return Number(item.price);
    },
  },
};
</script>

<style lang="scss" scoped>
@import "./warehouse-cang-list.scss";
</style>
