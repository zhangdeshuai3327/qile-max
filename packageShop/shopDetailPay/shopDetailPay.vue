<template>
	<view class="container">
		<Header backColor="##3D3834" titleColor='#3D3834' title="订单确认"></Header>
		
		<!-- <view v-if="!addressId" @click="checkAddress" class="box3 f-j-c">
			<view>暂无地址</view>
			<view><image style="width: 30rpx;height: 30rpx;" :src="$indexImg('img/k84.png')" mode=""></image></view>
		</view>
		
		<view v-else class="fahuopop4 f-j-c">
			<view>
				<view class="f-c mb20">
					<view>{{address.name}}</view>
					<view class="ml30">{{address.mobile}}</view>
				</view>
				<view>{{address.province}}{{address.county}}{{address.city}}{{address.address}}</view>
			</view>
			<view>
				<image :src="$indexImg('img/k90.png')" mode=""></image>
			</view>
		</view> -->
		
		<view class="box1">
			<view class="box1-1 f-c">
				<view class="image f-c">
					<image :src="detail.imgurl" mode=""></image>
				</view>
				<view class="title ml20">
					<view class="tex1 mt10">{{detail.title}}</view>
					<view class="tex2">品类:{{detail.cate_title}}</view>
					<view class="tex2 f-j-c">
						<view>数量:×{{detail.buy_num}}</view>
						<view class="price">¥ {{result.order_money}}</view>
					</view>
				</view>
			</view>
			<view @click="result.is_coupon == 1 ? openCoupon() : _A.toast('没有可用优惠卷')" class="box1-2 f-j-c">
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
		<view class="pay">
			<!-- #ifndef MP-WEIXIN -->
			<view @click="swichPay(payType == 10 || payType == 3 || payType == 1 ? 2 : 10)" class="pay1 f-j-c">
				<view class="f-c">
					<image class="image1" :src="$indexImg('img/k88.png')" mode=""></image>支付宝支付
				</view>
				<view class="f-c">
					<image class="image2" :src="$indexImg(payType == 2 ? 'img/k62.png' : 'img/k19.png')" mode=""></image>
				</view>
			</view>
			<view @click="swichPay(payType == 10 || payType == 2 || payType == 1 ? 3 : 10)" class="pay1 f-j-c">
				<view class="f-c">
					<image class="image1" :src="$indexImg('img/k87.png')" mode=""></image>微信支付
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
					<image class="image1" :src="$indexImg('img/k51.png')" mode=""></image>钻石抵扣￥{{result.use_yue}}(钻石：￥{{yue}})
				</view>
				<view class="f-c">
					<image class="image2" :src="$indexImg(is_stone ? 'img/k62.png' : 'img/k19.png')" mode=""></image>
				</view>
			</view>
			
		</view>
		<view class="title mt30 mb30 ml40" style="color: #3D3834;">购买须知</view>
		<scroll-view scroll-y="true" class="title" style="width: 690rpx;margin: 30rpx auto;height: 240rpx; color: #3D3834;">
			<u-parse :html="content" :show-with-animation="true"></u-parse>
		</scroll-view>
		<view @tap="$u.throttle(payment, 1000)" class="fixed fixedbto f-c-c">
			立即支付
		</view>
	</view>
</template>

<script>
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
				coupon_id:''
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
			
			this.$request({
				url: 'product_order_info',
				data: {
					product_id:option.id,
					buy_num:option.selnum,
					pay_type:this.payType,
					is_yue:this.is_stone?1:0,
					coupon_id:this.coupon_id
				},
				success: res => {
					this.detail = res.product
					this.result = res.result
					this.$set(this.detail,'selnum',1)
				}
			})
			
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
		methods: {
			openCoupon(){
				let that = this
				uni.navigateTo({
					url: '/pages/strangeMe/kajuan/kajuan?type=2',
					events: {
						someEvent: data => {
							that.coupon_id = data.id
							that.$request({
								url: 'product_order_info',
								data: {
									product_id:that.id,
									buy_num:that.buy_num,
									pay_type:that.payType,
									is_yue:that.is_stone?1:0,
									coupon_id:that.coupon_id
								},
								success: res => {
									that.detail = res.product
									that.result = res.result
									that.$set(that.detail,'selnum',1)
								}
							})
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
				let that = this
				 
				if(this.payType == 10 && !this.is_stone){
					uni.showToast({
						duration:3000,
						icon:'none',
						title:'请选择支付方式',
						success() {
							
						}
					})
					return;
				}
				
				this.$request({
					url: 'product_order_add',
					data: {
						product_id:this.id,
						buy_num:this.buy_num,
						pay_type:this.payType == 10 ? 0 : this.payType,
						is_yue:this.is_stone?1:0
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
			 }
		}
	}
</script>

<style lang="scss" scoped>
	@import 'index.scss';
</style>
