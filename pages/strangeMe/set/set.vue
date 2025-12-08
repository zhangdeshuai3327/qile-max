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
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			}
		},
		methods: {
			tuichu(){
				this.$request({
					url:'cancellation',
					data: {
						
					},
					success: res => {
						uni.switchTab({
							url:'/pages/strangeHome/strangeHome'
						})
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
	}
</style>
