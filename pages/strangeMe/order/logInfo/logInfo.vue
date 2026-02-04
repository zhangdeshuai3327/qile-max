<template>
	<view>
		<view class="container">
			<Header titleColor="#000000" backColor="#000000" title="物流详情"></Header>

			<!-- 盒库订单卡片 - 显示多个商品 -->
			<view v-if="type === 0" class="order-card">
				<!-- 顶部：共X件 状态 -->
				<view class="order-header">
					<view>
						<text>共 </text>
						<text class="count-number">{{order.totalCount || 0}}</text>
						<text> 件</text>
					</view>
					<text class="order-status-text">{{order.statusText || '已完成'}}</text>
				</view>
				
				<!-- 商品列表 - 横向滚动 -->
				<scroll-view v-if="order.order_list && order.order_list.length > 0" scroll-x="true" class="goods-scroll">
					<view class="goods-list">
						<view v-for="(item, index) in order.order_list" :key="index" class="goods-item">
							<view class="goods-image-wrapper">
								<image class="goods-image" :src="item.imgurl" mode="aspectFill"></image>
								<view class="goods-count">x{{item.num || 1}}</view>
							</view>
							<text class="goods-name">{{item.title}}</text>
						</view>
					</view>
				</scroll-view>
				
				<!-- 物流状态信息 -->
				<view class="logistics-info">
					<!-- 第一行：物流状态和快递公司 -->
					<view class="logistics-row">
						<view class="logistics-status">
							<text class="label">物流状态：</text>
							<text class="status-value">运输中</text>
						</view>
						<view class="logistics-company">
							<text class="label">快递公司：</text>
							<text class="value">{{order.courier_name}}</text>
						</view>
					</view>
					<!-- 第二行：快递单号 -->
					<view class="logistics-number">
						<text class="label">快递单号：</text>
						<text class="value">{{order.courier_number}}</text>
						<image class="copy-icon" :src="copyIcon" mode="aspectFit" @tap="_A.copy(order.courier_number)"></image>
					</view>
				</view>
			</view>
			
			<!-- 商城订单卡片 - 显示单个商品图片 -->
			<view v-else class="card w100 f-c mb15">
				<view class="img img-center mr25 relative" :style="{backgroundImage:`url(${order.imgurl})`}">
					<!-- <view class="count absolute f-c j-c">
						共计1件
					</view> -->
				</view>

				<view class="info f1">
					<view class="info_a mb37">
						<text>物流状态：</text>
						<text>运输中</text>
					</view>
					<view class="info_b mb37">
						<text>
							快递公司：{{order.courier_name}}
						</text>
					</view>

					<view class="info_b f-c">
						<text>快递单号：{{order.courier_number}}</text>

						<!-- 按钮-复制 -->
						<image class="copy-icon" :src="copyIcon" mode="aspectFit" @tap="_A.copy(order.courier_number)"></image>
					</view>
				</view>
			</view>

			<!-- 物流 -->
			<view class="log w100 " v-if="tracesData.length > 0">
				<view class="content w100 ">
					<template v-for="(item, index) in tracesData">
						<!-- 第一个已送达节点使用自定义样式 -->
						<view v-if="(showAll || index < 4) && index === 0 && item.isDelivered === true" :key="'custom-' + index" class="custom-delivered-node">
							<view class="node-left-wrapper">
								<view class="delivered-circle">
									<text class="delivered-text">收</text>
								</view>
								<view v-if="index < tracesData.length - 1" class="vertical-line"></view>
							</view>
							<view class="node-right-wrapper">
								<view class="node-desc-custom">{{item.status}}</view>
								<view class="node-time-custom">{{item.node_time}}</view>
							</view>
						</view>
						
						<!-- 其他节点使用原来的 trackNode 组件 -->
						<trackNode v-else-if="showAll || index < 4" :key="'node-' + index" :is-first="index === tracesData.length - 1" :is-newest="false"
							:is-main-node="false" :node-data="item"></trackNode>
					</template>
					
					<!-- 查看更多/收起按钮 - 样式类似物流节点 -->
					<view v-if="tracesData.length > 4" class="view-more-node">
						<view class="node-left">
							<view class="gray-circle"></view>
						</view>
						<view class="node-right" @tap="toggleShowAll">
							<text class="view-more-text">{{showAll ? '收起物流信息' : '查看更多物流信息'}}</text>
							<image class="view-more-icon" :class="{'rotate': showAll}" src="../../../../public/images/more.png" mode="aspectFit"></image>
						</view>
					</view>
				</view>
			</view>
			<u-empty v-else text="暂无物流信息" mode="data"></u-empty>

		</view>
	</view>
</template>

<script>
	var _A;
	import trackNode from '@/components/etherealwheat-track/trackNode.vue'
	export default {
		components: {
			trackNode
		},
		data() {
			return {
				copyIcon: require('@/public/images/copy.png'),
				showAll: false,  // 控制查看更多/收起
				type: 1,  // 来源类型：0=盒库（多商品），1=商城（单商品）
		/*		tracesData: [
					{
						status: '【郑州市】快件已签收【郑州金水一部】',
						node_time: '2025-07-07 12:20:30',
						phone: '',
						statusName: '已签收',
						isDelivered: true  // 标记为已送达
					},
					{
						status: '【郑州市】快件离开【郑州中专】已发往【郑州金水】',
						node_time: '2025-07-07 11:15:20',
						phone: '',
						statusName: '',
						isDelivered: false
					},
					{
						status: '【郑州市】快件已经到达【郑州中转】',
						node_time: '2025-07-07 10:05:15',
						phone: '',
						statusName: '',
						isDelivered: false
					},
					{
						status: '【保定市】【高碑店白沟】(0312-4969545)的自动分拣线-出港(13833072346)已揽收',
						node_time: '2025-07-07 08:30:10',
						phone: '',
						statusName: '',
						isDelivered: false
					},
					{
						status: '【石家庄市】快件已到达【石家庄转运中心】',
						node_time: '2025-07-06 22:10:05',
						phone: '',
						statusName: '',
						isDelivered: false
					},
					{
						status: '【北京市】快件离开【北京分拣中心】',
						node_time: '2025-07-06 18:20:00',
						phone: '',
						statusName: '',
						isDelivered: false
					},
					{
						status: '【北京市】快递员已上门取件',
						node_time: '2025-07-06 15:30:00',
						phone: '',
						statusName: '',
						isDelivered: false
					}
				],

				id: '',
			/*	order: {
					// 商城订单数据
					imgurl: 'https://via.placeholder.com/160',
					courier_name: '中通快递',
					courier_number: '75338194411234',
					
					// 盒库订单数据
					totalCount: 3,  // 商品总数
					statusText: '已完成',  // 订单状态文本
					order_list: [  // 商品列表（盒库用）
						{
							imgurl: 'https://via.placeholder.com/160/FF6927/FFFFFF?text=商品1',
							title: '商品名称商品名称',
							num: 1
						},
						{
							imgurl: 'https://via.placeholder.com/160/FFC947/FFFFFF?text=商品2',
							title: '商品名称商品名称',
							num: 1
						},
						{
							imgurl: 'https://via.placeholder.com/160/FF7029/FFFFFF?text=商品3',
							title: '商品名称商品名称',
							num: 1
						}
					]
				}*/
			};
		},
		onLoad(options) {
			_A = this._A;
			if (options.id) {
				this.id = options.id;
			}
			if (options.type !== undefined) {
				this.type = Number(options.type);  // 0=盒库（多商品），1=商城（单商品）
			}
			this.init()
		},
		onShow() {

		},
		onReady() {

		},
		methods: {
			/**
				@desc: 初始化
			*/
			init() {
				this.$request({
					url: 'express_detail',
					data: {
						order_id: this.id
					},
					success: res => {
						const orderData = res.order
						
						// 处理订单基础信息
						this.order = {
							...orderData,
							// 商城订单数据
							imgurl: orderData.order_list && orderData.order_list.length > 0 ? orderData.order_list[0].imgurl : '',
							courier_name: orderData.courier_name || '',
							courier_number: orderData.courier_number || '',
							
							// 盒库订单数据
							totalCount: orderData.order_list ? orderData.order_list.reduce((sum, item) => sum + (item.num || 0), 0) : 0,
							statusText: this.getStatusText(orderData.status),
							order_list: orderData.order_list || []
						}
						
						// 处理物流轨迹数据，标记第一个节点是否为已送达
						const list = res.express.result.list || []
						this.tracesData = list.map((item, index) => ({
							...item,
							isDelivered: index === 0 && (item.statusName === '已签收' || item.status.includes('已签收'))
						}))
					}
				})
			},
			
			/**
				@desc: 根据状态值获取状态文本
			*/
			getStatusText(status) {
				const statusMap = {
					2: '待发货',
					3: '待收货',
					4: '已完成'
				}
				return statusMap[status] || '未知状态'
			},
			
			/**
				@desc: 切换显示全部物流信息
			*/
			toggleShowAll() {
				this.showAll = !this.showAll
			}
		}
	}
</script>

<style lang="scss" scoped>
	::v-deep .u-navbar-title {
		width: 128rpx !important;
		height: 46rpx !important;
		font-family: Source Han Sans, Source Han Sans !important;
		font-weight: 500 !important;
		font-size: 32rpx !important;
		color: #000000 !important;
		line-height: 46rpx !important;
		text-align: center !important;
		font-style: normal !important;
		text-transform: none !important;
	}
	
	::v-deep .u-line-1 {
		font-family: Source Han Sans, Source Han Sans !important;
		font-weight: 500 !important;
		font-size: 32rpx !important;
		color: #000000 !important;
		line-height: 46rpx !important;
	}
	
	.container {
		background: linear-gradient(to bottom, rgba(255, 236, 220, 0.77) 0, rgba(255, 236, 220, 0.77) 548rpx, #F6F6F6 548rpx, #F6F6F6 100%);
		backdrop-filter: blur(266rpx);
		min-height: 100vh;
		
		.card {
			width: 690rpx;
			height: 212rpx;
			padding: 30rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(196, 196, 196, 0.1216);
			border-radius: 24rpx;
			margin: 0 auto 30rpx;

			.img {
				width: 160rpx;
				height: 160rpx;
				border-radius: 10rpx;

				.count {
					left: 0;
					bottom: 0;
					width: 160rpx;
					height: 36rpx;
					background: rgba(0, 0, 0, 0.6);
					border-radius: 0rpx 0rpx 10rpx 10rpx;
					font-size: 20rpx;
					font-weight: 400;
					color: #222;
					line-height: 1;
				}
			}

			.info {
				.info_a {
					font-size: 28rpx;
					font-weight: 400;
					line-height: 1;

					text:nth-child(1) {
						color: #333;
					}

					text:nth-child(2) {
						color: #FF6927;
					}
				}

				.info_b {
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 400;
					font-size: 24rpx;
					color: #3D3834;
					line-height: 34rpx;
					text-align: left;
					font-style: normal;
					text-transform: none;

					.copy-icon {
						width: 32rpx;
						height: 32rpx;
						margin-left: 12rpx;
					}
				}
			}
		}
		
		// 盒库订单卡片 - 多商品样式
		.order-card {
			width: 690rpx;
			margin: 0 auto 30rpx;
			padding: 30rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(196, 196, 196, 0.1216);
			border-radius: 24rpx;
			
			// 顶部：共X件 状态
			.order-header {
				display: flex;
				justify-content: space-between;
				align-items: center;
				margin-bottom: 20rpx;
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 400;
				font-size: 24rpx;
				color: #3D3834;
				line-height: 34rpx;
				
				.count-number {
					color: #FF6927;
				}
				
				.order-status-text {
					color: #A19F9D;
				}
			}
			
			// 商品列表横向滚动区域
			.goods-scroll {
				width: 100%;
				margin-bottom: 30rpx;
				white-space: nowrap;
				
				.goods-list {
					display: inline-flex;
					gap: 20rpx;
					
					.goods-item {
						display: inline-flex;
						flex-direction: column;
						align-items: center;
						width: 160rpx;
						
						.goods-image-wrapper {
							position: relative;
							width: 160rpx;
							height: 160rpx;
							border-radius: 16rpx;
							overflow: hidden;
							margin-bottom: 12rpx;
							
							.goods-image {
								width: 100%;
								height: 100%;
								border-radius: 16rpx;
							}
							
							.goods-count {
								position: absolute;
								bottom: 0;
								right: 0;
								padding: 4rpx 16rpx;
								background: rgba(0, 0, 0, 0.6);
								border-radius: 14rpx 0rpx 0rpx 0rpx;
								font-family: Source Han Sans, Source Han Sans;
								font-weight: 400;
								font-size: 20rpx;
								color: #FFFFFF;
								line-height: 28rpx;
							}
						}
						
						.goods-name {
							width: 160rpx;
							font-family: Source Han Sans, Source Han Sans;
							font-weight: 400;
							font-size: 24rpx;
							color: #3D3834;
							line-height: 34rpx;
							text-align: left;
							overflow: hidden;
							text-overflow: ellipsis;
							white-space: nowrap;
						}
					}
				}
			}
			
			// 物流状态信息
			.logistics-info {
				display: flex;
				flex-direction: column;
				gap: 20rpx;
				padding-top: 20rpx;
				border-top: 1rpx solid #F5F5F5;
				
				// 第一行：物流状态和快递公司
				.logistics-row {
					display: flex;
					justify-content: space-between;
					align-items: center;
				}
				
				.logistics-status {
					display: flex;
					align-items: center;
					
					.label {
						height: 40rpx;
						font-family: Source Han Sans, Source Han Sans;
						font-weight: 400;
						font-size: 28rpx;
						color: #3D3834;
						line-height: 40rpx;
						text-align: left;
						font-style: normal;
						text-transform: none;
					}
					
					.status-value {
						font-family: Source Han Sans, Source Han Sans;
						font-weight: 400;
						font-size: 28rpx;
						color: #FF6927;
						line-height: 40rpx;
					}
				}
				
				.logistics-company {
					display: flex;
					align-items: center;
					
					.label,
					.value {
						height: 34rpx;
						font-family: Source Han Sans, Source Han Sans;
						font-weight: 400;
						font-size: 24rpx;
						color: #A19F9D;
						line-height: 34rpx;
						text-align: left;
						font-style: normal;
						text-transform: none;
					}
				}
				
				.logistics-number {
					display: flex;
					align-items: center;
					font-family: Source Han Sans, Source Han Sans;
					font-size: 24rpx;
					line-height: 34rpx;
					
					.label {
						font-weight: 400;
						color: #3D3834;
					}
					
					.value {
						font-weight: 400;
						color: #3D3834;
					}
					
					.copy-icon {
						width: 32rpx;
						height: 32rpx;
						margin-left: 12rpx;
					}
				}
			}
		}

		.content {
			width: 690rpx;
			margin: 0 auto;
			padding: 30rpx;
			background: #FFFCF8;
			border-radius: 16rpx 16rpx 16rpx 16rpx;
			border: 2rpx solid #965538;
			border-radius: 20rpx 20rpx 20rpx 20rpx;
			
			::v-deep .total-wrap:not(:last-child) .node-container {
				border-bottom: 1rpx solid #F5F5F5;
				padding-bottom: 20rpx;
			}
			
			::v-deep .node-desc {
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 350;
				font-size: 28rpx;
				color: #3D3834;
				line-height: 40rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
				opacity: 1;
			}
			
			// 自定义已送达节点样式
			.custom-delivered-node {
				display: flex;
				margin-top: 6rpx;
				border-bottom: 1rpx solid #F5F5F5;
				padding-bottom: 20rpx;
				
				.node-left-wrapper {
					width: 44rpx;
					display: flex;
					flex-direction: column;
					align-items: center;
					margin-right: 24rpx;
					
					.delivered-circle {
						width: 54rpx;
						height: 54rpx;
						background: linear-gradient(90deg, #FFC947 0%, #FF7029 100%);
						border-radius: 50%;
						display: flex;
						align-items: center;
						justify-content: center;
						flex-shrink: 0;
						
						.delivered-text {
							font-family: Source Han Sans, Source Han Sans;
							font-weight: 500;
							font-size: 24rpx;
							color: #FFFFFF;
							line-height: 34rpx;
						}
					}
					
					.vertical-line {
						width: 2rpx;
						flex: 1;
						background-color: #dcdcdc;
						margin-top: 8rpx;
					}
				}
				
				.node-right-wrapper {
					flex: 1;
					padding-top: 8rpx;
					
					.node-desc-custom {
						font-family: Source Han Sans, Source Han Sans;
						font-weight: 350;
						font-size: 28rpx;
						color: #3D3834;
						line-height: 40rpx;
						margin-bottom: 8rpx;
					}
					
					.node-time-custom {
						font-size: 24rpx;
						color: #999999;
						line-height: 34rpx;
					}
				}
			}
			
			// 查看更多物流信息节点样式
			.view-more-node {
				display: flex;
				margin-top: 6rpx;
				padding-bottom: 20rpx;
				
				.node-left {
					width: 44rpx;
					display: flex;
					justify-content: center;
					align-items: flex-start;
					padding-top: 8rpx;
					margin-right: 38rpx;
					
					.gray-circle {
						width: 30rpx;
						height: 30rpx;
						background: #DDDDDD;
						border-radius: 50%;
						flex-shrink: 0;
					}
				}
				
				.node-right {
					flex: 1;
					display: flex;
					align-items: center;
					padding-top: 8rpx;
					cursor: pointer;
					
					.view-more-text {
						font-size: 28rpx;
						color: #FF7029;
						margin-right: 8rpx;
					}
					
					.view-more-icon {
						width: 24rpx;
						height: 24rpx;
						transition: transform 0.3s;
						
						&.rotate {
							transform: rotate(180deg);
						}
					}
				}
			}
		}
	}
</style>