<template>
	<view class="container">
		<Header backColor="#fff" titleColor='#fff' title="设置"></Header>
		
		<view @click="_A.go('packageRule/battle/battle?id=1&title=用户协议')" class="item f-j-c">
			<view>用户协议</view>
			<view>
				<image :src="$indexImg('img/k90.png')" mode=""></image>
			</view>
		</view>
		
		<view @click="_A.go('packageRule/battle/battle?id=2&title=隐私政策')" class="item f-j-c">
			<view>隐私政策</view>
			<view>
				<image :src="$indexImg('img/k90.png')" mode=""></image>
			</view>
		</view>
		
		<view @click="_A.go('packageRule/battle/battle?id=30&title=概率公正')" class="item f-j-c">
			<view>概率公正</view>
			<view>
				<image :src="$indexImg('img/k90.png')" mode=""></image>
			</view>
		</view>
		
		<view @click="_A.go('pages/strangeMe/tousu/tousu')" class="item f-j-c">
			<view>平台投诉</view>
			<view>
				<image :src="$indexImg('img/k90.png')" mode=""></image>
			</view>
		</view>

		<!-- 退出登录 -->
		<view class="btn btn-logout f-c-c" @click="handleLogout">
			退出登录
		</view>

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
								? this._A.go('pages/login/appLogin/appLogin')
								: uni.reLaunch({
										url: '/pages/login/appLogin/appLogin'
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
	
	.container{
		.item{
			padding: 0 20rpx;
			width: 690rpx;
			margin: 20rpx auto;
			height: 96rpx;
			background: #F0EBE4;
			border-radius: 16rpx 16rpx 16rpx 16rpx;
			
			image{
				width: 30rpx;
				height: 30rpx;
			}
		}
	}
	
	.btn{
		width: 650rpx;
		margin: 80rpx auto;
		height: 92rpx;
		background: #FF6927;
		border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
		border: 2rpx solid #965538;
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 500;
		font-size: 36rpx;
		color: #FFFFFF;
		line-height: 54rpx;
		text-align: center;
		font-style: normal;
		text-transform: none;
		background-color: #FFFFFF;
		color: #333333;
		box-shadow: 0 4rpx 12rpx rgba(196,196,196,0.12);
	}

	.btn-logout{
		margin-top: 120rpx;
	}

	.btn-cancel{
		margin-top: 40rpx;
	}
	/* 退出登录按钮：根据设计图设置外框 */
		.btn-logout{
			width: 492rpx;
			height: 94rpx;
			margin: 120rpx auto 0;
			background: #FFFFFF;
			box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(196,196,196,0.12);
			border-radius: 542rpx;
			line-height: 94rpx;
		}
</style>
