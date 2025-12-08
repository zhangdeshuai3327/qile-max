<template>
	<view class="f-c-c">
		<uni-popup ref="signPop" type="center">
			<view class="signpop">
				
				<view v-if="isSuccress" class="absolute f-c-c" style="top: 150rpx;">
					<image style="width: 614rpx;height: 580rpx;" :src="$indexImg('img/k105.png')" mode=""></image>
				</view>
				
				<view class="title f-c">已连续签到 <text style="color: #E98E62;font-size: 45rpx;">{{info.days}}</text> 天</view>
			
				<view class="list mt20">
					<view class="mt30 t-c" v-for="(item,index) in info.sign_info">
						<view v-if="index != 6" class="item" :style="{width:index == 6 ? '288rpx' : '136rpx'}">
							
							<view v-if="info.sign_data > index" class="title">{{item.is_sign == 0 ? '未签到' : '已签到'}}</view>
							<view v-else class="title">{{item.sgin_title}}</view>
							<view class="f-c-c relative">
								<image v-if="item.type == 1" style="width: 60rpx;height: 60rpx;" :src="$indexImg('img/k51.png')" mode=""></image>
								<image v-else style="width: 80rpx;height: 60rpx;" :src="$indexImg('img/k133.png')" mode=""></image>
								<image v-if="item.is_sign == 1" class="absolute" style="width: 30rpx;height: 30rpx;top: 0;left: 30rpx;" :src="$indexImg('img/k62.png')" mode=""></image>
							</view>
							<view v-if="item.type == 1">{{item.zuanshi}}钻石</view>
							<view v-else class="omit">{{item.title}}</view>
						</view>
						<view v-else class="item1" :style="{width:index == 6 ? '288rpx' : '136rpx'}">
							<view class="mr10">
								<view class="title mb10">{{item.sgin_title}}</view>
								<view  v-if="item.type == 1" >30钻石</view>
								<view v-else>{{item.title}}</view>
							</view>
							<view class="ml10">
								<image v-if="item.type == 1"  style="width: 132rpx;height: 104rpx;" :src="$indexImg('img/k61.png')" mode=""></image>
								<image v-else style="width: 132rpx;height: 104rpx;" :src="$indexImg('img/k133.png')" mode=""></image>
							</view>
						</view>
					</view>
				</view>
				
				<view v-if="info.is_sign == 0"  @tap="$u.throttle(sign, 2000)" class="btn f-c-c">
					立即签到
				</view>
				
				<view v-else @tap="$u.throttle(sign, 2000)" class="btn1 f-c-c">
					今日已签到
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	export default{
		data(){
			return{
				info:'',
				isSuccress:false,
				enterIndex:0
			}
		},
		onReady() {
			
		},
		methods:{
			open(item){
				this.$request({
					url: `sign`,
					data: {},
					success: res => {
						this.info = res
						this.$refs.signPop.open()
					}
				})
				
			},
			sign(){
				let that = this
				
				if(that.enterIndex == 0){
					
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
									
									setTimeout(()=>{
										that.isSuccress = false
									},500)
									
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
	.signpop{
		padding: 200rpx 40rpx 0;
		width: 690rpx;
		height: 840rpx;
		background: url($indexImg + 'img/k60.png') no-repeat 0 0 / 100% 100%;
	
		.title{
			font-family: Kingnam Maiyuan, Kingnam Maiyuan;
			font-weight: 400;
			font-size: 32rpx;
			color: #232323;
			line-height: 32rpx;
			text-align: left;
			font-style: normal;
			text-transform: none;
		}
		
		.list{
			width: 100%;
			display: flex;
			flex-wrap: wrap;
			justify-content: space-around;
			align-items: center;
			
			.item1{
				width: 136rpx;
				height: 174rpx;
				background: #FFFBF4;
				border-radius: 8rpx 8rpx 8rpx 8rpx;
				border: 2rpx solid #E7CBA7;
				display: flex;
				justify-content: center;
				align-items: center;
				
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 350;
				font-size: 24rpx;
				color: #666666;
				line-height: 36rpx;
				text-align: center;
				font-style: normal;
				text-transform: none;
				
				.title{
					font-family: Source Han Sans CN, Source Han Sans CN;
					font-weight: 500;
					font-size: 24rpx;
					color: #232323;
					line-height: 36rpx;
					text-align: center;
					font-style: normal;
					text-transform: none;
				}
			}
			
			.item{
				width: 136rpx;
				height: 174rpx;
				background: #FFFBF4;
				border-radius: 8rpx 8rpx 8rpx 8rpx;
				border: 2rpx solid #E7CBA7;
				display: flex;
				flex-flow: column;
				justify-content: space-around;
				
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 350;
				font-size: 24rpx;
				color: #666666;
				line-height: 36rpx;
				text-align: center;
				font-style: normal;
				text-transform: none;
				
				.title{
					font-family: Source Han Sans CN, Source Han Sans CN;
					font-weight: 500;
					font-size: 24rpx;
					color: #232323;
					line-height: 36rpx;
					text-align: center;
					font-style: normal;
					text-transform: none;
				}
			}
		}
		.btn{
			width: 592rpx;
			margin: 35rpx auto;
			height: 92rpx;
			background: #FFE5A7;
			border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
			border: 4rpx solid #965538;
			
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 36rpx;
			color: #894B32;
			line-height: 54rpx;
			text-align: center;
			font-style: normal;
			text-transform: none;
		}
		
		.btn1{
			margin: 35rpx auto;
			width: 592rpx;
			height: 92rpx;
			background: #EEEEEE;
			border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
			border: 4rpx solid #CCCCCC;
			
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 36rpx;
			color: #999999;
			line-height: 54rpx;
			text-align: center;
			font-style: normal;
			text-transform: none;
		}
	}
</style>