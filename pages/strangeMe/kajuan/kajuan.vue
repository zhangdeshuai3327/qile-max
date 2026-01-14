<template>
	<view class="container">
		<Header backColor="#fff" titleColor='#fff' title="我的卡劵"></Header>
		
		<view class="tab">
			<view @click="changeNavIndex(index)" class="tab-1 f-c-c" :class="{'act':navIndex == index}" v-for="(item,index) in tabNav">
				{{item.title}}
			</view>
		</view>
		
		<view :key="index" v-for="(item,index) in list" class="item f-j-c">
			<view class="f-c">
				<view class="text1">{{item.money}}</view>
				
				<view class="ml40">
					<view>{{item.title}}</view>
					<view>{{item.end_time}}</view>
				</view>
				
				
			</view>
			<view v-if="navIndex == 0" @click="shiyong(item)" class="btn f-c-c mr30">立即使用</view>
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
				type:'1'
			}
		},
		onLoad(option) {
			this.type = option.type
			this.init()
		},
		methods: {
			changeNavIndex(i){
				this.navIndex = i
				this.init()
			},
			shiyong(item){
				if(this.type == 2){
					const eventChannel = this.getOpenerEventChannel()
					eventChannel.emit('someEvent', item)
					uni.navigateBack()
				}else{
					uni.navigateBack()
					uni.navigateTo({
						url:'/pages/strangeHome/homeSearch/homeSearch'
					})
				}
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
			padding: 0 0rpx;
			width: 690rpx;
			margin: 20rpx auto;
			margin: 30rpx auto 0;
			height: 168rpx;
			background: url($indexImg + 'img/k182.png') no-repeat 0 0 / 100% 100%;
			
			.text1{
				width: 160rpx;
				text-align: center;
				font-weight: 700;
				font-size: 48rpx;
				color: #B65E1E;
			}
			
			.text2{
				
			}
			
			.text3{
				
			}
			
			.btn{
				width: 132rpx;
				height: 50rpx;
				background: #FF6927;
				border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
				border: 2rpx solid #965538;
				
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 350;
				font-size: 24rpx;
				color: #FFFFFF;
			}
		}
	}
</style>
