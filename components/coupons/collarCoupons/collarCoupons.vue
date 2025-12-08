<template>
	<view class="f-c-c">
		<uni-popup ref="lingCouponsPop" type="center">
			<view v-if="info"class="lingCoupon">
				<view>
					<scroll-view scroll-y="true" style="height: 500rpx;">
						<view class="list">
							<view v-for="(item,index) in info.coupon" class="item f-c">
								<view class="price"><text>{{item.money}}</text> 元</view>
								<view>
									<view class="mb30 title">{{item.title}}</view>
									<view class="title1">全场通用券，有效期至{{item.day}}</view>
								</view>
							</view>
						</view>
					</scroll-view>
				</view>
				<view v-if="info.type == 0" @tap="$u.throttle(revise, 1000)" class="btn f-c-c">
					立即领取
				</view>
				<view v-if="info.type == 1" @tap="_A.go('pages/strangeMe/kajuan/kajuan')" class="btn1 f-c-c">
					已领取，去查看 <image style="width: 30rpx;height: 30rpx;" :src="$indexImg1('img/k187.png')" mode=""></image>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	export default{
		data(){
			return{
				info:''
			}
		},
		onReady() {
			
		},
		methods:{
			revise(){
				let _this = this
				this.$request({
					url:'receive_coupon',
					data: {},
					success: res => {
						uni.showToast({
							icon:'none',
							title:'领取成功',
							success() {
								_this.$request({
									url: `receive_coupon_newIndex`,
									data: {},
									success: res => {
										_this.info = res
									}
								})
							}
						})
					}
				})
			},
			open(res){
				this.$request({
					url: `receive_coupon_newIndex`,
					data: {},
					success: res => {
						this.info = res
						this.$refs.lingCouponsPop.open()
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.lingCoupon{
		padding-top: 160rpx;
		width: 690rpx;
		height: 900rpx;
		background: url($indexImg + 'img/k59.png') no-repeat 0 0 / 100% 100%;
	
		.item{
			width: 586rpx;
			margin: 20rpx auto;
			height: 168rpx;
			background: #FFE5A0;
			border-radius: 22rpx 22rpx 22rpx 22rpx;
			border: 4rpx solid #D9AA88;
			
			.title{
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 700;
				font-size: 32rpx;
				color: #460921;
				line-height: 48rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
			}
			
			.title1{
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 400;
				font-size: 24rpx;
				color: #666666;
				line-height: 36rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
			}
			
			.price{
				width: 160rpx;
				text-align: center;
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 700;
				font-size: 40rpx;
				color: #B65E1E;
				line-height: 72rpx;
				font-style: normal;
				text-transform: none;
				
				text{
					font-size: 52rpx;
				}
			}
		}
		
		.btn{
			width: 592rpx;
			margin: 55rpx auto;
			height: 92rpx;
			background: #FFE5A7;
			border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
			border: 4rpx solid #965538;
			
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 36rpx;
			color: #894B32;
			line-height: 54rpx;
			text-align: center;
			font-style: normal;
			text-transform: none;
		}
		
		.btn1{
			width: 592rpx;
			margin: 55rpx auto;
			height: 92rpx;
			background: #EEEEEE;
			border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
			border: 4rpx solid #CCCCCC;
			
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 36rpx;
			color: #999999;
		}
	}
</style>