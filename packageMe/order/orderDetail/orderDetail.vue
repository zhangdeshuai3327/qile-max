<template>
	<view class="container">
		<Header backColor="#000000" titleColor='#000000' :title="detail.status == 2 ? '待发货' : detail.status == 3 ? '待收货' : '已完成'"></Header>
		
		<!-- <view class="box3 f-j-c">
			<view>暂无地址</view>
			<view><image style="width: 30rpx;height: 30rpx;" :src="$indexImg('img/k84.png')" mode=""></image></view>
		</view> -->
		
		<view
			class="box3 f-j-c"
			:class="{ 'box3-address-clickable': canEditOrderAddress }"
			@click="onAddressBarClick"
		>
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
		
		<view v-if="detail.order_list && detail.order_list.length > 1" class="item relative">
			<view class="f-j-c">
				<view>申请时间：{{detail.addtime}}</view>
			</view>
			<scroll-view scroll-x="true" style="margin-top: 23rpx;">
				<view class="con-list f-c">
					<view v-for="(item, index) in detail.order_list" :key="index" class="con-item">
						<view class="image1 relative">
							<image v-if="item.order_type == 2" class="absolute" :class="item.shang_id >= 14 ? 'image3_2' : 'image3_1' " :src="$indexImg('img/w' + item.shang_id + '.png')" mode=""></image>
							<image v-else-if="item.order_type == 3" class="image3 absolute" :src="$indexImg('img/p' + item.shang_id + '.png')" mode=""></image>
							<image :src="item.imgurl" mode=""></image>
						
							<view class="absolute back">x{{item.num}}</view>
						</view>
						<view class="title">{{item.title}}</view>
					</view>
				</view>
			</scroll-view>
		</view>
		
		<view v-else-if="detail.order_list && detail.order_list.length === 1" class="item relative">
			<view class="f-j-c">
				<view>申请时间：{{detail.addtime}}</view>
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
						<view class="tex2 mt12">品类:{{getCategoryName(detail.order_list[0].order_type)}}</view>
					</view>
					<view class="f-j-c">
						<view class="tex3">{{detail.order_list[0].price}}积分</view>
						<view class="tex2">x{{detail.order_list[0].num}}</view>
					</view>
				</view>
			</view>
		</view>
		
		<view v-else class="item relative">
			<view class="f-j-c">
				<view>申请时间：{{detail.addtime}}</view>
			</view>
			<view class="empty-tip">暂无商品信息</view>
		</view>
		
		<view class="box4 f-j-c">
			<view class="w100">
				<view class="order-info-text f-c">
					<text>订单编号：{{detail.order_num}}</text>
					<image 
						class="copy-btn" 
						style="width: 28rpx;height: 32rpx;margin-left: 12rpx;" 
						:src="$indexImg('img/k125.png')" 
						mode="" 
						@click="copyOrderNum">
					</image>
				</view>
			<view class="order-info-text mt12">订单时间：{{detail.addtime}}</view>
			<!-- 待收货和已完成状态显示发货时间 -->
			<view v-if="detail.status == 3 || detail.status == 4" class="order-info-text mt12">发货时间：{{detail.ship_time || detail.addtime}}</view>
			<!-- 待收货和已完成状态显示物流单号 -->
			<view v-if="detail.status == 3 || detail.status == 4" class="order-info-text f-c mt12">
				<text>物流单号：{{detail.express_no || 'SF' + detail.order_num}}</text>
				<image 
					class="copy-btn" 
					style="width: 28rpx;height: 32rpx;margin-left: 12rpx;" 
					:src="$indexImg('img/k125.png')" 
					mode="" 
					@click="copyExpressNo">
				</image>
			</view>
			<!-- 已完成状态显示收货时间 -->
			<view v-if="detail.status == 4" class="order-info-text mt12">收货时间：{{detail.receive_time || detail.addtime}}</view>
			</view>
		</view>
		
		<!-- 待收货状态显示底部按钮 -->
		<view v-if="detail.status == 3" class="bottom-buttons">
			<view class="btn-view-logistics" @click="viewLogistics">查看物流</view>
			<view class="btn-confirm-receipt" @click="confirmReceipt">确认收货</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				order_id:'',
				order_status: '',  // 从列表页传入的订单状态
			// 初始化为对象结构，避免显示 undefined
			detail: {
				name: '',
				mobile: '',
				province: '',
				city: '',
				county: '',
				address: '',
				addtime: '',
				status: '',
				order_num: '',
				ship_time: '',  // 发货时间
				express_no: '',  // 物流单号
				receive_time: '',  // 收货时间
				order_list: []
			}
			}
		},
		onLoad(option) {
			this.order_id = option.order_id
			this.order_status = option.status || 2  // 接收订单状态，默认为待发货
			this.init()
		},
		computed: {
			/** 仅待发货可改收货地址（与详情 status 一致） */
			canEditOrderAddress() {
				return Number(this.detail.status) === 2;
			},
			getCategoryName() {
				const categoryList = [{title:'盒库',id:1},{title:'商城',id:2},{title:'许愿',id:3}];
				return (order_type) => {
					const category = categoryList.find(item => item.id == order_type);
					return category ? category.title : '高达';
				};
			}
		},
		methods: {
			init(){
				// ===========================================
				// 开发调试用的模拟数据
				// ===========================================
				
				// 场景1：待发货订单（status = 2）
				//const mockDataPending = {
				//	data: {
					//	name: '李某人',
					//	mobile: '15000002365',
					//	province: '河南省',
					//	city: '郑州市',
					//	county: '金水区',
					//	address: '文化路佳合广场3座',
					//	addtime: '2023-08-30 12:30:45',
					//	status: 2,  // 待发货
					//	order_num: '231655134561232212132547',
					//	order_list: [
					//		{
					//			imgurl: 'https://via.placeholder.com/172/6B9EFF/FFFFFF?text=商品',
					//			title: '万代RG突击自由强袭红异端高达',
					//			price: '59.9',
					//			num: 6,
					//			order_type: 2,
					//			shang_id: 10
					//		}
					//	]
					//	}
					//};
				
				// 场景2：待收货订单（status = 3）
				//const mockDataShipping = {
				//	data: {
						//	name: '李某人',
						//	mobile: '15000002365',
						//	province: '河南省',
						//	city: '郑州市',
						//	county: '金水区',
						//	address: '文化路佳合广场3座',
						//	addtime: '2023-08-30 12:30:45',
						//	status: 3,  // 待收货
						//	order_num: '231655134561232212132547',
						//	ship_time: '2023-08-30 12:30:45',  // 发货时间
						//	express_no: 'SF165513456123222121325 47',  // 物流单号
						//	order_list: [
						//		{
						//		imgurl: 'https://via.placeholder.com/172/6B9EFF/FFFFFF?text=商品',
						//		title: '万代RG突击自由强袭红异端高达',
						//		price: '59.9',
						//		num: 6,
						//		order_type: 2,
						//		shang_id: 10
						//	}
						//	]
					//	}
					//};
				
			// 场景3：已完成订单（status = 4）
			//const mockDataCompleted = {
				//data: {
					//	name: '李某人',
					//	mobile: '15000002365',
					//	province: '河南省',
					//	city: '郑州市',
					//	county: '金水区',
					//	address: '文化路佳合广场3座',
					//	addtime: '2023-08-30 12:30:45',
					//	status: 4,  // 已完成
					//	order_num: '231655134561232212132547',
					//	ship_time: '2023-08-30 12:30:45',  // 发货时间
					//	express_no: 'SF165513456123222121325 47',  // 物流单号
					//	receive_time: '2023-08-30 12:30:45',  // 收货时间
					//	order_list: [
					//	{
						//		imgurl: 'https://via.placeholder.com/172/6B9EFF/FFFFFF?text=商品',
						//	title: '万代RG突击自由强袭红异端高达',
						//	price: '59.9',
						//	num: 6,
						//	order_type: 2,
						//	shang_id: 10
						//	}
						//	]
					//	}
					//};
			
			// 场景4：多商品订单（测试横向滚动）
			//	const mockDataMultiple = {
				//data: {
					//	name: '李四',
					//	mobile: '13900139000',
					//	province: '北京市',
					//	city: '北京市',
					//	county: '朝阳区',
					//	address: '建国路88号SOHO现代城A座1208室',
					//	addtime: '2024-04-19 15:20:00',
					//	status: Number(this.order_status),  // 根据传入状态
					//	order_num: '202404190002',
					//	ship_time: '2024-04-19 16:30:00',
					//	express_no: 'SF202404190002',
					//	receive_time: '2024-04-20 10:15:00',  // 收货时间
					//	order_list: [
					//	{
							//imgurl: 'https://via.placeholder.com/172/FF6927/FFFFFF?text=商品1',
							//	title: '万代RG突击自由',
							//	price: '99.9',
							//	num: 1,
							//	order_type: 2,
							//	shang_id: 10
					//	},
					//	{
							//imgurl: 'https://via.placeholder.com/172/FFC947/FFFFFF?text=商品2',
							//	title: '高达模型套装',
							//	price: '129.9',
							//	num: 2,
							//	order_type: 2,
							//	shang_id: 15
					//	},
					//	{
							//imgurl: 'https://via.placeholder.com/172/FF7029/FFFFFF?text=商品3',
							//	title: '限定版手办',
							//	price: '199.9',
							//	num: 1,
							//	order_type: 3,
							//	shang_id: 5
					//	},
					//	{
							//imgurl: 'https://via.placeholder.com/172/FFD54B/FFFFFF?text=商品4',
							//	title: '机动战士高达',
						//	price: '89.9',
						//	num: 3,
						//	order_type: 2,
						//	shang_id: 8
							//},
						//]
					//}
				//	}
			//	}
			//};
			
			// 根据订单状态选择对应的测试数据
		//	if (this.order_status == 2) {
				// 待发货
		//		this.detail = mockDataPending.data;
		//	} else if (this.order_status == 3) {
				// 待收货
		//		this.detail = mockDataShipping.data;
		//	} else if (this.order_status == 4) {
				// 已完成
			//	this.detail = mockDataCompleted.data;
		//	} else {
				// 默认使用待发货数据
		//		this.detail = mockDataPending.data;
		//	}
				
			// ===========================================
			// 生产环境取消下面的注释，注释掉上面的模拟数据
			// 注意：请与后端确认返回结构是 res.data 还是 res.order
			// ===========================================
			 this.$request({
				url:'myorder_detail',
			 	data: {
					order_id:this.order_id
			 	},
			 	success: res => {
			 		const raw = res.data || res.order || {};
			 		this.detail = {
			 			...raw,
			 			order_list: Array.isArray(raw.order_list) ? raw.order_list : []
			 		};
			 	}
			 });
			},

			/**
			 * 点击地址栏：待发货订单跳转地址列表选择，回写订单收货地址
			 */
			onAddressBarClick() {
				if (!this.canEditOrderAddress) return;
				const that = this;
				uni.navigateTo({
					url: '/packageMe/address/address?type=2',
					events: {
						someEvent(data) {
							if (!data || data.id == null || data.id === '') return;
							that.applyOrderAddress(data.id);
						}
					}
				});
			},
			applyOrderAddress(addressId) {
				// 接口名需与后端一致；参数：order_id、address_id
				this.$request({
					url: 'myorder_address_edit',
					data: {
						order_id: this.order_id,
						address_id: addressId
					},
					success: () => {
						uni.showToast({
							title: '地址已更新',
							icon: 'success'
						});
						this.init();
					}
				});
			},
		
			/**
				@desc: 查看物流
			*/
			viewLogistics() {
				// 跳转到物流详情页面
				this._A.go(`pages/strangeMe/order/logInfo/logInfo?id=${this.order_id}&type=1`)
			},
			
			/**
				@desc: 确认收货
			*/
			confirmReceipt() {
				uni.showModal({
					title: '提示',
					content: '确认收货后订单将完成，确定要确认收货吗？',
					success: (res) => {
						if (res.confirm) {
							// 调用确认收货接口
							this.$request({
								url: 'confirm_receipt',
								data: {
									order_id: this.order_id
								},
								success: res => {
									uni.showToast({
										title: '确认收货成功',
										icon: 'success'
									})
									// 刷新页面数据
									setTimeout(() => {
										this.init()
									}, 1500)
								}
							})
						}
					}
				})
			},
			
			/**
				@desc: 复制订单编号
			*/
			copyOrderNum() {
				uni.setClipboardData({
					data: this.detail.order_num,
					success: () => {
						uni.showToast({
							title: '订单编号已复制',
							icon: 'success'
						})
					}
				})
			},
			
			/**
				@desc: 复制物流单号
			*/
			copyExpressNo() {
				const expressNo = this.detail.express_no || 'SF' + this.detail.order_num
				uni.setClipboardData({
					data: expressNo,
					success: () => {
						uni.showToast({
							title: '物流单号已复制',
							icon: 'success'
						})
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	// 覆盖 Header 组件标题样式
	::v-deep .u-navbar-title {
		width: 96rpx !important;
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
	
	.container{
		background: linear-gradient(to bottom, rgba(255, 236, 220, 0.77) 0, rgba(255, 236, 220, 0.77) 548rpx, #F6F6F6 548rpx, #F6F6F6 100%);
		backdrop-filter: blur(266rpx);
		min-height: 100vh;
		padding-bottom: 140rpx;  // 为底部按钮留出空间
		
		.box3{
			padding: 30rpx 25rpx;
			width: 690rpx;
			min-height: 140rpx;  // 改为最小高度，自适应内容
			margin: 0 auto 20rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(196, 196, 196, 0.1216);
			border-radius: 24rpx;
			box-sizing: border-box;

			&.box3-address-clickable:active {
				opacity: 0.92;
			}
			
			.receiver-name{
				// 去掉固定宽度，让姓名自适应
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 500;
				font-size: 32rpx;
				color: #3D3834;
				line-height: 46rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
				white-space: nowrap;  // 姓名不换行
			}
			
			.receiver-phone{
				// 去掉固定宽度
				margin-left: 20rpx;
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 350;
				font-size: 28rpx;
				color: #A19F9D;
				line-height: 40rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
				white-space: nowrap;  // 手机号不换行
			}
			
			.address-text{
				// 去掉固定宽度和高度，允许换行
				max-width: 590rpx;  // 设置最大宽度，留出右侧箭头空间
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 350;
				font-size: 24rpx;
				color: #A19F9D;
				line-height: 34rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
				word-wrap: break-word;  // 允许单词内换行
				word-break: break-all;  // 允许在任意字符间换行
			}
		}
		
		.box4{
			padding: 30rpx 25rpx;
			width: 690rpx;
			min-height: 138rpx;  // 改为最小高度
			margin: 0 auto 20rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(196, 196, 196, 0.1216);
			border-radius: 24rpx;
			box-sizing: border-box;
			
			.order-info-text{
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 400;
				font-size: 24rpx;
				color: #3D3834;
				line-height: 34rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
				word-wrap: break-word;  // 订单号过长时换行
			}
			
			.copy-btn {
				cursor: pointer;
				transition: opacity 0.3s;
				
				&:active {
					opacity: 0.6;
				}
			}
		}
		
		.item{
			width: 690rpx;
			min-height: 212rpx;  // 改为最小高度，自适应内容
			margin: 20rpx auto;
			
			.empty-tip{
				padding: 40rpx 0;
				font-size: 28rpx;
				color: #999999;
				text-align: center;
			}
			padding: 20rpx 30rpx;
			background: #FFFFFF;
			box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(196, 196, 196, 0.1216);
			border-radius: 24rpx;
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 400;
			font-size: 24rpx;
			color: #666666;
			box-sizing: border-box;
			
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
						width: 172rpx;
						font-family: Source Han Sans CN, Source Han Sans CN;
						font-weight: 600;
						font-size: 24rpx;
						color: #35302D;
						line-height: 34rpx;
						margin-top: 8rpx;
						// 最多显示2行，超出显示省略号
						display: -webkit-box;
						-webkit-box-orient: vertical;
						-webkit-line-clamp: 2;
						overflow: hidden;
						text-overflow: ellipsis;
						word-break: break-all;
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
					line-height: 40rpx;
					// 最多显示2行，超出显示省略号
					display: -webkit-box;
					-webkit-box-orient: vertical;
					-webkit-line-clamp: 2;
					overflow: hidden;
					text-overflow: ellipsis;
					word-break: break-all;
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
					flex: 1;
					min-height: 162rpx;
					margin-left: 20rpx;
					display: flex;
					flex-flow: column;
					justify-content: space-between;
				}
			}
		}
		
		// 底部按钮区域
		.bottom-buttons {
			position: fixed;
			bottom: 0;
			left: 0;
			right: 0;
			height: 120rpx;
			background: #FFFFFF;
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 20rpx 30rpx;
			box-shadow: 0rpx -4rpx 12rpx 0rpx rgba(196, 196, 196, 0.1);
			padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
			
		.btn-view-logistics {
			width: 296rpx;
			height: 92rpx;
			background: #FFDBCB;
			border-radius: 1076rpx;
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 500;
			font-size: 36rpx;
			color: #FF6927;
			line-height: 52rpx;
			text-align: center;
			font-style: normal;
			text-transform: none;
			display: flex;
			align-items: center;
			justify-content: center;
		}
			
		.btn-confirm-receipt {
			width: 344rpx;
			height: 92rpx;
			background: #FF6927;
			border-radius: 1076rpx;
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 500;
			font-size: 36rpx;
			color: #FFFFFF;
			line-height: 52rpx;
			text-align: center;
			display: flex;
			align-items: center;
			justify-content: center;
		}
		}
	}
</style>
