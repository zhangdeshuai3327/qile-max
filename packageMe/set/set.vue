<template>
	<view class="container">
		<Header backColor="#000" titleColor='#000' title="设置"></Header>
		
		<view @click="_A.go('packageRule/battle/battle?id=1&title=用户协议')" class="item f-j-c">
			<view>用户协议</view>
			<view class="arrow-icon"></view>
		</view>
		
		<view @click="_A.go('packageRule/battle/battle?id=2&title=隐私协议')" class="item f-j-c">
			<view>隐私协议</view>
			<view class="arrow-icon"></view>
		</view>
		
		<view @click="_A.go('packageRule/battle/battle?id=30&title=概率公正')" class="item f-j-c">
			<view>概率公正</view>
			<view class="arrow-icon"></view>
		</view>
		
		<view @click="_A.go('pages/strangeMe/tousu/tousu')" class="item f-j-c">
			<view>平台投诉</view>
			<view class="arrow-icon"></view>
		</view>

	<!-- 退出登录 -->
	<!-- #ifdef APP-PLUS -->
	<view class="btn btn-logout f-c-c" @click="handleLogout">
		退出登录
	</view>
	<!-- #endif -->

		<!-- 账号注销申请 -->
		<view class="btn btn-cancel f-c-c" @click="handleCancelApply">
			账号注销申请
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
			// 退出登录
			handleLogout() {
				uni.showModal({
					title: '提示',
					content: '确定退出登录吗？',
					success: (res) => {
						if (res.confirm) {
							this.$store && this.$store.commit('deltUserInfo')
							this._A
								? this._A.go('packageLogin/appLogin/appLogin')
								: uni.reLaunch({
										url: '/packageLogin/appLogin/appLogin'
									})
						}
					}
				})
			},

			// 账号注销：跳转到注销页面
			handleCancelApply() {
				this._A
					? this._A.go('pages/strangeMe/cancelAccount/cancelAccount')
					: uni.navigateTo({
							url: '/pages/strangeMe/cancelAccount/cancelAccount'
						})
			},

			// 原有注销接口调用
			tuichu() {
				this.$request({
					url: 'cancellation',
					data: {},
					success: res => {
						uni.showToast({
							title: '已提交注销申请',
							icon: 'none'
						})
						setTimeout(() => {
							uni.navigateBack({ delta: 1 })
						}, 800)
					}
				})
			}
		}
	}
</script>

<style lang="scss">
	
	// 覆盖 Header 导航栏样式 - 使用全局样式
	::v-deep .u-navbar {
		// 标题样式
		.u-title {
			font-size: 32rpx !important;
			color: #000000 !important;
			font-weight: 500 !important;
		}
		
		// 返回箭头样式
		.u-icon-wrap {
			.u-icon {
				font-size: 32rpx !important;
				color: #000000 !important;
				font-weight: bold !important;
				-webkit-text-stroke: 2rpx #000000;
			}
		}
	}
	
	.container{
		padding-top: 30rpx;
		background: #F6F6F6;
    height: 100vh;
		.item{
			padding: 0 20rpx;
			width: 690rpx;
			margin: 30rpx auto 0;
			height: 96rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(196,196,196,0.12);
			border-radius: 16rpx 16rpx 16rpx 16rpx;
			
			&:first-child {
				margin-top: 0;
			}
			
			view:first-child {
				height: 46rpx;
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 500;
				font-size: 32rpx;
				color: #3D3834;
				line-height: 46rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
			}
			
			.arrow-icon {
				width: 30rpx;
				height: 30rpx;
				position: relative;
				
				&::after {
					content: '';
					position: absolute;
					top: 50%;
					left: 50%;
					width: 12rpx;
					height: 12rpx;
					border-top: 2rpx solid #999999;
					border-right: 2rpx solid #999999;
					transform: translate(-50%, -50%) rotate(45deg);
				}
			}
		}
	}
	
	.btn{
		width: 492rpx;
		height: 94rpx;
		margin: 0 auto;
		background: #FFFFFF;
		box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(196,196,196,0.12);
		border-radius: 542rpx 542rpx 542rpx 542rpx;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 500;
		font-size: 32rpx;
		color: #3D3834;
		line-height: 94rpx;
		text-align: center;
		font-style: normal;
		text-transform: none;
	}

	.btn-logout{
		margin-top: 80rpx;
	}

	.btn-cancel{
		margin-top: 48rpx;
	}
</style>
