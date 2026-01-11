<template>
	<view class="f-c-c">
		<uni-popup ref="signPop" type="center">
			<view class="signpop">

				<!-- 成功动画效果 -->
				<view v-if="isSuccress" class="absolute f-c-c"
					style="top: 150rpx;left: 50%;transform: translateX(-50%);z-index: 100;">
					<image style="width: 614rpx;height: 580rpx;" :src="$indexImg('img/k105.png')" mode=""></image>
				</view>

				<!-- 签到奖励列表 -->
				<view class="reward-list">
					<view class="reward-item" v-for="(item, index) in info.sign_info" :key="index">
						<view class="sign-card" :class="{ 'is-signed': item.is_sign == 1 }">
							<!-- 奖励金额 -->
							<view class="reward-amount">
								<view>
								<text v-if="item.type == 1">{{ item.zuanshi || '0.1' }}</text>
								<text v-else class="price-text">¥{{ item.amount || '10' }}</text>

								<view v-if="index == 6" class="last-reward-text">
									<view v-if="item.type == 1" class="diamond-text">钻石</view>
									<view v-else class="coupon-text">优惠券</view>
								</view>
							</view>
								
							</view>
							<!-- 奖励图标区域 -->
							<view class="reward-icon-wrapper">
								<image v-if="item.type == 1" class="reward-icon" :src="$indexImg('img/k51.png')" mode="aspectFit">
								</image>
								<image v-else class="reward-icon coupon-icon" :src="$indexImg('img/k133.png')" mode="aspectFit"></image>
								<!-- 已签到标记 -->
								<image v-if="item.is_sign == 1" class="check-mark" :src="$indexImg('img/k62.png')" mode="aspectFit">
								</image>
							</view>
							

						</view>
						<!-- 天数标签在卡片外部底部 -->
						<view class="day-label">第{{ index + 1 }}天</view>
					</view>
				</view>

				<!-- 底部按钮 -->
				<view v-if="info.is_sign == 0" @tap="$u.throttle(sign, 2000)" class="sign-btn active">
					立即签到
				</view>

				<view v-else class="sign-btn disabled">
					今日已签到
				</view>

				<!-- 关闭按钮 -->
				<view class="close-btn" @tap="$refs.signPop.close()">
					<text class="close-icon">✕</text>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
export default {
	data() {
		return {
			info: '',
			isSuccress: false,
			enterIndex: 0
		}
	},
	onReady() {

	},
	methods: {
		open(item) {
			this.$request({
				url: `sign`,
				data: {},
				success: res => {
					this.info = res
					this.$refs.signPop.open()
				}
			})

		},
		sign() {
			let that = this

			if (that.enterIndex == 0) {

				that.$request({
					url: `sign_add`,
					data: {},
					success: res => {
						that.isSuccress = true
						that.$request({
							url: `sign`,
							data: {},
							success: res => {
								that.info = res

								setTimeout(() => {
									that.isSuccress = false
								}, 500)

							}
						})
					}
				})
			}
		}
	}
}
</script>

<style lang="scss" scoped>
.signpop {
	position: relative;
	padding: 80rpx 20rpx 40rpx;
	width: 650rpx;
	min-height: 860rpx;
	background: url($indexImg + 'every-touch-bg.png') no-repeat center top / 100% 100%;
	border-radius: 24rpx;
	box-sizing: border-box;
	padding-top: 250rpx;

	// 奖励列表容器 - 4列布局
	.reward-list {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 30rpx 12rpx;
		margin-bottom: 40rpx;
		padding: 0;

		.reward-item {
			display: flex;
			flex-direction: column;
			align-items: center;

			.sign-card {
				width: 100%;
				max-width: 140rpx;
				height: 164rpx;
				background: linear-gradient(180deg, #F6F6F6 0%, #F3F3F3 99.29%);
				border-radius: 12px 12px 12px 12px;
				padding: 16rpx 8rpx;
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: center;
				min-height: 140rpx;
				position: relative;
				box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);
				transition: all 0.3s ease;

				&.is-signed {
					background: linear-gradient(180deg, #FFC3A8 0%, #FFF1E4 99.29%);
					box-shadow: 0 4rpx 12rpx rgba(255, 170, 71, 0.12);
				}

				.reward-icon-wrapper {
					position: relative;
					display: flex;
					align-items: center;
					justify-content: center;
					margin-top: 10rpx;
					min-height: 60rpx;

					.reward-icon {
						width: 60rpx;
						height: 60rpx;
					}

					.coupon-icon {
						width: 76rpx;
						height: 58rpx;
					}

					.check-mark {
						position: absolute;
						width: 32rpx;
						height: 32rpx;
						top: 80%;
						left: 100%;
						z-index: 2;
					}
				}

				.reward-amount {
					font-family: DIN Alternate, PingFang SC;
					font-weight: 700;
					font-size: 28rpx;
					color: #FF5722;
					line-height: 40rpx;
					text-align: center;

					.price-text {
						color: #FF5722;
						font-size: 32rpx;
						font-weight: 700;
					}
				}
			}

			// 天数标签在卡片外部底部
			.day-label {
				margin-top: 12rpx;
				font-family: PingFang SC, Source Han Sans CN;
				font-weight: 400;
				font-size: 22rpx;
				color: #999999;
				line-height: 32rpx;
				text-align: center;
			}
		}

		// 最后一个元素填充剩余空间（跨2列）
		.reward-item:last-child {
			grid-column: span 2;

			.sign-card {
				max-width: 100%;
				display: flex;
				flex-direction: row-reverse;
				justify-content: center;

				.coupon-icon {
					width: 112rpx;
					height: 112rpx;
					margin-right: 20rpx;
				}
			}
			.last-reward-text{
				font-size: 20rpx;
			}
		}
	}

	// 底部签到按钮
	.sign-btn {
		width: 100%;
		height: 88rpx;
		border-radius: 44rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: PingFang SC, Source Han Sans CN;
		font-weight: 400;
		font-size: 36rpx;
		line-height: 88rpx;
		text-align: center;
		margin: 0 auto;

		&.active {
			background: linear-gradient(90deg, #FFC947 0%, #FF7029 100%);
			color: #fff;
			box-shadow: 0 6rpx 20rpx rgba(255, 168, 74, 0.35);
		}

		&.disabled {
			background: #EEEEEE;
			color: #A19F9D;
		}
	}

	// 关闭按钮
	.close-btn {
		position: absolute;
		bottom: -110rpx;
		left: 50%;
		transform: translateX(-50%);
		width: 68rpx;
		height: 68rpx;
		border-radius: 50%;
		background: rgba(0, 0, 0, 0.5);
		display: flex;
		align-items: center;
		justify-content: center;
		backdrop-filter: blur(6rpx);

		.close-icon {
			font-size: 42rpx;
			color: #FFFFFF;
			line-height: 1;
			font-weight: 300;
		}
	}
}
</style>