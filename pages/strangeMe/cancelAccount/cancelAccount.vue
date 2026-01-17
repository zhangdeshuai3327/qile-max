<template>
	<view class="container">
		<Header backColor="#fff" titleColor='#333' title="账号注销"></Header>
		
		<view class="content">
		<!-- 警告图标 -->
		<view class="warning-icon">
			<image :src="warningIcon" mode="widthFix" class="warning-image"></image>
		</view>
			
			<!-- 警告文字 -->
			<view class="warning-text">
				<text>注销账号将永久失效且不可恢复,并将放弃该账号下的所有权益资产与服务</text>
			</view>
			
			<!-- 用户确认文字 -->
			<view class="confirm-text">
				<text>本人自愿申请注销名下平台账户,确认已结清所有相关商品,并配合完成注销手续</text>
			</view>
		</view>
		
		<!-- 确认注销按钮 -->
		<view class="btn-wrapper">
			<view class="confirm-btn f-c-c" @click="handleConfirmCancel">
				确认注销
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				warningIcon: require('@/public/images/warning-icon.png')
			}
		},
		methods: {
			// 确认注销
			handleConfirmCancel() {
				uni.showModal({
					title: '提示',
					content: '确认注销账号吗？注销后将无法恢复',
					confirmText: '确认',
					cancelText: '取消',
					success: (res) => {
						if (res.confirm) {
							this.submitCancel()
						}
					}
				})
			},
			
			// 提交注销申请
			submitCancel() {
				this.$request({
					url: 'cancellation',
					data: {},
					success: res => {
						uni.showToast({
							title: '已提交注销申请',
							icon: 'none'
						})
					setTimeout(() => {
						// 注销成功后，清空用户信息并跳转到登录页
						this.$store && this.$store.commit('deltUserInfo')
						
						// #ifdef MP-WEIXIN
						// 小程序环境跳转到微信登录页
						this._A
							? this._A.go('pages/login/wxLogin/wxLogin')
							: uni.reLaunch({
									url: '/pages/login/wxLogin/wxLogin'
								})
						// #endif
						
						// #ifdef APP-PLUS
						// App环境跳转到App登录页
						this._A
							? this._A.go('pages/login/appLogin/appLogin')
							: uni.reLaunch({
									url: '/pages/login/appLogin/appLogin'
								})
						// #endif
					}, 1500)
					},
					fail: err => {
						uni.showToast({
							title: '提交失败，请稍后重试',
							icon: 'none'
						})
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	// 覆盖 Header 导航栏返回箭头样式
	::v-deep .u-navbar {
		.u-icon-wrap {
			position: relative;
			width: 16rpx !important;
			height: 32rpx !important;
			
			.u-icon {
				display: none !important;
			}
			
			&::before {
				content: '';
				position: absolute;
				top: 50%;
				left: 0;
				width: 20rpx;
				height: 4rpx;
				background: #000000;
				transform: translateY(-50%) rotate(-45deg);
				transform-origin: left center;
			}
			
			&::after {
				content: '';
				position: absolute;
				top: 50%;
				left: 0;
				width: 20rpx;
				height: 4rpx;
				background: #000000;
				transform: translateY(-50%) rotate(45deg);
				transform-origin: left center;
			}
		}
	}
	
	.container {
		width: 750rpx;
		height: 1624rpx;
		background: #F6F6F6;
		border-radius: 0rpx 0rpx 0rpx 0rpx;
		padding-bottom: 100rpx;
	}
	
	.content {
		padding: 96rpx 40rpx 0;
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	
	.warning-icon {
		width: 120rpx;
		height: 120rpx;
		margin-bottom: 34rpx;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	
	.warning-image {
		width: 120rpx;
		height: 120rpx;
	}
	
	.warning-text {
		width: 576rpx;
		height: 112rpx;
		margin-bottom: 68rpx;
		font-family: PingFang SC, PingFang SC;
		font-weight: 500;
		font-size: 32rpx;
		color: #3D3834;
		line-height: 56rpx;
		text-align: center;
		font-style: normal;
		text-transform: none;
	}
	
	.confirm-text {
		width: 638rpx;
		height: 80rpx;
		font-family: PingFang SC, PingFang SC;
		font-weight: 400;
		font-size: 28rpx;
		color: #3D3834;
		line-height: 40rpx;
		text-align: justify;
		font-style: normal;
		text-transform: none;
	}
	
	.btn-wrapper {
		margin-top: 758rpx;
		display: flex;
		justify-content: center;
		padding: 0 40rpx;
	}
	
	.confirm-btn {
		width: 686rpx;
		height: 96rpx;
		background: linear-gradient(90deg, #FFC947 0%, #FF7029 100%);
		border-radius: 500rpx 500rpx 500rpx 500rpx;
		font-family: PingFang SC, PingFang SC;
		font-weight: 400;
		font-size: 36rpx;
		color: #FFFFFF;
		line-height: 48rpx;
		text-align: center;
		font-style: normal;
		text-transform: none;
		box-shadow: 0 4rpx 12rpx rgba(255, 105, 39, 0.3);
	}
</style>

