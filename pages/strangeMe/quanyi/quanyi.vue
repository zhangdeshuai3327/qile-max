<template>
	<view>
		<Header backColor="#fff" titleColor='#fff' title="权益中心"></Header>
		
		<view class="box1 relative">
			<image class="absolute image" :src="$indexImg('img/k102.png')" mode=""></image>
			<view class="flex">
				<view class="avatar relative f-c-c">
					<image class="image1" :src="userinfo.headimg" mode=""></image>
					<image class="absolute image2" :src="userinfo.level_headimg" mode=""></image>
				</view>
				<view class="ml20 mt20">
					<view class="lv">LV{{userinfo.level}}</view>
					<view class="f-c lv1" @click="_A.go('packageRule/battle/battle?id=1&title=vip规则')">vip规则 <image style="width: 22rpx;height: 22rpx;margin-top: 7rpx;" :src="$indexImg('img/k84.png')" mode=""></image> </view>
				</view>
			</view>
			<view>
				<view>
					<view class="quanyi1_progress ml25">
						<view :style="{width: `${userinfo.xiaofei_jindu}%`}"></view>
					</view>
				</view>
				<view class="f-j-c botTitle mt10">
					<view>还需{{userinfo.shenyu}}经验值到达lv.{{userinfo.level + 1}}</view>
					<view>经验值值需达到{{userinfo.xia_jinyan}}</view>
				</view>
			</view>
		</view>
		
		<view class="f-c-c mt30 mb40">
			<image style="width: 254rpx;height: 43rpx;" :src="$indexImg('img/k103.png')" mode=""></image>
		</view>
		
		<view class="box2 f-c">
			<view class="dengji">等级</view>
			<view class="avatar">头像框</view>
			<view class="biaoshi">标识</view>
			<view class="jiangli">奖励</view>
			<view class="jingyan">所需经验值</view>
		</view>
		
		<view v-for="(item,index) in lever" :key="index" class="box3 f-c mt20">
			<view class="dengji">{{item.name}}</view>
			<view class="avatar">
				<image style="width: 68rpx;height: 68rpx;" :src="item.headimg" mode=""></image>
			</view>
			<view class="biaoshi">
				<image style="width: 68rpx;height: 68rpx;" :src="item.markimg" mode=""></image>
			</view>
			<view class="jiangli">
				<image style="width: 68rpx;height: 68rpx;" :src="item.jiang_type == 1 ? $indexImg('img/k51.png') : item.imgurl" mode=""></image>
				<text v-if="item.jiang_type == 1">X{{item.zuanshi}}</text>
			</view>
			<view class="jingyan">{{item.need_money}}</view>
			
			<view @click="levelreceive(item)" class="btn f-c-c">{{item.type == 1 ? '未达到' : item.type == 2 ? '领取' : '已领取'}}</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				user_info:{},
				lever:[],
				userinfo:{}
			}
		},
		onLoad() {
			this.$request({
				url:'levelindex',
				data: {},
				success: res => {
					this.userinfo = res.userinfo
					this.lever = res.goods
				}
			})
		},
		methods: {
			levelreceive(item){
				let _this = this
				if(item.type == 2){
					_this.$request({
						url:'levelreceive',
						data: {id:item.id},
						success: res => {
							uni.showToast({
								icon:'none',
								title:'领取成功',
								success() {
									_this.$request({
										url:'levelindex',
										data: {},
										success: res => {
											_this.userinfo = res.userinfo
											_this.lever = res.goods
										}
									})
								}
							})
						}
					})
				}else if(item.type == 3){
					uni.showToast({
						icon:'none',
						title:'已经领取过了'
					})
				}else if(item.type == 1){
					uni.showToast({
						icon:'none',
						title:'还没达到领取条件'
					})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.box1{
		width: 690rpx;
		margin: 0 auto;
		height: 288rpx;
		background: url($indexImg + 'img/k101.png') no-repeat 0 0 / 100% 100%;
		display: flex;
		flex-flow: column;
		justify-content: space-between;
		padding-bottom: 20rpx;
		
		.lv{
			font-family: zihunbiantaoti, zihunbiantaoti;
			font-weight: 400;
			font-size: 62rpx;
			line-height: 68rpx;
			text-shadow: 0px 4px 0px #FFFFFF;
			text-align: left;
			font-style: normal;
			text-transform: none;
			color: #6D4D35;
		}
		
		.lv1{
			font-family: PingFang SC, PingFang SC;
			font-weight: 400;
			font-size: 24rpx;
			color: #666666;
		}
		
		.image{
			width: 212rpx;
			height: 212rpx;
			top: -30rpx;
			right: 0;
		}
		
		.avatar{
			width: 166rpx;
			height: 166rpx;
			
			.image1{
				width: 128rpx;
				height: 128rpx;
				border-radius: 45px;
				overflow: hidden;
			}
			
			.image2{
				width: 166rpx;
				height: 166rpx;
				top: 0;
				left: 0;
			}
		}
		
		.quanyi1_progress{
			width: 640rpx;
			height: 20rpx;
			background: #FFFCF8;
			border-radius: 16rpx 16rpx 16rpx 16rpx;
			border: 2rpx solid #211C1B;
			
			view {
				max-width: 100%;
				height: 16rpx;
				background: #FF6927;
				border-radius: 16rpx 16rpx 16rpx 16rpx;
				
			}
		}
		
		.botTitle{
			padding: 0 30rpx;
			font-family: PingFang SC, PingFang SC;
			font-weight: 600;
			font-size: 20rpx;
			color: #473408;
		}
	}
	
	.box2{
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 400;
		font-size: 32rpx;
		color: #FFFFFF;
		
		.dengji{
			width: 100rpx;
			text-align: center;
		}
		
		.avatar{
			width: 120rpx;
			text-align: center;
		}
		
		.biaoshi{
			width: 120rpx;
			text-align: center;
		}
		
		.jiangli{
			width: 120rpx;
			text-align: center;
		}
		
		.jingyan{
			width: 155rpx;
			text-align: center;
		}
	}
	
	.box3{
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 400;
		font-size: 28rpx;
		color: #FF6927;
		
		.dengji{
			width: 100rpx;
			text-align: center;
		}
		
		.avatar{
			width: 120rpx;
			text-align: center;
		}
		
		.biaoshi{
			width: 120rpx;
			text-align: center;
		}
		
		.jiangli{
			width: 120rpx;
			text-align: center;
		}
		
		.jingyan{
			width: 155rpx;
			text-align: center;
		}
		
		.btn{
			width: 108rpx;
			height: 58rpx;
			background: #FF6927;
			border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
			border: 2rpx solid #965538;
			
			font-family: PingFang SC, PingFang SC;
			font-weight: 500;
			font-size: 28rpx;
			color: #FFFFFF;
		}
	}

</style>
