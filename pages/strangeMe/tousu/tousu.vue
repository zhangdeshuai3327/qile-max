<template>
	<view>
		<Header backColor="#fff" titleColor='#fff' title="投诉"></Header>
		
		<textarea name="" id="" v-model="content" cols="30" rows="10" placeholder="请填写投诉原因"></textarea>
		
		<view class="absolute" style="bottom: 50rpx;width: 750rpx;display: flex;flex-flow: column;align-items: center;">
			<view class="btn f-c-c " @click="submit">提交</view>
			<view class="text1 mt10">24小时内只可投诉1次</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				content:''
			}
		},
		methods: {
			submit(){
				let that = this
				this.$request({
					url:'userComplaint',
					data: {info:this.content},
					success: res => {
						uni.showToast({
							icon:'none',
							title:'投诉成功',
							success() {
								that.content = ''
								setTimeout(()=>{
									uni.navigateBack({delta:1})
								},500)
							}
						})
					}
				})
			}
		}
	}
</script>

<style>
textarea{
	padding: 20rpx;
	width: 690rpx;
	margin: 0 auto;
	height: 514rpx;
	background: #F0EBE4;
	border-radius: 16rpx 16rpx 16rpx 16rpx;
}

.btn{
	font-weight: 500;
	font-size: 36rpx;
	color: #FFFFFF;
	
	width: 650rpx;
	height: 92rpx;
	background: #FF6927;
	border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
	border: 2rpx solid #965538;
}

.text1{
	font-weight: 350;
	font-size: 24rpx;
	color: #FFFFFF;
}
</style>
