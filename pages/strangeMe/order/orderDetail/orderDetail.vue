<template>
	<view class="container">
		<Header backColor="#000000" titleColor='#fff' title="订单详情"></Header>
		
		<!-- <view class="box3 f-j-c">
			<view>暂无地址</view>
			<view><image style="width: 30rpx;height: 30rpx;" :src="$indexImg('img/k84.png')" mode=""></image></view>
		</view> -->
		
		<view class="box3 f-j-c">
			<view>
				<view class="f-c">
					<view class="receiver-name">{{detail.name}}</view>
					<view class="receiver-phone">{{detail.mobile}}</view>
				</view>
				<view class="address-text mt10">
					{{detail.province}}{{detail.city}}{{detail.county}}{{detail.address}}
				</view>
			</view>
			<view><image style="width: 30rpx;height: 30rpx;" :src="$indexImg('img/k84.png')" mode=""></image></view>
		</view>
		
		<view v-if="detail.order_list.length > 1" class="item relative">
			<view class="f-j-c">
				<view>申请时间：{{detail.addtime}}</view>
				<view class="order-status-text">{{detail.status == 2 ? '待发货' : detail.status == 3 ? '待收货' : '已完成'}}</view>
			</view>
			<scroll-view scroll-x="true" style="margin-top: 23rpx;">
				<view class="con-list f-c">
					<view v-for="item in detail.order_list" class="con-item">
						<view class="image1 relative">
							<image v-if="item.order_type == 2" class="absolute" :class="item.shang_id >= 14 ? 'image3_2' : 'image3_1' " :src="$indexImg('img/w' + item.shang_id + '.png')" mode=""></image>
							<image v-else-if="item.order_type == 3" class="image3 absolute" :src="$indexImg('img/p' + item.shang_id + '.png')" mode=""></image>
							<image :src="item.imgurl" mode=""></image>
						
							<view class="absolute back">x{{item.num}}</view>
						</view>
						<view class="title">奥沙夫卡</view>
					</view>
				</view>
			</scroll-view>
		</view>
		
		<view v-else class="item relative">
			<view class="f-j-c">
				<view>申请时间：{{detail.addtime}}</view>
				<view class="order-status-text">{{detail.status == 2 ? '待发货' : detail.status == 3 ? '待收货' : '已完成'}}</view>
			</view>
			<view class="con-list-1 flex">
				<view class="image2 relative">
					<image :src="detail.order_list[0].imgurl" mode=""></image>
					<image v-if="detail.order_list[0].order_type == 2"  :class="detail.order_list[0].shang_id >= 14 ? 'image3_2' : 'image3_1' " class="absolute" :src="$indexImg('img/w' + detail.order_list[0].shang_id + '.png')" mode=""></image>
					<image v-if="detail.order_list[0].order_type == 3" class="image3 absolute" :src="$indexImg('img/p' + detail.order_list[0].shang_id + '.png')" mode=""></image>
				</view>
				<view class="con-list-right">
					<view>
						<view class="tex1">{{detail.order_list[0].title}}</view>
						<!-- <view class="tex2 mt12">品类:高达</view> -->
					</view>
					<view class="f-j-c">
						<view class="tex3">{{detail.order_list[0].price}}</view>
						<view class="tex2">x{{detail.order_list[0].num}}</view>
					</view>
				</view>
			</view>
		</view>
		
		<view class="box4 f-j-c">
			<view>
				<view class="order-info-text f-c">订单编号：{{detail.order_num}} <image style="width: 28rpx;height: 32rpx;margin-left: 12rpx;" :src="$indexImg('img/k125.png')" mode=""></image> </view>
				<view class="order-info-text mt12">订单时间：{{detail.addtime}}</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				order_id:'',
				detail:''
			}
		},
		onLoad(option) {
			this.order_id = option.order_id
			this.init()
		},
		methods: {
			init(){
				this.$request({
					url:'myorder_detail',
					data: {
						order_id:this.order_id
					},
					success: res => {
						this.detail = res.order
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container{
		background: linear-gradient(to bottom, rgba(255, 236, 220, 0.77) 0, rgba(255, 236, 220, 0.77) 548rpx, #F6F6F6 548rpx, #F6F6F6 100%);
		backdrop-filter: blur(266rpx);
		min-height: 100vh;
		
		.box3{
			padding: 30rpx 25rpx;
			width: 690rpx;
			height: 140rpx;
			margin: 0 auto 20rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(196, 196, 196, 0.1216);
			border-radius: 24rpx;
			
			.receiver-name{
				width: 96rpx;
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
			
			.receiver-phone{
				width: 170rpx;
				height: 40rpx;
				margin-left: 20rpx;
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 350;
				font-size: 28rpx;
				color: #A19F9D;
				line-height: 40rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
			}
			
			.address-text{
				width: 422rpx;
				height: 34rpx;
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 350;
				font-size: 24rpx;
				color: #A19F9D;
				line-height: 34rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
			}
		}
		
		.box4{
			padding: 30rpx 25rpx;
			width: 690rpx;
			height: 138rpx;
			margin: 0 auto 20rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(196, 196, 196, 0.1216);
			border-radius: 24rpx;
			
			.order-info-text{
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 400;
				font-size: 24rpx;
				color: #3D3834;
				line-height: 34rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
			}
		}
		
		.item{
			width: 690rpx;
			height: 212rpx;
			margin: 20rpx auto;
			padding: 20rpx 30rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(196, 196, 196, 0.1216);
			border-radius: 24rpx;
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 400;
			font-size: 24rpx;
			color: #666666;
			
			.order-status-text{
				width: 96rpx;
				height: 46rpx;
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 500;
				font-size: 32rpx;
				color: #000000;
				line-height: 46rpx;
				text-align: center;
				font-style: normal;
				text-transform: none;
			}
			
			.bot{
				position: absolute;
				right: 20rpx;
				bottom: 20rpx;
				
				.btn{
					width: 164rpx;
					height: 60rpx;
					background: #FFE5A7;
					border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
					border: 2rpx solid #965538;
					font-family: Source Han Sans CN, Source Han Sans CN;
					font-weight: 500;
					font-size: 24rpx;
					color: #965538;
				}
				
				.btn1{
					font-family: Source Han Sans CN, Source Han Sans CN;
					font-weight: 500;
					font-size: 24rpx;
					color: #FFFFFF;
					width: 164rpx;
					height: 60rpx;
					background: #FF6927;
					border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
					border: 2rpx solid #965538;
				}
			}
			
			.con-list{
				margin-top: 12rpx;
				.con-item{
					width: 172rpx;
					display: flex;
					flex-flow: column;
					justify-content: center;
					align-items: center;
					margin-right: 15rpx;
					
					
					
					
					
					.image1{
						width: 172rpx;
						height: 172rpx;
						position: relative;
						
						.image3{
							width: 70rpx;
							height: 40rpx;
							position: absolute;
							top: 0rpx;
							left: 0rpx;
							z-index: 3;
							border-radius: 0;
						}
						
						.image3_1{
							width: 110rpx;
							height: 40rpx;
							position: absolute;
							top: 0rpx;
							left: 0rpx;
							z-index: 3;
							border-radius: 0;
						}
						
						.image3_2{
							width: 95rpx;
							height: 40rpx;
							position: absolute;
							top: 0rpx;
							left: 0rpx;
							z-index: 3;
							border-radius: 0;
						}
						
						.back{
							font-family: Source Han Sans CN, Source Han Sans CN;
							font-weight: 400;
							font-size: 20rpx;
							padding: 0 15rpx;
							background:rgba(0, 0, 0, 0.6);
							border-radius: 14rpx 0rpx 14rpx 0rpx;
							bottom: 0;
							right: 0;
							color: #fff;
						}
						
						image{
							width: 172rpx;
							height: 172rpx;
							border-radius: 20rpx;
						}
					}
					
					.title{
						font-family: Source Han Sans CN, Source Han Sans CN;
						font-weight: 600;
						font-size: 24rpx;
						color: #35302D;
					}
				}
			}
			
			.con-list-1{
				margin-top: 35rpx;
				
				.tex1{
					font-family: Source Han Sans CN, Source Han Sans CN;
					font-weight: 500;
					font-size: 28rpx;
					color: #333333;
				}
				
				.tex2{
					font-family: Source Han Sans CN, Source Han Sans CN;
					font-weight: 400;
					font-size: 26rpx;
					color: #999999;
				}
				
				.tex3{
					font-family: Source Han Sans CN, Source Han Sans CN;
					font-weight: 500;
					font-size: 32rpx;
					color: #FF6927;
				}
				
				.image2{
					
					image{
						width: 172rpx;
						height: 172rpx;
						border-radius: 20rpx;
					}
					
					.image3{
						width: 70rpx;
						height: 40rpx;
						position: absolute;
						top: 0rpx;
						left: 0rpx;
						z-index: 3;
						border-radius: 0;
					}
					
					.image3_1{
						width: 110rpx;
						height: 40rpx;
						position: absolute;
						top: 0rpx;
						left: 0rpx;
						z-index: 3;
						border-radius: 0;
					}
					
					.image3_2{
						width: 95rpx;
						height: 40rpx;
						position: absolute;
						top: 0rpx;
						left: 0rpx;
						z-index: 3;
						border-radius: 0;
					}
				}
				
				.con-list-right{
					width: 610rpx;
					height: 162rpx;
					margin-left: 20rpx;
					display: flex;
					flex-flow: column;
					justify-content: space-between;
				}
			}
		}
	}
</style>
