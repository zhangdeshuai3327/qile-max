<template>
	<view class="container">
		<Header backColor="#fff" titleColor='#333' title="账号注销"></Header>
		
		<view class="content">
			<!-- 警告图标 -->
			<view class="warning-icon">
				<view class="warning-triangle"></view>
				<text class="warning-exclamation">!</text>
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
							this._A
								? this._A.go('pages/login/appLogin/appLogin')
								: uni.reLaunch({
										url: '/pages/login/appLogin/appLogin'
									})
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
	.container {
		min-height: 100vh;
		background-color: #fff;
		padding-bottom: 100rpx;
	}
	
	.content {
		padding: 80rpx 40rpx 0;
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	
	.warning-icon {
		width: 120rpx;
		height: 120rpx;
		margin-bottom: 60rpx;
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	
	.warning-triangle {
		width: 120rpx;
		height: 120rpx;
		background: #FF4444;
		clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
		position: absolute;
	}
	
	.warning-exclamation {
		position: relative;
		z-index: 1;
		color: #FFFFFF;
		font-size: 80rpx;
		font-weight: bold;
		line-height: 120rpx;
	}
	
	.warning-text {
		width: 670rpx;
		margin-bottom: 40rpx;
		text-align: center;
		font-size: 32rpx;
		font-weight: 500;
		color: #333333;
		line-height: 48rpx;
	}
	
	.confirm-text {
		width: 670rpx;
		text-align: center;
		font-size: 28rpx;
		color: #999999;
		line-height: 42rpx;
	}
	
	.btn-wrapper {
		position: fixed;
		bottom: 50rpx;
		left: 0;
		right: 0;
		display: flex;
		justify-content: center;
		padding: 0 40rpx;
	}
	
	.confirm-btn {
		width: 670rpx;
		height: 94rpx;
		background: linear-gradient(90deg, #FF6927 0%, #FF8533 100%);
		border-radius: 47rpx;
		font-size: 36rpx;
		font-weight: 500;
		color: #FFFFFF;
		box-shadow: 0 4rpx 12rpx rgba(255, 105, 39, 0.3);
	}
</style>

