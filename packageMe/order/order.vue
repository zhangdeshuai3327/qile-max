<template>
	<view class="container">
		<Header backColor="#000000" titleColor='#000000' title="我的订单"></Header>
		
		<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">
			
			<view class="top1 f-c">
				<view @click="changeNavIndex(index)" class="top1-1" :class="{'act':navIndex == index}" v-for="(item,index) in tabNav">
					{{item.title}}
				</view>
			</view>
			
			<view class="top2 f-c">
				<view @click="changeCategory(index)" class="top2-1" :class="{'act2':categoryIndex == index}" v-for="(item,index) in categoryList" :key="index">
					{{item.title}}
				</view>
			</view>
			
		<view v-for="(item,index) in shopList" :key="index">
			<view v-if="item.order_list.length>1" class="item relative" :style="{minHeight: categoryIndex == 0 ? '310rpx' : '400rpx'}" @click="(categoryIndex == 0 && navIndex == 0) || navIndex == 2 ? _A.go('pages/strangeMe/order/orderDetail/orderDetail?order_id=' + item.id + '&status=' + tabNav[navIndex].id) : ''">
					<view class="f-j-c">
						<view>申请时间：{{item.addtime}}</view>
						<view class="order-status" :style="{color: navIndex == 2 ? '#A19F9D' : '#FF7029'}">{{tabNav[navIndex].title}}</view>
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
					<!-- 底部按钮：仅待发货-盒库不显示按钮，其他都显示 -->
					<view v-if="navIndex != 2 && !(categoryIndex == 0 && navIndex == 0)" class="bot f-c">
						<view @tap.stop="_A.go(`pages/strangeMe/order/logInfo/logInfo?id=${item.id}&type=${categoryIndex}`)" v-if="navIndex == 1" class="btn f-c-c ml20">查看物流</view>
						<view @click.stop="_A.go('pages/strangeMe/order/orderDetail/orderDetail?order_id=' + item.id + '&status=' + tabNav[navIndex].id)" class="btn1 f-c-c ml20">查看详情</view>
					</view>
				</view>
		
		<view v-else class="item relative" :style="{minHeight: categoryIndex == 0 ? '310rpx' : '400rpx'}" @click="(categoryIndex == 0 && navIndex == 0) || navIndex == 2 ? _A.go('pages/strangeMe/order/orderDetail/orderDetail?order_id=' + item.id + '&status=' + tabNav[navIndex].id) : ''">
				<view class="f-j-c">
					<view>申请时间：{{item.addtime}}</view>
					<view class="order-status" :style="{color: navIndex == 2 ? '#A19F9D' : '#FF7029'}">{{tabNav[navIndex].title}}</view>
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
							<view class="tex2 mt12">品类:{{getCategoryName(item.order_list[0].order_type)}}</view>
						</view>
						<view class="f-j-c">
							<view class="tex3">{{item.order_list[0].price}}积分</view>
							<view class="tex2">x{{item.order_list[0].num || 1}}</view>
						</view>
					</view>
				</view>
				<!-- 底部按钮：仅待发货-盒库不显示按钮，其他都显示 -->
				<view v-if="navIndex != 2 && !(categoryIndex == 0 && navIndex == 0)" class="bot f-c">
					<view @tap.stop="_A.go(`pages/strangeMe/order/logInfo/logInfo?id=${item.id}&type=${categoryIndex}`)" v-if="navIndex == 1" class="btn f-c-c ml20">查看物流</view>
					<view @click.stop="_A.go('pages/strangeMe/order/orderDetail/orderDetail?order_id=' + item.id + '&status=' + tabNav[navIndex].id)" class="btn1 f-c-c ml20">查看详情</view>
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
				tabNav:[{title:'待发货',id:2},{title:'待收货',id:3},{title:'已完成',id:4}],
				navIndex:0,
				categoryList:[{title:'盒库',id:1},{title:'商城',id:2},{title:'许愿',id:3}],
				categoryIndex:1,
				shopList:[]
			}
		},
		onLoad(option) {
			this.navIndex = option.type || 0
		},
		computed: {
			// 根据order_type获取分类名称
			getCategoryName() {
				return (order_type) => {
					const category = this.categoryList.find(item => item.id == order_type);
					return category ? category.title : '高达';
				}
			}
		},
		methods: {
			changeNavIndex(i){
				this.navIndex = i
				this.mescroll.resetUpScroll(true)
			},
			changeCategory(i){
				this.categoryIndex = i
				this.mescroll.resetUpScroll(true)
			},
			init(page){
				const type = this.tabNav[this.navIndex].id;
				const order_type = this.categoryList[this.categoryIndex].id;
				this.$request({
					url: 'myorder',
					method: 'GET',
					data: {
						type,
						order_type,
						page: page.num
					},
				success: res => {
					// 兼容多种后端返回结构：res.order.list / res.list / res.data.list
					let list = (res.order && res.order.list) ? res.order.list
						: (Array.isArray(res.list) ? res.list : (res.data && Array.isArray(res.data.list) ? res.data.list : []));
					
					// 前端筛选：确保只显示符合当前order_type的商品
					const currentOrderType = this.categoryList[this.categoryIndex].id;
					
					list = list.map(item => {
						if (item.order_list && Array.isArray(item.order_list)) {
							// 过滤订单列表中的商品，只保留符合当前筛选条件的
							const filteredOrderList = item.order_list.filter(orderItem => {
								return orderItem.order_type == currentOrderType;
							});
							
							// 如果过滤后订单列表为空，则整个订单项不显示
							if (filteredOrderList.length === 0) {
								return null;
							}
							
							return {
								...item,
								order_list: filteredOrderList
							};
						}
						return item;
					}).filter(item => item !== null);
					
					const count = (res.order && res.order.count != null) ? res.order.count
						: (res.count != null ? res.count : (res.data && res.data.count != null ? res.data.count : list.length));
					if (page.num === 1) {
						this.shopList = list;
					} else {
						this.shopList = this.shopList.concat(list);
					}
					this.mescroll.endBySize(list.length, count);
				},
					fail: () => {
						if (page.num === 1) {
							this.shopList = [];
						}
						this.mescroll.endBySize(0, 0);
					}
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container{
		position: relative;
		background: linear-gradient(180deg, #FFECDC 0%, #FFECDC 400rpx, #F6F6F6 548rpx, #F6F6F6 100%);
		min-height: 100vh;
		
		&::before{
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			right: 0;
			height: 548rpx;
			background: linear-gradient(180deg, rgba(255, 236, 220, 0.8) 0%, rgba(246, 246, 246, 0) 100%);
			filter: blur(266rpx);
			z-index: 0;
		}
		
		::v-deep mescroll-body{
			position: relative;
			z-index: 1;
		}
		
		::v-deep .u-navbar{
			position: relative;
			z-index: 1;
		}
		
		.top1{
			width: 690rpx;
			margin: 44rpx auto 0 auto;
			height: 68rpx;
			padding:0 5rpx;
			gap: 60rpx;
			position: relative;
			z-index: 1;
			
			.top1-1{
				width: 96rpx;
				height: 54rpx;
				line-height: 40rpx;
				text-align: left;
				font-family: Alimama ShuHeiTi, Alimama ShuHeiTi;
				font-weight: 700;
				font-size: 32rpx;
				color: #A19F9D;
				font-style: normal;
				text-transform: none;
				position: relative;
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: flex-start;
			}
			
			.act{
				color: #000000;
				
				&::after{
					content: '';
					position: absolute;
					bottom: 0;
					left: 50%;
					transform: translateX(-50%);
					width: 48rpx;
					height: 8rpx;
					background: linear-gradient(90deg, #FFC947 0%, #FF7029 100%);
					border-radius: 0rpx;
				}
			}
		}
		
		.top2{
			width: 690rpx;
			margin: 24rpx auto 0 auto;
			height: 68rpx;
			padding:0 5rpx;
			gap: 24rpx;
			position: relative;
			z-index: 1;
			
			.top2-1{
				width: 96rpx;
				height: 42rpx;
				line-height: 42rpx;
				text-align: center;
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 500;
				font-size: 28rpx;
				color: #666666;
				background: #FFFFFF;
				border-radius: 1182rpx;
			}
			
			.act2{
				background: linear-gradient(270deg, #FFD54B 0%, #FF6927 100%);
				box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(255, 105, 39, 0.3);
				color: #FFFFFF;
				font-weight: 600;
			}
		}
		
	.item{
		width: 690rpx;
		min-height: 310rpx;
		margin: 16rpx auto;
		padding: 20rpx 30rpx 80rpx 30rpx;  // 增加底部padding为按钮留出空间
		background: #FFFFFF;
		box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(196, 196, 196, 0.1216);
		border-radius: 24rpx 24rpx 24rpx 24rpx;
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 400;
		font-size: 24rpx;
		color: #666666;
		position: relative;
		z-index: 1;
		box-sizing: border-box;
			
			.order-status{
				width: 72rpx;
				height: 34rpx;
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 500;
				font-size: 24rpx;
				color: #FF7029;
				line-height: 34rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
			}
			
			.bot{
				position: absolute;
				right: 20rpx;
				bottom: 20rpx;
				
				.btn{
					width: 160rpx;
					height: 50rpx;
					background: #EEEEEE;
					border-radius: 644rpx;
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 400;
					font-size: 24rpx;
					color: #3D3834;
					line-height: 34rpx;
					text-align: center;
					font-style: normal;
					text-transform: none;
				}
				
				.btn1{
					width: 160rpx;
					height: 50rpx;
					background: #FFE8DC;
					border-radius: 644rpx;
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 400;
					font-size: 24rpx;
					color: #FF7029;
					line-height: 34rpx;
					text-align: center;
					font-style: normal;
					text-transform: none;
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
