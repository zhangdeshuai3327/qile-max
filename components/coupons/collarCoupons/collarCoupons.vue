<template>
	<view class="f-c-c">
		<uni-popup ref="lingCouponsPop" type="center">
			<view v-if="info" class="lingCoupon">
				<view>
					<scroll-view scroll-y="true" style="height: 500rpx;">
						<view class="list">
							<view v-for="(item, index) in info.coupon" class="item f-c">
								<view class="price">¥<text>{{ parseInt(item.money) }}</text></view>
								<view class="card-right">
									<view class="mb10 title">{{ item.title }}</view>
									<view class="title1">全场通用券，有效期至{{ item.day }}</view>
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
export default {
	data() {
		return {
			info: ''
		}
	},
	onReady() {

	},
	methods: {
		revise() {
			let _this = this
			this.$request({
				url: 'receive_coupon',
				data: {},
				success: res => {
					uni.showToast({
						icon: 'none',
						title: '领取成功',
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
		open(res) {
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
.lingCoupon {
	padding-top: 160rpx;
	width: 690rpx;
	height: 900rpx;
	background: url($indexImg + 'img/every-day-bg.png') no-repeat 0 0 / 100% 100%;

	.list {
		margin-top: 100rpx;
	}

	.item {
		width: 600rpx;
		margin: 20rpx auto;
		height: 168rpx;
		background: url($indexImg + 'img/card-bg.png') no-repeat 0 0 / 100% 100%;
		border-radius: 22rpx 22rpx 22rpx 22rpx;

		.card-right {
			margin-left: 40rpx;
		}

		.title {
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 500;
			font-size: 36rpx;
			color: #3D3834;
			text-align: left;
			font-style: normal;
			text-transform: none;
		}

		.title1 {
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 400;
			font-size: 24rpx;
			color: #A19F9D;
			text-align: left;
			font-style: normal;
			text-transform: none;
		}

		.price {
			width: 160rpx;
			text-align: center;
			font-family: D-DIN, D-DIN;
			font-weight: 700;
			font-size: 36rpx;
			color: #FF6927;
			font-style: normal;
			text-transform: none;

			text {
				font-size: 72rpx;
				margin-left:4rpx;
			}
		}
	}

	.btn {
		width: 600rpx;
		height: 88rpx;
		background: linear-gradient(90deg, #FFC947 0%, #FF7029 100%);
		border-radius: 250px 250px 250px 250px;
		margin: 120rpx auto 0 auto;
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 400;
		font-size: 18px;
		color: #FFFFFF;
		line-height: 88rpx;
		text-align: center;
		font-style: normal;
		text-transform: none;
	}

	.btn1 {
		width: 600rpx;
		height: 88rpx;
		border-radius: 250px 250px 250px 250px;
		margin: 120rpx auto 0 auto;
		background: #EEEEEE;
		border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
		border: 1rpx solid #CCCCCC;
		text-align: center;
		line-height: 88rpx;
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 400;
		font-size: 36rpx;
		color: #999999;
	}
}
</style>