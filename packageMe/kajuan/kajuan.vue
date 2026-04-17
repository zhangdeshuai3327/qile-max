<template>
	<view class="container">
		<Header backColor="#000000" titleColor='#000000' title="我的卡劵"></Header>
		
		<view class="tab">
			<view @click="changeNavIndex(index)" class="tab-1 f-c-c" :class="{'act':navIndex == index}" v-for="(item,index) in tabNav">
				{{item.title}}
			</view>
		</view>
		
		<view :key="index" v-for="(item,index) in list" class="item">
			<image class="item-bg" :src="$indexImg('kajuan.png')" mode="aspectFill"></image>
			
			<!-- 左侧价格 -->
			<view class="left-price">
				<view class="text1">￥{{parseInt(item.money)}}</view>
			</view>
			
			<!-- 右侧内容 -->
			<view class="right-content">
				<view class="title">{{item.title}}</view>
				<view class="time">{{item.end_time}}</view>
			</view>
			
			<!-- 立即使用按钮 -->
			<view v-if="navIndex == 0" @click="shiyong(item)" class="btn f-c-c">立即使用</view>
			
			<!-- 已使用按钮 -->
			<view v-if="navIndex == 1" class="btn-used f-c-c">已使用</view>
			
			<!-- 已过期标识 -->
			<image v-if="navIndex == 2" class="expired-img" :src="$indexImg('expired.png')" mode="aspectFit"></image>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				navIndex:0,
				tabNav:[{title:'可使用'},{title:'已使用'},{title:'已过期'}],
				list:[],
				type:'1',
				fromPage: ''
			}
		},
		onLoad(option) {
			this.type = option.type
			this.fromPage = option.from || ''
			this.init()
		},
		methods: {
			changeNavIndex(i){
				this.navIndex = i
				this.init()
			},
			shiyong(item) {
				// 1/2：从订单、支付等页选券，需回传上一页（URL 上 type 多为字符串，用 ==）
				if (this.type == 1 || this.type == 2) {
					const eventChannel = this.getOpenerEventChannel()
					const cid =
						item &&
						(item.id != null && item.id !== ''
							? item.id
							: item.coupon_id)
					if (this.fromPage === 'product_order_pay' && cid != null && cid !== '') {
						try {
							uni.setStorageSync('QILE_COUPON_SHOP_ORDER', {
								id: cid,
								t: Date.now()
							})
						} catch (e) {}
					}
					if (eventChannel) {
						try {
							eventChannel.emit('someEvent', item)
						} catch (e) {}
					}
					setTimeout(() => {
						uni.navigateBack()
					}, 50)
					return
				}
				uni.navigateBack()
				uni.navigateTo({
					url: '/pages/strangeHome/homeSearch/homeSearch'
				})
			},
			init(){
				this.$request({
					url: 'mycoupon',
					data: {
						type:this.navIndex + 1
					},
					success: res => {
						this.list = res
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container{
		.tab{
			width: 690rpx;
			margin: 0 auto;
			margin-bottom: 64rpx;
			display: flex;
			justify-content: flex-start;
			gap: 60rpx;
			padding: 0 30rpx;
			
			.tab-1{
				position: relative;
				width: 96rpx;
				height: 40rpx;
				font-family: Alimama ShuHeiTi, Alimama ShuHeiTi;
				font-weight: 700;
				font-size: 32rpx;
				color: #A19F9D;
				line-height: 40rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
			}
			
			.act{
				color: #3D3834;
				
				// 下划线
				&::after{
					content: '';
					position: absolute;
					left: 50%;
					transform: translateX(-50%);
					bottom: -8rpx;
					width: 48rpx;
					height: 8rpx;
					background: linear-gradient(90deg, #FFC947 0%, #FF7029 100%);
					border-radius: 0rpx;
				}
			}
		}
		
		.item{
			position: relative;
			width: 690rpx;
			height: 160rpx;
			margin: 0 auto;
			margin-top: 12rpx;
			overflow: hidden;
			border-radius: 24rpx;
			display: flex;
			align-items: center;
			padding: 0 30rpx;
			
			&:first-child{
				margin-top: 0;
			}
			
			.item-bg{
				position: absolute;
				top: 0;
				left: 0;
				width: 100%;
				height: 100%;
				z-index: 0;
				border-radius: 24rpx;
			}
			
			> view{
				position: relative;
				z-index: 1;
			}
			
			// 左侧价格区域
			.left-price{
				width: 100rpx;
				flex-shrink: 0;
				display: flex;
				align-items: center;
				justify-content: flex-start;
				
				.text1{
					font-family: D-DIN, D-DIN;
					font-weight: 700;
					font-size: 56rpx;
					color: #FF6927;
					line-height: 1;
					text-align: left;
				}
			}
			
			// 右侧内容
			.right-content{
				flex: 1;
				display: flex;
				flex-direction: column;
				justify-content: center;
				gap: 8rpx;
				margin-left: 30rpx;
				
				.title{
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 500;
					font-size: 32rpx;
					color: #3D3834;
					line-height: 44rpx;
				}
				
				.time{

					font-family: Source Han Sans, Source Han Sans;
					font-weight: 400;
					font-size: 24rpx;
					color: #A19F9D;
					line-height: 34rpx;
				}
			}
			
			.btn{
				width: 132rpx;
				height: 50rpx;
				background: #FF6927;
				border-radius: 1076rpx;
				flex-shrink: 0;
				margin-left: 20rpx;
				
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 350;
				font-size: 24rpx;
				color: #FFFFFF;
				line-height: 34rpx;
				text-align: center;
			}
			
			.btn-used{
				width: 132rpx;
				height: 50rpx;
				background: #EEEEEE;
				border-radius: 1076rpx;
				flex-shrink: 0;
				margin-left: 20rpx;
				
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 350;
				font-size: 24rpx;
				color: #A19F9D;
				line-height: 34rpx;
				text-align: center;
				font-style: normal;
				text-transform: none;
			}
			
			.expired-img{
				width: 132rpx;
				height: 132rpx;
				flex-shrink: 0;
				margin-left: 20rpx;
			}
		}
	}
</style>
