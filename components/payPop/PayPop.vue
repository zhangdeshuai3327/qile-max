<template>
	<view>
		<uni-popup ref="payPop" type="bottom" @change="change">
			<view v-if="orderDetail" class="pay relative">
				<view class="top1">
					
				</view>
				<view class="pay1 f-j-c">
					<view class="close"></view>
					<view class="title">
						<image class="wh100" :src="$indexImg('img/k50.png')" mode=""></image>
					</view>
					<view @click="$refs.payPop.close()" class="close f-c-c">
						<image :src="$indexImg('img/k49.png')" mode=""></image>
					</view>
				</view>
				<view class="pay2">
					<view class="f-j-c">
						<view>订单原价</view>
						<view>￥{{orderDetail.result.order_money || 0}}</view>
					</view>
					<view class="f-j-c">
						<view>购买数量</view>
						<view>x{{num || 0}}</view>
					</view>
					<view @click="orderDetail.result.is_coupon == 1 ? openCoupon() : _A.toast('没有可用优惠卷')" class="f-j-c">
						<view>使用优惠劵</view>
						<view v-if="orderDetail.result.coupon_id">￥{{orderDetail.result.coupon_money}}</view>
						<view style="color: #999999;" class="f-c" v-else>选择优惠劵 <image style="width: 32rpx;height: 32rpx;margin-bottom: 1rpx;" :src="$indexImg('img/k166.png')" mode=""></image> </view>
					</view>
					<view v-if="orderDetail.goods.discount > 0 && is_new == 1" class="f-j-c">
						<view>新人优惠</view>
						<view>￥{{orderDetail.result.discount_money || 0}}</view>
					</view>
					<view class="f-j-c">
						<view class="f-c">
							<view>实际支付</view>
							<view v-if="orderDetail.goods.discount > 0 && is_new == 1" class="new f-c-c ml10">
								新人{{orderDetail.goods.discount}}折
							</view>
						</view>
						<view style="color: rgba(255, 105, 39, 1);">￥{{orderDetail.result.total2 || 0}}</view>
					</view>
				</view>
				<view class="pay3">
					<view>选择支付方式</view>
					
					<!-- #ifdef MP-WEIXIN -->
					<view @click="swichPay(pay_type == 0 || pay_type == 3 || pay_type == 2 ? 1 : 0)" class="f-j-c mt30">
						<view class="f-c-c">
							<view class="tubiao f-c">
								<image :src="$indexImg('img/k87.png')" mode=""></image>
							</view>
							<view class="ml10">微信支付</view>
						</view>
						<view class="check f-c">
							<image :src="$indexImg(pay_type == 1 ? 'img/k31.png' : 'img/k30.png')" mode=""></image>
						</view>
					</view>
					<!-- #endif -->
					
					<!-- #ifndef MP-WEIXIN -->
					<view @click="swichPay(pay_type == 0 || pay_type == 1 || pay_type == 2 ? 3 : 0)" class="f-j-c mt30">
						<view class="f-c-c">
							<view class="tubiao f-c">
								<image :src="$indexImg('img/k87.png')" mode=""></image>
							</view>
							<view class="ml10">微信支付</view>
						</view>
						<view class="check f-c">
							<image :src="$indexImg(pay_type == 3 ? 'img/k31.png' : 'img/k30.png')" mode=""></image>
						</view>
					</view>
					
					<view @click="swichPay(pay_type == 0 || pay_type == 1 || pay_type == 3 ? 2 : 0)" class="f-j-c mt30">
						<view class="f-c-c">
							<view class="tubiao f-c">
								<image :src="$indexImg('img/k88.png')" mode=""></image>
							</view>
							<view class="ml10">支付宝支付</view>
						</view>
						<view class="check f-c">
							<image :src="$indexImg(pay_type == 2 ? 'img/k31.png' : 'img/k30.png')" mode=""></image>
						</view>
					</view>
					<!-- #endif -->
					
					<view @click="is_yue = is_yue == 0 ? 1 : 0" class="f-j-c mt30">
						<view class="f-c-c">
							<view class="tubiao f-c">
								<image :src="$indexImg('img/k51.png')" mode=""></image>
							</view>
							<view class="ml10 f-c">钻石抵扣：￥{{orderDetail.result.use_yue / 10}} ( 剩余钻石：{{yue}} )
							 
							 <!-- #ifndef MP-WEIXIN -->
							 <view @click="_A.go('pages/strangeMe/chongzhi/chongzhi')" class="chongbtn f-c-c ml10">充值</view> 
							 <!-- #endif -->
							 
							 </view>
						</view>
						<view class="check f-c">
							<image :src="$indexImg(is_yue == 1 ? 'img/k31.png' : 'img/k30.png')" mode=""></image>
						</view>
					</view>
				</view>
				<view class="pay4 f-c mt20">
					<view @click="ischeck = !ischeck" class="f-c-c">
						<image style="width: 35rpx;height: 35rpx;" :src="$indexImg(ischeck ? 'img/k62.png' : 'img/k30.png')" mode=""></image>
					</view>
					<view class="ml20">我已满18周岁，已阅读并同意 <text style="color:  rgba(255, 105, 39, 1);" @click="_A.go('packageRule/battle/battle?id=1&title=用户协议')">《用户协议》</text> </view>
				</view>
				<view class="rule">
					<scroll-view class="rule-inner" scroll-y>
						<u-parse :html="content" :show-with-animation="true"></u-parse>
					</scroll-view>
				</view>
				
				<view class="btn" @tap="$u.throttle(payment, 1000)">
					确定支付
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	export default {
		name:"PayPop",
		props:['title','order','goods_id','pay','floor','xiang','w_id'],
		data() {
			return {
				is_new:1,
				ischeck:false,
				num:0,
				yue:0,
				is_yue:1,
				orderDetail:'',
				coupon_id:'',
				pay_type:1,
				content:'',
				platform:1
			};
		},
		created() {
			let _this = this
			
			uni.getSystemInfo({
			  success: function(res) {
			    const uniPlatform = uni.getSystemInfoSync().uniPlatform;
			
			    if (uniPlatform === 'mp-weixin') {
			      console.log('在微信小程序中');
					_this.platform = 1;
					_this.pay_type = 1
			     
			    } else {
					if (res.platform === 'android') {
					  _this.platform = 2; // 微信小程序 + Android 手机
					  _this.pay_type = 3
					} else if (res.platform === 'ios') {
					  _this.platform = 3; // 微信小程序 + iPhone
					  _this.pay_type = 2
					}
			      console.log('不在微信小程序中');
			    }
			  }
			});
		},
		methods:{
			change(e){
				if(e.show == false){
					this.coupon_id = ''
				}
			},
			openCoupon(){
				let that = this
				uni.navigateTo({
					url: '/packageMe/kajuan/kajuan?type=2',
					events: {
						someEvent: data => {
							this.coupon_id = data.id
							this.orderPay()
						}
					}
				})
			},
			
			swichPay(i){
				console.log(i)
				this.pay_type = i
			},
			
			open(num) {
				this.num = num
				this.$refs.payPop.open()
				this.orderPay()
			},
			
			orderPay(){
				
				this.$request({
					url: `danye`,
					data: {
						type:4
					},
					success: res => {
						this.content = res.content
					},
					error: err => {
						this.coupon_id = ''
					}
				})
				
				this.$request({
					url:'user',
					data: {},
					success: res => {
						this.yue = res.userinfo.yue
						this.is_new = res.userinfo.is_new
					}
				})
				
				
				this.$request({
					url:this.order,
					data: {
						buy_num:this.num,
						goods_id:this.goods_id,
						coupon_id:this.coupon_id,
						is_yue:this.is_yue,
						barrier_num:this.floor,
						num:this.xiang,
						w_id:this.w_id
					},
					success: res => {
						this.orderDetail = res
					},error:res => {
						this.coupon_id = ''
						this.$refs.payPop.close()
						this.$emit('payError',res)
					}
				})
			},
			
			payment(){
				if(!this.ischeck){
					this._A.toast('请先同意协议')
					return
				}
				
				this.$request({
					url:this.pay,
					data: {
						buy_num:this.num,
						goods_id:this.goods_id,
						coupon_id:this.coupon_id,
						is_yue:this.is_yue,
						pay_type:this.pay_type,
						barrier_num:this.floor,
						num:this.xiang,
						w_id:this.w_id
					},
					success: res => {
						this.$emit('paySuccress',res)
						this.$refs.payPop.close()
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	@import 'pay.scss';

</style>