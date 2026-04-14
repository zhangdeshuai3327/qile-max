<template>
	<view class="container">
		<Header backColor="#000000" titleColor='#000000' title="钻石明细"></Header>
		
		<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">
			<view class="tab">
				<view @click="changeNavIndex(index)" class="tab-1 f-c-c" :class="{'act':navIndex == index}" v-for="(item,index) in tabNav" :key="'tab-' + index">
					{{item.title}}
				</view>
			</view>
			
		<view :key="index" v-for="(item,index) in list" class="item">
			<view class="item-left">
				<view class="text1">{{item.type}}</view>
				<view class="text2">{{item.addtime}}</view>
			</view>
			<view class="text3" :class="item.change > 0 ? 'text3-add' : 'text3-reduce'">
				{{item.change}}
			</view>
		</view>
		</mescroll-body>
		
		<!-- #ifndef MP-WEIXIN -->
		<view class="chongzhi-wrapper" v-if="user_info.is_chongzhi == 1">
			<view @click="_A.go('pages/strangeMe/chongzhi/chongzhi')" class="chongzhi-btn">
				去充值
			</view>
		</view>
		<!-- #endif -->
	</view>
</template>

<script>
	export default {
		data() {
			return {
				navIndex:0,
				tabNav:[{title:'全部'},{title:'收入'},{title:'支出'}],
				list:[],
				user_info:{}
			}
		},
		onLoad() {
			this.getUserInfo()
		},
		methods: {
			getUserInfo(){
				this.$request({
					url:'user',
					data: {},
					success: res => {
						this.user_info = res.userinfo
					}
				})
			},
			changeNavIndex(i){
				this.navIndex = i
				this.mescroll.resetUpScroll(true)
			},
			init(page){
				this.$request({
					url: 'profit_stone',
					data: {
						page:page.num,
						status:this.navIndex
					},
					success: res => {
						
						if(page.num == 1){
							this.list = res.profit.list
						}else{
							this.list.push(...res.profit.list)
						}
						
						this.mescroll.endBySize(res.profit.list.length, res.profit.count)
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container{
		padding-bottom: 160rpx;
		min-height: 100vh;
		background: linear-gradient(180deg, #FFECDC 0%, #FFECDC 282rpx, #FFFFFF 282rpx, #FFFFFF 100%);

		.tab{
			width: 690rpx;
			margin: 0 auto;
			display: flex;
			justify-content: flex-start;
			flex-wrap: nowrap;
			gap: 48rpx;
			margin-top: 48rpx;
			padding-bottom: 50rpx;
		
		.tab-1{
			position: relative;
			width: fit-content;
			height: 40rpx;
			flex-shrink: 0;
			white-space: nowrap;
			font-family: Alimama ShuHeiTi, Alimama ShuHeiTi;
			font-weight: 700;
			font-size: 32rpx;
			color: #A19F9D;
			line-height: 40rpx;
			text-align: left;
			font-style: normal;
			text-transform: none;
			padding-bottom: 10rpx;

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
				border-radius: 4rpx;
			}
		}
	}
		
		.chongzhi-wrapper{
			position: fixed;
			bottom: 0;
			left: 0;
			right: 0;
			width: 100%;
			padding: 20rpx 0 40rpx;
			background: #FFFFFF;
			display: flex;
			justify-content: center;
			box-shadow: 0rpx -2rpx 8rpx 0rpx rgba(0,0,0,0.1);
			
			.chongzhi-btn{
				width: 400rpx;
				height: 80rpx;
				background: #FF6927;
				border-radius: 2058rpx 2058rpx 2058rpx 2058rpx;
				border: 2rpx solid #965538;
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 500;
				font-size: 32rpx;
				color: #FFFFFF;
				line-height: 76rpx;
				text-align: center;
				font-style: normal;
				text-transform: none;
			}
		}
		
		.item{
			display: flex;
			justify-content: space-between;
			align-items: flex-start;
			padding: 16rpx 20rpx;
			width: 690rpx;
			margin: 20rpx auto;
			min-height: 114rpx;
			box-sizing: border-box;
			background: #FFF7E2;
			border-radius: 22rpx 22rpx 22rpx 22rpx;
			border: 4rpx solid #D9AA88;
			
			.item-left {
				flex: 1;
				min-width: 0;
				padding-right: 16rpx;
			}

			.text1{
				width: 100%;
				height: auto;
				min-height: 34rpx;
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 400;
				font-size: 24rpx;
				color: #3D3834;
				line-height: 34rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
			}
			
		.text2{
			width: 100%;
			height: auto;
			min-height: 34rpx;
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 400;
			font-size: 24rpx;
			color: #A19F9D;
			line-height: 34rpx;
			text-align: left;
			font-style: normal;
			text-transform: none;
		}
		
		.text3{
			font-family: Source Han Sans, Source Han Sans;
			font-weight: 500;
			font-size: 24rpx;
			min-height: 34rpx;
			line-height: 34rpx;
			text-align: right;
			font-style: normal;
			text-transform: none;
			margin-left: auto;
			flex-shrink: 0;
			min-width: 120rpx;
		}
		
		.text3-add{
			color: #FF555B;
		}
		
		.text3-reduce{
			color: #1BCBFF;
		}
	}
	}
</style>
