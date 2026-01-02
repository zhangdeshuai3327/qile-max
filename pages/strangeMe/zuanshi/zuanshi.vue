<template>
	<view class="container">
		<Header backColor="#fff" titleColor='#fff' title="钻石记录"></Header>
		
		<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">
			<view class="tab">
				<view @click="changeNavIndex(index)" class="tab-1 f-c-c" :class="{'act':navIndex == index}" v-for="(item,index) in tabNav">
					{{item.title}}
				</view>
			</view>
			
			<view :key="index" v-for="(item,index) in list" class="item f-j-c">
				<view>
					<view>{{item.type}}</view>
					<view>{{item.addtime}}</view>
				</view>
				<view>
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
		
		.tab{
			width: 690rpx;
			margin: 0 auto;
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
			padding: 0 20rpx;
			width: 690rpx;
			margin: 20rpx auto;
			height: 114rpx;
			background: #FFE5A0;
			border-radius: 22rpx 22rpx 22rpx 22rpx;
			border: 4rpx solid #D9AA88;
			
			.text1{
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 400;
				font-size: 24rpx;
				color: #4A2D2E;
			}
			
			.text2{
				
			}
			
			.text3{
				
			}
		}
	}
</style>
