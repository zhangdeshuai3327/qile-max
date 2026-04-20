<!--
 * @Author: dreamworks.cnn@gmail.com
 * @Date: 2026-02-04 20:52:06
 * @LastEditors: dreamworks.cnn@gmail.com
 * @LastEditTime: 2026-03-29 13:54:23
 * @FilePath: /qile/packageShop/shopDetailPay/shopDetailPay.vue
 * @Description: 
 * 
 * Copyright (c) 2026 by ${git_name_email}, All Rights Reserved. 
-->
<template>
	<view class="container">
		<Header backColor="##3D3834" titleColor='#3D3834' :title="is_ys == 1 ? '付定金' : '订单确认'"></Header>
		
		<!-- 预售提示条 -->
		<view v-if="is_ys == 1" class="ys-notice f-c">
			<image class="ys-notice-icon" src="/static/images/ys.png" mode=""></image>
			<view class="ys-notice-text">
				<view class="ys-notice-main">定金不可退！收货地址将在补尾款时填写</view>
				<view class="ys-notice-sub">尾款提醒</view>
			</view>
		</view>
		
		<view class="box1">
			<view class="box1-1 f-c">
				<view class="image f-c">
					<image :src="detail.imgurl" mode=""></image>
				</view>
				<view class="title ml20">
					<view class="tex1 mt10">{{detail.title}}</view>
					<view v-if="is_ys != 1" class="tex2">品类:{{detail.cate_title}}</view>
					<view v-if="is_ys != 1" class="tex2 f-j-c">
						<view>数量:×{{detail.buy_num}}</view>
						<view class="price">¥ {{result.order_money}}</view>
					</view>
					<view v-if="is_ys == 1" class="price mt10">¥{{detail.price}}</view>
				</view>
			</view>
			
			<!-- 预售：价格明细 -->
			<view v-if="is_ys == 1" class="box1-detail f-j-c">
				<view class="box1-detail-label">价格明细</view>
				<view class="box1-detail-value">定金¥{{ detail.deposit }} 尾款¥{{ detail.tail_price }}</view>
			</view>
			
			<!-- 预售兑换数量 -->
			<view v-if="is_ys == 1" class="box1-num f-j-c">
				<view class="box1-num-label">兑换数量</view>
				<view class="box1-num-ctrl f-c">
					<view class="num-btn f-c-c" @click="changeNum(-1)">-</view>
					<view class="num-val">{{buy_num_count}}</view>
					<view class="num-btn f-c-c" @click="changeNum(1)">+</view>
				</view>
			</view>
			
			<!-- 预售合计：应付定金、优惠券、实付（钻石抵扣后） -->
			<view v-if="is_ys == 1" class="box1-total ys-order-total">
				<view class="ys-order-total-row f-j-c">
					<view class="box1-total-label">合计</view>
					<view class="ys-order-total-right">
						<view class="ys-order-deposit-line">
							<text class="ys-order-deposit-label">应付定金</text>
							<text class="ys-order-deposit-num">¥{{ ysOrderMoney }}</text>
						</view>
						<view @click="handleSelectCoupon" class="ys-order-coupon-line f-c">
							<template v-if="ysHasCoupon">
								<text class="ys-order-coupon-title omit">{{ result.coupon_title }}</text>
								<text class="ys-order-coupon-discount">-¥{{ result.coupon_money }}</text>
							</template>
							<template v-else>
								<text class="box1-total-coupon">选择优惠券</text>
							</template>
							<image class="ys-order-coupon-arrow" :src="$indexImg('img/k84.png')" mode="" />
						</view>
						<view v-if="ysShowRealPay" class="ys-order-real-line">
							<text class="ys-order-real-label">实付</text>
							<text class="ys-order-real-num">¥{{ ysDeductPrice }}</text>
						</view>
					</view>
				</view>
			</view>
			
			<!-- 普通模式优惠券 -->
			<view v-if="is_ys != 1" @click="handleSelectCoupon" class="box1-2 f-j-c">
				<view>优惠劵</view>
				<view v-if="result.coupon_id == 0">
					暂无选择 <image :src="$indexImg('img/k84.png')" mode=""></image>
				</view>
				<view v-else>
					{{result.coupon_title}} 优惠￥{{result.coupon_money}}
				</view>
			</view>
		</view>
		
		<view class="title mt30 mb30 ml40">支付方式</view>
		<view class="pay" :style="is_ys == 1 ? 'height:auto;' : ''">
			<!-- #ifndef MP-WEIXIN -->
			<view @click="swichPay(payType == 10 || payType == 3 || payType == 1 ? 2 : 10)" class="pay1 f-j-c">
				<view class="f-c">
					<image class="image1" :src="$indexImg('img/k87.png')" mode=""></image>微信支付
				</view>
				<view class="f-c">
					<image class="image2" :src="$indexImg(payType == 2 ? 'img/k62.png' : 'img/k19.png')" mode=""></image>
				</view>
			</view>
			<view @click="swichPay(payType == 10 || payType == 2 || payType == 1 ? 3 : 10)" class="pay1 f-j-c">
				<view class="f-c">
					<image class="image1" :src="$indexImg('img/k88.png')" mode=""></image>支付宝支付
				</view>
				<view class="f-c">
					<image class="image2" :src="$indexImg(payType == 3 ? 'img/k62.png' : 'img/k19.png')" mode=""></image>
				</view>
			</view>
			<!-- #endif -->
			
			<!-- #ifdef MP-WEIXIN -->
			<view @click="swichPay(payType == 10 || payType == 3 || payType == 2 ? 1 : 10)" class="pay1 f-j-c">
				<view class="f-c">
					<image class="image1" :src="$indexImg('img/k87.png')" mode=""></image>微信支付
				</view>
				<view class="f-c">
					<image class="image2" :src="$indexImg(payType == 1 ? 'img/k62.png' : 'img/k19.png')" mode=""></image>
				</view>
			</view>
			<!-- #endif -->
			
			<view @click="is_stone = !is_stone" class="pay1 f-j-c">
				<view class="f-c">
					<image class="image1" :src="$indexImg('img/k51.png')" mode=""></image>
					<text class="charge-text">钻石抵扣￥{{result.use_yue}}(钻石：￥{{yue}})</text>
					<view v-if="is_ys == 1" class="charge-btn">充值</view>
				</view>
				<view class="f-c">
					<image class="image2" :src="$indexImg(is_stone ? 'img/k62.png' : 'img/k19.png')" mode=""></image>
				</view>
			</view>
		</view>
		
		<view v-if="is_ys != 1" class="title mt30 mb30 ml40" style="color: #3D3834;">购买须知</view>
		<scroll-view v-if="is_ys != 1" scroll-y="true" class="title" style="width: 690rpx;margin: 30rpx auto;height: 240rpx; color: #3D3834;">
			<u-parse :html="content" :show-with-animation="true"></u-parse>
		</scroll-view>
		
		<!-- 预售协议复选框 -->
		<view v-if="is_ys == 1" class="ys-agree f-c" style="margin-top: 40rpx;">
			<view class="agree-radio f-c-c" @click="agreedProtocol = !agreedProtocol">
				<view v-if="agreedProtocol" class="agree-radio-inner"></view>
			</view>
			<view class="agree-text">预售支付协议&奇乐MAX平台用户服务协议</view>
		</view>
		
		<view @tap="$u.throttle(payment, 1000)" class="fixed fixedbto f-c-c">
			{{is_ys == 1 ? '确认' : '立即支付'}}
		</view>
		
		<!-- 预售协议弹窗 -->
		<view v-if="agreeVisible" class="ys-popup-mask f-c-c">
			<view class="ys-popup">
				<view class="ys-popup-clip f-c-c">
					<!---<image class="clip-icon" src="$indexImg('img/k51.png')" mode=""></image>-->
				</view>
				<!--<view class="ys-popup-title">我已阅读并同意</view>-->
				<view class="ys-popup-content">
					《预售支付协议&奇乐MAX平台用户服务协议》
				</view>
				<view class="ys-popup-btns f-c">
					<view class="ys-popup-btn cancel" @click="agreeVisible = false">我再想想</view>
					<view class="ys-popup-btn confirm" @click="confirmPay">同意并支付</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	/** 卡券页返回时兜底（eventChannel 偶发不触发时 onShow 读取） */
	const COUPON_PENDING_SHOP_ORDER_KEY = 'QILE_COUPON_SHOP_ORDER'

	export default {
		data() {
			return {
				detail:'',
				result:'',
				content:'',
				payType:1,
				addressId:false,
				address:'',
				is_stone:true,
				yue:'',
				id:'',
				buy_num:'',
				coupon_id:'',
				is_ys: 0,
				agreeVisible: false,
				agreedProtocol: false,
				buy_num_count: 1,
				deposit_price: 0
			}
		},
		computed: {
			originalPrice() {
				if (!this.result) return '0.00'
				const order = Number(this.result.order_money) || 0
				const coupon = Number(this.result.coupon_money) || 0
				return (order + coupon).toFixed(2)
			},
			tailMoney() {
				if (!this.result) return '0'
				const total = Number(this.result.order_money) || 0
				return (total - this.deposit_price).toFixed(0)
			},
			/** 预售合计区：接口 result 字段 */
			ysOrderMoney() {
				if (!this.result || typeof this.result !== 'object') return '0.00'
				const v = this.result.order_money
				return v != null && v !== '' ? v : '0.00'
			},
			ysDeductPrice() {
				if (!this.result || typeof this.result !== 'object') return ''
				const v = this.result.deduct_price
				return v != null && v !== '' ? String(v) : ''
			},
			ysHasCoupon() {
				if (!this.result || typeof this.result !== 'object') return false
				const id = this.result.coupon_id
				return id != null && id !== '' && Number(id) !== 0
			},
			ysShowRealPay() {
				const d = this.ysDeductPrice
				const o = this.ysOrderMoney
				if (!d) return false
				return String(d) !== String(o)
			}
		},
		watch: {
			buy_num_count() {
				if (this.is_ys !== 1) return
				if (this._skipBuyNumWatch) return
				if (!this.id) return
				this.fetchProductOrderInfo()
			}
		},
		onLoad(option) {
			let _this = this
			uni.getSystemInfo({
			  success: function (res) {
				console.log(res)
				if(res.platform == 'android'){
					_this.payType = 3
				}else if(res.platform == 'ios'){
					_this.payType = 2
				}else if(res.platform == 'devtools'){
					_this.payType = 1
				}
			  },
			  fail: function (err) {
			    console.error('获取设备信息失败：', err);
			  }
			});
			
			this.id = option.id
			this.buy_num = option.selnum
			this.is_ys = option.is_ys ? parseInt(option.is_ys) : 0
			this._skipBuyNumWatch = true
			this.buy_num_count = option.selnum ? parseInt(option.selnum) : 1
			this.deposit_price = option.deposit ? Number(option.deposit) : 0
			this.$nextTick(() => {
				this._skipBuyNumWatch = false
			})
			
			this.fetchProductOrderInfo()
			
			this.$request({
				url: `danye`,
				data: {
					type:4
				},
				success: res => {
					this.content = res.content2
				},
				error: err => {
					
				}
			})
			
			this.$request({
				url:'user',
				data: {},
				success: res => {
					
					console.log(res)
					
					this.yue = res.userinfo.yue
				}
			})
		},
		onShow() {
			try {
				const p = uni.getStorageSync(COUPON_PENDING_SHOP_ORDER_KEY)
				if (!p || p.id == null || p.id === '') return
				if (Date.now() - (p.t || 0) > 30000) {
					uni.removeStorageSync(COUPON_PENDING_SHOP_ORDER_KEY)
					return
				}
				uni.removeStorageSync(COUPON_PENDING_SHOP_ORDER_KEY)
				if (String(this.coupon_id) === String(p.id)) return
				this.coupon_id = p.id
				this.fetchProductOrderInfo()
			} catch (e) {}
		},
		methods: {
			fetchProductOrderInfo() {
				const buyNum = this.is_ys == 1 ? this.buy_num_count : this.buy_num
				this.$request({
					url: 'product_order_info',
					data: {
						product_id: this.id,
						buy_num: buyNum,
						pay_type: this.payType,
						is_yue: this.is_stone ? 1 : 0,
						coupon_id: this.coupon_id
					},
					success: res => {
						this.detail = res.product
						this.result = res.result
						this.$set(this.detail, 'selnum', 1)
					}
				})
			},
			handleSelectCoupon() {
				const r = this.result
				if (!r || typeof r !== 'object' || r.is_coupon != 1) {
					this._A.toast('没有可用优惠卷')
					return
				}
				this.openCoupon()
			},
			openCoupon() {
				const that = this
				uni.navigateTo({
					url: '/packageMe/kajuan/kajuan?type=2&from=product_order_pay',
					events: {
						someEvent: function (data) {
							const cid =
								data &&
								(data.id != null && data.id !== ''
									? data.id
									: data.coupon_id)
							if (cid == null || cid === '') return
							that.coupon_id = cid
							that.fetchProductOrderInfo()
						}
					}
				})
			},
			 swichPay(i){
				 this.payType = i
			 },
			 checkAddress(){
				 let that = this
				 uni.navigateTo({
				 	url: '/pages/strangeMe/address/address?type=2',
				 	events: {
				 		someEvent: data => {
							that.address = data
							that.addressId = true
				 		}
				 	}
				 })
			 },
		 payment(){
			if(this.payType == 10 && !this.is_stone){
				uni.showToast({
					duration:3000,
					icon:'none',
					title:'请选择支付方式',
				})
				return;
			}
			
			if(this.is_ys == 1){
				if(!this.agreedProtocol){
					uni.showToast({
						duration:2000,
						icon:'none',
						title:'请先勾选协议',
					})
					return;
				}
				this.agreeVisible = true
				return;
			}
			
			this.doPayment()
		 },
		 confirmPay(){
			this.agreeVisible = false
			this.doPayment()
		 },
			doPayment(){
			this.$request({
				url: 'product_order_add',
				data: {
					product_id:this.id,
					buy_num:this.is_ys == 1 ? this.buy_num_count : this.buy_num,
					pay_type:this.payType == 10 ? 0 : this.payType,
					is_yue:this.is_stone?1:0,
					coupon_id:this.coupon_id
				},
				success: res => {			
					uni.showToast({
						duration:3000,
						icon:'none',
						title:'购买成功',
						success() {
							setTimeout(()=>{
								uni.navigateBack()
							},1000)
						}
					})
				}
			})
		 },
		 changeNum(delta){
			const n = this.buy_num_count + delta
			if(n < 1) return
			this.buy_num_count = n
		 }
	}
}
</script>

<style lang="scss" scoped>
	@import 'index.scss';
</style>
