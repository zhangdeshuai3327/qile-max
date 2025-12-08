<template>
	<view class="container">
		<Header backColor="#fff" titleColor='#fff' title="我的订单"></Header>
		
		<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">
			
			<view class="top1 f-c">
				<view @click="changeCurrent(1)" class="top1-1" :class="{'act':current == 1}">赏品</view>
				<view @click="changeCurrent(2)" class="top1-1" :class="{'act':current == 2}">商城</view>
			</view>
			<view class="tab">
				<view @click="changeNavIndex(index)" class="tab-1 f-c-c" :class="{'act':navIndex == index}" v-for="(item,index) in tabNav">
					{{item.title}}
				</view>
			</view>
			
			<view v-for="(item,index) in shopList" :key="index">
				<view v-if="item.order_list.length>1" :style="{height:navIndex == 2 ? '326rpx' : '406rpx'}" class="item relative">
					<view class="f-j-c">
						<view>申请时间：{{item.addtime}}</view>
						<view>待收货</view>
					</view>
					<scroll-view scroll-x="true" style="margin-top: 23rpx;">
						<view class="con-list f-c">
							<view :key="index1" v-for="(item1,index1) in item.order_list" class="con-item">
								<view class="image1 relative">
									<image :src="item1.imgurl" mode=""></image>
									<view class="absolute back">x{{item1.num}}</view>
									<image v-if="item1.order_type == 2" class="absolute" :class="item1.shang_id >= 14 ? 'image3_2' : 'image3_1' " :src="$indexImg('img/w' + item1.shang_id + '.png')" mode=""></image>
									<image v-else-if="item1.order_type == 3" class="image3 absolute" :src="$indexImg('img/p' + item1.shang_id + '.png')" mode=""></image>
								</view>
								<view class="title omit">{{item1.title}}</view>
							</view>
						</view>
					</scroll-view>
					<view v-if="navIndex != 2" class="bot f-c">
						<view @tap.stop="_A.go(`pages/strangeMe/order/logInfo/logInfo?id=${item.id}`)" v-if="navIndex == 1" class="btn f-c-c ml20">查看物流</view>
						<view @click="_A.go('pages/strangeMe/order/orderDetail/orderDetail?order_id=' + item.id)" class="btn1 f-c-c ml20">查看详情</view>
					</view>
				</view>
				
				<view v-else :style="{height:navIndex == 2 ? '326rpx' : '406rpx'}" class="item relative">
					<view class="f-j-c">
						<view>申请时间：{{item.addtime}}</view>
						<view>待收货</view>
					</view>
					<view class="con-list-1 flex">
						<view class="image2 relative">
							<!-- {{$indexImg('img/w' + item.order_list[0].shang_id + '.png')}} -->
							<image :src="item.order_list[0].imgurl" mode=""></image>
							<image v-if="item.order_list[0].order_type == 2"  :class="item.order_list[0].shang_id >= 14 ? 'image3_2' : 'image3_1' " class="absolute" :src="$indexImg('img/w' + item.order_list[0].shang_id + '.png')" mode=""></image>
							<image v-if="item.order_list[0].order_type == 3" class="image3 absolute" :src="$indexImg('img/p' + item.order_list[0].shang_id + '.png')" mode=""></image>
						</view>
						<view class="con-list-right">
							<view>
								<view class="tex1">{{item.order_list[0].title}}</view>
								<view class="tex2 mt12">品类:高达</view>
							</view>
							<view class="f-j-c">
								<view class="tex3">￥{{item.order_list[0].price}}</view>
								<view class="tex2">x1</view>
							</view>
						</view>
					</view>
					<view v-if="navIndex != 2" class="bot f-c">
						<view @tap.stop="_A.go(`pages/strangeMe/order/logInfo/logInfo?id=${item.id}`)" v-if="navIndex == 1" class="btn f-c-c ml20">查看物流</view>
						<view @click="_A.go('pages/strangeMe/order/orderDetail/orderDetail?order_id=' + item.id)" class="btn1 f-c-c ml20">查看详情</view>
					</view>
				</view>
			</view>
		</mescroll-body>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				current:1,
				tabNav:[{title:'待发货',id:2},{title:'待收货',id:3},{title:'已完成',id:4}],
				navIndex:0,
				shopList:[]
			}
		},
		onLoad(option) {
			this.navIndex = option.type
		},
		methods: {
			changeCurrent(i){
				this.current = i
				this.mescroll.resetUpScroll(true)
			},
			changeNavIndex(i){
				this.navIndex = i
				this.mescroll.resetUpScroll(true)
			},
			init(page){
				this.$request({
					url:'myorder',
					data: {
						type:this.tabNav[this.navIndex].id,order_type:this.current == 1 ? 2 : 1
					},
					success: res => {
						this.shopList = res.order.list
						
						this.mescroll.endBySize(res.order.list.length, res.order.count)
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container{
		background:url($img1 + 'img/k1_1.png') no-repeat 0 0 / 100% auto,#2F2013;
		background-attachment: fixed;
		min-height: 100vh;
		
		.top1{
			width: 690rpx;
			margin: 0 auto;
			height: 68rpx;
			background: #F0EBE4;
			border-radius: 12rpx 12rpx 12rpx 12rpx;
			border: 2rpx solid #965538;
			padding:0 5rpx;
			
			.top1-1{
				width: 50%;
				height: 60rpx;
				line-height: 60rpx;
				text-align: center;
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 500;
				font-size: 32rpx;
				color: #965538;
				text-align: center;
				font-style: normal;
				text-transform: none;
			}
			
			.act{
				width: 50%;
				height: 60rpx;
				text-align: center;
				background: #FF6927;
				border-radius: 10rpx 10rpx 10rpx 10rpx;
				color: #fff;
			}
		}
		
		.tab{
			width: 690rpx;
			margin: 30rpx auto;
			display: flex;
			justify-content: space-between;
			
			.tab-1{
				width: 226rpx;
				height: 72rpx;
				background: #FFFCF8;
				border-radius: 12rpx 12rpx 12rpx 12rpx;
				border: 2rpx solid #965538;
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 500;
				font-size: 28rpx;
				color: #965538;
				line-height: 36rpx;
				text-align: center;
				font-style: normal;
				text-transform: none;
			}
			
			.act{
				background: #FFCD6A;
				box-shadow: inset 0rpx -4rpx 0rpx 0rpx #F2A66A;
				border-radius: 10rpx 10rpx 10rpx 10rpx;
				color: #FFFFFF;
			}
		}
		
		.item{
			width: 690rpx;
			margin: 20rpx auto;
			padding: 20rpx 30rpx;
			background: #FFFCF8;
			border-radius: 16rpx 16rpx 16rpx 16rpx;
			border: 2rpx solid #965538;
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 400;
			font-size: 24rpx;
			color: #666666;
			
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
						width: 172rpx;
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
