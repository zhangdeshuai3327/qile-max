<template>
	<view>
		<view class="container">
			<Header titleColor="#000000" backColor="#000000" title="物流详情"></Header>

			<!-- 订单卡片 - 显示多个商品 -->
			<view class="order-card">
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

			<!-- 物流 -->
			<view class="log w100 " v-if="tracesData.length > 0">
				<view class="content w100">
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
			
			<!-- 确认收货按钮 - 只在待收货状态(status=3)时显示 -->
			<view v-if="order && order.status === 3" class="confirm-btn-wrapper">
				<view class="confirm-btn" @tap="confirmReceipt">
					确认收货
				</view>
			</view>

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
				showAll: false,
				// 测试数据 - 用于UI验收
				tracesData: [
					{
						status: '【郑州市】快件已签收【郑州金水一部】',
						node_time: '2025-07-07 12:20:30',
						phone: '',
						statusName: '',
						isDelivered: true  // 测试已送达状态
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
				order: {
					totalCount: 3,  // 商品总数
					statusText: '已完成',  // 订单状态文本
					courier_name: '顺丰快递',
					courier_number: '254841569641548',
					status: 3,  // 测试数据：3=待收货，会显示确认收货按钮
					order_list: [  // 商品列表
						{
							imgurl: 'https://via.placeholder.com/160/FF6927/FFFFFF?text=商品1',
							title: '赏品名称商品名称赏品名称',
							num: 1
						},
						{
							imgurl: 'https://via.placeholder.com/160/FFC947/FFFFFF?text=商品2',
							title: '赏品名称商品名称赏品名称',
							num: 1
						},
						{
							imgurl: 'https://via.placeholder.com/160/FF7029/FFFFFF?text=商品3',
							title: '赏品名称商品名称赏品名称',
							num: 1
						}
					]
				}
			};
		},
		onLoad(options) {
			_A = this._A;
			if (options.id) {
				this.id = options.id;
				this.init()
			}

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
				// ========== 当前使用测试数据，待后端接口修复后启用以下代码 ==========
				// console.log('传递给接口的 order_id:', this.id)
				// 
				// this.$request({
				// 	url: 'express_detail',
				// 	data: {
				// 		order_id: this.id
				// 	},
				// 	success: res => {
				// 		this.order = res.order
				// 		
				// 		// 计算商品总数：遍历 order_list，累加每个商品的 num
				// 		if (this.order.order_list && this.order.order_list.length > 0) {
				// 			this.order.totalCount = this.order.order_list.reduce((total, item) => {
				// 				return total + (item.num || 0)
				// 			}, 0)
				// 		}
				// 		
				// 		// 根据 status 映射订单状态文本
				// 		// status = 2: 待发货, status = 3: 待收货, 其他: 已完成
				// 		if (this.order.status == 2) {
				// 			this.order.statusText = '待发货'
				// 		} else if (this.order.status == 3) {
				// 			this.order.statusText = '待收货'
				// 		} else {
				// 			this.order.statusText = '已完成'
				// 		}
				// 		
				// 		// 处理物流轨迹数据，转换字段名
				// 		const list = res.express?.result?.list || []
				// 		this.tracesData = list.map((trace) => {
				// 			return {
				// 				status: trace.AcceptStation || trace.status || '',
				// 				node_time: trace.AcceptTime || trace.node_time || '',
				// 				phone: trace.phone || '',
				// 				statusName: trace.statusName || '',
				// 				isDelivered: false
				// 			}
				// 		})
				// 		
				// 		// 判断第一条物流信息是否为已送达
				// 		if (this.tracesData.length > 0) {
				// 			const deliveredKeywords = ['签收', '已送达', '已签收', '已妥投', '已收货', '派送', '投递', '收件人']
				// 			const firstStatus = this.tracesData[0].status
				// 			this.tracesData[0].isDelivered = deliveredKeywords.some(keyword => firstStatus.includes(keyword))
				// 		}
				// 	}
				// })
				// ========== 接口代码结束 ==========
				
				console.log('当前使用测试数据展示UI效果')
			},
			
			/**
				@desc: 切换显示全部物流信息
			*/
			toggleShowAll() {
				this.showAll = !this.showAll
			},
			
			/**
				@desc: 确认收货
			*/
			confirmReceipt() {
				// 测试模式下的确认收货
				uni.showModal({
					title: '提示',
					content: '当前为测试模式，确认收货功能待后端接口修复后启用',
					showCancel: false
				})
				
				// ========== 待后端接口修复后启用以下代码 ==========
				// uni.showModal({
				// 	title: '提示',
				// 	content: '确认收货后将无法撤销，确定已收到货物吗？',
				// 	success: (res) => {
				// 		if (res.confirm) {
				// 			uni.showLoading({
				// 				title: '处理中...',
				// 				mask: true
				// 			})
				// 			
				// 			this.$request({
				// 				url: 'confirm_receipt',
				// 				data: {
				// 					order_id: this.id
				// 				},
				// 				success: res => {
				// 					uni.hideLoading()
				// 					uni.showToast({
				// 						title: '确认收货成功',
				// 						icon: 'success',
				// 						duration: 2000
				// 					})
				// 					setTimeout(() => {
				// 						uni.navigateBack({
				// 							delta: 1
				// 						})
				// 					}, 2000)
				// 				},
				// 				fail: err => {
				// 					uni.hideLoading()
				// 					uni.showToast({
				// 						title: '操作失败，请重试',
				// 						icon: 'none',
				// 						duration: 2000
				// 					})
				// 				}
				// 			})
				// 		}
				// 	}
				// })
				// ========== 接口代码结束 ==========
			}
		}
	}
</script>

<style lang="scss" scoped>
	/deep/ .u-navbar-title {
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
	
	/deep/ .u-line-1 {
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
		
		// 订单卡片 - 新样式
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
			min-height: 774rpx;
			margin: 0 auto 30rpx;
			padding: 30rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(196, 196, 196, 0.1216);
			border-radius: 24rpx;
			
			/deep/ .total-wrap:not(:last-child) .node-container {
				border-bottom: 1rpx solid #F5F5F5;
				padding-bottom: 20rpx;
			}
			
			/deep/ .node-desc {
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
		
		
		.confirm-btn-wrapper {
			width: 100%;
			display: flex;
			justify-content: center;
			padding: 40rpx 0;
			
			.confirm-btn {
				width: 344rpx;
				height: 92rpx;
				background: #FF6927;
				border-radius: 1076rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				font-size: 32rpx;
				font-weight: 500;
				color: #FFFFFF;
				cursor: pointer;
			}
		}
	}
</style>