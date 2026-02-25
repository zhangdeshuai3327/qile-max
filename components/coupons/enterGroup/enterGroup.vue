<template>
	<view>
		<uni-popup ref="groupPop" type="center">
			<view class="pop_wrapper">
				<!-- 弹窗主体 -->
				<view class="pop_content">
				<!-- 顶部标题区 -->
				<view class="pop_title">扫码入群</view>
					
					<!-- 动漫角色区（破框效果） -->
					<view class="pop_character">
						<image 
						class="character_img" 
						src="/static/images/pop.png" 
						mode="aspectFit"
						/>
					</view>
          
				<!-- 二维码区（橙色边框） -->
				<view class="pop_qrcode">
					<image class="qrcode_img" :src="imgurl" mode="aspectFit"></image>
				</view>
				
				<!-- 底部文案 -->
				<view class="pop_desc">加群获取更多福利!</view>
			</view>



				<view @click="$refs.groupPop.close()" class="pop_close_btn">
					<image style="width: 70rpx;height: 70rpx;" :src="$indexImg('img/k49.png')" mode=""></image>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	export default{
		data(){
			return{
				imgurl:''
			}
		},
		onReady() {
			
		},
		methods:{
			open(i){
				this.imgurl = i
				this.$refs.groupPop.open()
			}
		}
	}
</script>

<style lang="scss" scoped>

	.pop_content{
		display: flex;
		justify-content: center;
		align-items: center;
		flex-direction: column;
		width: 642rpx;
		height: 642rpx;	
		border-radius: 24rpx;
		overflow: visible; 
	}
	.pop_wrapper {
		display: flex;
		flex-direction: column;
		align-items: center;
		}
	.pop_title{
		font-family: Alimama ShuHeiTi, Alimama ShuHeiTi;
		font-weight: 700;
		font-size: 48rpx;
		color: #FFFFFF;
		line-height: 21rpx;
		text-align: center;
		font-style: normal;
		text-transform: none;
		z-index: 3;
		margin-bottom: -60rpx; 
	}
		.pop_character {
		position: relative;
		margin-top: 0;
		z-index: 2;
	}
		.character_img {
		width: 462rpx;
		height: 514rpx;
	}
	.rulepop{
		padding: 60rpx 40rpx 0;
		margin-top: 28rpx;
		margin-bottom: 86rpx;
	
	}
	.pop_qrcode {
		margin: 20rpx 0;
		padding: 12rpx;
		margin-top: -240rpx;
		border-radius: 12rpx;
		z-index: 3;
	}
		.qrcode_img {
	width: 270rpx;
	height: 270rpx;
	display: block;
	}
	/* 底部文案 */
		.pop_desc {
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 400;
			font-size: 28rpx;
			color: #FFFFFF;
			line-height: 21rpx;
			text-align: center;
			font-style: normal;
			text-transform: none;
	}
		.pop_close_btn {
		width: 70rpx;
		height: 70rpx;
		margin-top: -10rpx;
		background: #999;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
	}
		.close_x {
		font-size: 48rpx;
		font-weight: bold;
		line-height: 1;
	}

</style>