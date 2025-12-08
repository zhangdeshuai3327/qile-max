<template>
	<view>
		<view class="container">
			<Header titleColor="#fff" backColor="#fff" title="物流详情"></Header>

			<view class="card w100 f-c mb15">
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
						<text class="mr20">
							快递单号：{{order.courier_number}}
						</text>

						<!-- 按钮-复制 -->
						<view class="btn_copy f-c-c" @tap="_A.copy(order.courier_number)">
							复制
						</view>
					</view>
				</view>
			</view>

			<!-- 物流 -->
			<view class="log w100 " v-if="tracesData.length > 0">
				<view class="content w100 ">
					<template v-for="(item, index) in tracesData">
						<trackNode :key="index" :is-first="index === tracesData.length - 1" :is-newest="index === 0"
							:is-main-node="false" :node-data="item"></trackNode>
					</template>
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
				tracesData: [
					// {
					// 	status: '包裹已被吴亦发同学签收', // 节点描述
					// 	time: '2019-10-24 15: 27: 16',
					// 	phone: '', // 电话
					// 	statusName: '已签收', // 节点标题
					// 	isMainNode: false // 是否主节点，主节点前方展示icon
					// },
					// {
					// 	status: '由派送员蔡小坤同志配送，电话：',
					// 	time: '2019-10-24 15: 26: 41',
					// 	phone: '16677778888',
					// 	statusName: '运输中',
					// 	isMainNode: false
					// },
					// {
					// 	status: '已到XXX小区快递点',
					// 	time: '2019-10-24 15: 26: 41',
					// 	phone: '',
					// 	statusName: '运输中',
					// 	isMainNode: false
					// },
					// {
					// 	status: '已到海宁集散中心',
					// 	time: '2019-10-24 15: 26: 18',
					// 	phone: '',
					// 	statusName: '运输中',
					// 	isMainNode: false
					// },
					// {
					// 	status: '已到杭州集散中心',
					// 	time: '2019-10-24 15: 26: 07',
					// 	phone: '',
					// 	statusName: '运输中',
					// 	isMainNode: false
					// },
					// {
					// 	status: '包裹已到达余杭区集散中心',
					// 	time: '2019-10-24 15: 25: 54',
					// 	phone: '',
					// 	statusName: '运输中',
					// 	isMainNode: false
					// },
					// {
					// 	status: '快递员已上门取件',
					// 	time: '2019-10-24 15: 25: 17',
					// 	phone: '',
					// 	statusName: '已揽收',
					// 	isMainNode: false
					// },
					// {
					// 	status: '等待快递员上门揽件',
					// 	time: '2019-10-24 15: 25: 00',
					// 	phone: '',
					// 	statusName: '已发货',
					// 	isMainNode: false
					// },
					// {
					// 	status: '您的包裹正在打包',
					// 	time: '2019-10-24 15: 24: 00',
					// 	phone: '',
					// 	statusName: '待发货',
					// 	isMainNode: false
					// },
					// {
					// 	status: '订单支付成功，等待商家发货',
					// 	time: '2019-10-24 15: 22: 30',
					// 	statusName: '已支付',
					// 	isMainNode: false
					// },
					// {
					// 	status: '订单提交成功',
					// 	time: '2019-10-24 15: 22: 00',
					// 	statusName: '已下单',
					// 	isMainNode: false
					// }
				],

				id: '',
				order: ''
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
				this.$request({
					url: 'express_detail',
					data: {
						order_id: this.id
					},
					success: res => {
						this.order = res.order
						this.tracesData = res.express.result.list
					}
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		.card {
			width: 690rpx;
			padding: 30rpx;
			background: #FFFCF8;
			border-radius: 16rpx 16rpx 16rpx 16rpx;
			border: 2rpx solid #965538;
			margin: 0 auto 30rpx;
			border-radius: 20rpx 20rpx 20rpx 20rpx;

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
						color: #1F1F1F;
					}
				}

				.info_b {
					font-size: 24rpx;
					font-weight: 400;
					color: #999999;
					line-height: 1;

					.btn_copy {
						width: 68rpx;
						height: 32rpx;
						border-radius: 20rpx 20rpx 20rpx 20rpx;
						border: 2rpx solid #FF8DA5;

						font-weight: 400;
						font-size: 20rpx;
						color: #FF8DA5;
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
		}
	}
</style>