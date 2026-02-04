<template>
	<view>
		<image style="width: 750rpx;" :src="$indexImg('img/k226.png')" mode="widthFix"></image>
		
		<Header backColor="#00000000">
			<image @click="back" style="width: 100rpx;height: 100rpx;left: 20rpx;" class="absolute" :src="$indexImg('img/logo.png')" mode=""></image>
		</Header>
		
		<view class="absolute" style="top: 800rpx;width: 750rpx;">
			<view class="item f-c">
				<view class="f-c">
					<image show-menu-by-longpress='true' class="image" :src="user_info.apk_imgurl" mode=""></image>
				</view>
				<view class="ml30">
					<view class="txt1">安卓下载二维码</view>
					<view class="txt2 mt30">点击扫描二维码获取安装包吧！</view>
				</view>
			</view>
			<view class="item f-c mt30">
				<view class="f-c">
					<image show-menu-by-longpress='true' class="image" src="https://pic2.zhimg.com/36940066ff196785773634369b4290c8_r.jpg?source=1940ef5c" mode=""></image>
				</view>
				<view class="ml30">
					<view class="txt1">IOS下载二维码</view>
					<view class="txt2 mt30">点击二维码获取appStore链接吧！！</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				user_info:''
			}
		},
		onLoad() {
			this.$request({
				url:'user',
				data: {},
				success: res => {
					this.user_info = res.userinfo
				}
			})
		},
		methods: {
			back(){
				uni.navigateBack({delta:1})
			}
		}
	}
</script>

<style>
.item{
	padding: 0 30rpx;
	width: 690rpx;
	margin: 30rpx auto 0;
	height: 228rpx;
	background: #F0EBE4;
	border-radius: 24rpx 24rpx 24rpx 24rpx;
	border: 4rpx solid #965538;
}

.image{
	width: 148rpx;
	height: 148rpx;
}

.txt1{
	font-family: Source Han Sans CN, Source Han Sans CN;
	font-weight: 700;
	font-size: 32rpx;
	color: #965538;
}

.txt2{
	font-family: Source Han Sans CN, Source Han Sans CN;
	font-weight: 400;
	font-size: 24rpx;
	color: #965538;
}
</style>
