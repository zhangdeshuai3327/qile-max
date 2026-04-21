<template>
	<view class="container">
		<Header backColor="#3D3834" titleColor='#3D3834' title="保险柜"></Header>
	
		<view class="top2 f-j-c">
			<view class="tab1 f-c">
				<view @click="changeCurrent1(1)" class="tab1-1" :class="{'act':current1 == 1}">待发货</view>
				<view v-if="type != 3" @click="changeCurrent1(2)" class="tab1-1" :class="{'act':current1 == 2}">预售款</view>
			</view>
			<!--<view class="total">
				<view @click="totalCheck" class="f-c">
					<image :src="$indexImg(total ? 'img/k62.png' : 'img/k19.png')" style="width: 30rpx;height: 30rpx;margin-right: 10rpx;" mode=""></image>全选
				</view>
			</view>-->
		</view>
		
		<view class="cang-list">
			<view v-for="(item,index) in list" class="cang-item mb40">
				<view class="relative">
					<image :src="item.imgurl" mode=""></image>
					<image :src="$indexImg('img/k24.png')" class="absolute suo" mode=""></image>
					<view class="absolute back">x{{item.count}}</view>
				</view>
				<view class="omit">
					{{item.title}}
				</view>
				<view class="omit price mt10">
					￥{{Number(item.out_money).toFixed(2)}}
				</view>
				<view class="bottom-box">
					<view @click="jian(item,index)" class="minus-btn">-</view>
					<view class="quantity-display">{{item.buy_num}}</view>
					<view @click="jia(item,index)" class="plus-btn">+</view>
				</view>
			</view>
		</view>
		
		<view class="indexBottom fixed">
			<view class="btn" @click="$refs.tishiPop.open()">移除保险柜</view>
		</view>
		
		<uni-popup ref="tishiPop" type="bottom">
			<view class="safepop">
				<view class="fahuopop1 f-j-c">
					<view class="close"></view>
					<view class="title">
						<text>移除保险柜</text>
					</view>
					<view @click="$refs.tishiPop.close()" class="close f-c-c">
						<image :src="$indexImg('img/k49.png')" mode=""></image>
					</view>
				</view>
				
				<view class="fahuopop2">
					<view class="title f-j-c mb30">
						<view style="color: #A19F9D;">已选赏品</view>
						<view class="tex1">共<text>{{selectNum}}</text>件</view>
					</view>
					<scroll-view scroll-x="true" style="width: 650rpx;">
						<view class="list">
							<view v-for="item in selectedGoods" class="content relative">
								<view class="absolute w100" style="background: rgba(0,0,0,0.3);top: 140rpx;border-radius: 0 0 20rpx 20rpx;color: #fff;z-index: 2;font-size: 20rpx;">x{{item.buy_num}}</view>
								<view>
									<image class="image1" :src="item.imgurl" mode=""></image>
								</view>
								<view style="color: #000000;width: 180rpx;text-overflow: ellipsis;overflow: hidden;white-space: nowrap;">{{item.title}}</view>
								<view class="price">¥{{Number(item.out_money).toFixed(2)}}</view>
							</view>
						</view>
					</scroll-view>
				</view>
				
				<view @tap="$u.throttle(yichu, 1000)" class="btn f-c-c">
					确定移除保险柜
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				current1:1,
				list:[],
				type:2,
				total:false
			}
		},
		computed:{
			selectNum(){
				let num = 0
				this.list.forEach(v=>{
					num = Number(v.buy_num) + Number(num)
				})
				return num
			},
			selectedGoods(){
				return this.list.filter(v => v.buy_num > 0)
			}
		},
		onLoad(option) {
			this.type = option.type
			
			this.init()
		},
		onReady() {
			// this.$refs.tishiPop.open()
		},
		methods: {
			totalCheck(){
				this.total = !this.total
				if(this.total){
					this.list.forEach((v,index)=>{
						this.$set(this.list[index],'buy_num',v.count)
					})
				}else{
					this.list.forEach((v,index)=>{
						this.$set(this.list[index],'buy_num',0)
					})
				}
			},
			jian(item,i){
				
				if(item.buy_num == 0){
					return
				}else{
					item.buy_num = item.buy_num - 1
					this.$set(this.list[i],'buy_num',item.buy_num)
				}
			},
			jia(item,i){
				if(item.buy_num == item.count){
					return
				}else{
					item.buy_num = item.buy_num + 1
					this.$set(this.list[i],'buy_num',item.buy_num)
				}
			},
			changeCurrent1(i){
				this.current1 = i
				this.init()
			},
			init(){
				const typeMap = {
					'1':2,
					'5':6,
					'7':3
				}
				
				
				this.$request({
					url: 'warehouse2',
					data: {type:typeMap[this.type],is_ys:this.current1==1?2:1},
					success: res => {
						this.list = res.list.data
						
						this.list.forEach((v,index)=>{
							this.$set(v,'buy_num',0)
						})
					}
				})
			},
			yichu(){
				let arr = []
				this.list.forEach(v=>{
					if(v.buy_num > 0){
						arr.push({goodslist_id:v.goodslist_id,number:v.buy_num,type:v.type})
					}
				})
				
				this.$request({
					url: 'safe2',
					data: {
						recovery_info:JSON.stringify(arr),
						is_lock:2,
						type: this.type
					},
					success: res => {
						this.$refs.tishiPop.close()
						this.list = []
						this.init({num:1})
					}
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container{
		width: 100%;
		padding-bottom: 198rpx;
		background: rgba(255,236,220,0.77);
		min-height: 100vh;
		display: flex;
    	flex-direction: column;
		.safepop{
		width: 750rpx;
		padding-bottom: 46rpx;
		background: linear-gradient( 180deg, #FFFAED 0%, #FFFFFF 100%);
		border-radius: 40rpx 40rpx 0rpx 0rpx;
		border: 4rpx solid #FFE8C8;
		
		.fahuopop1{
			.title{
				display: flex;
				justify-content: center;
				align-items: center;
				width:280rpx;
				height: 40rpx;
				font-family: Alimama ShuHeiTi, Alimama ShuHeiTi;
				font-weight: 700;
				font-size: 32rpx;
				color: #3D3834;
				line-height: 44rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
			}
			.close{
				width: 100rpx;
				height: 100rpx;
				image{
					width: 50rpx;
					height: 50rpx;
				}
			}
		}
		
		.fahuopop2{
			padding: 20rpx 20rpx;
			width: 690rpx;
			margin: 0rpx auto 30rpx;
			background: #FFFDFD;
			box-shadow: 0rpx 2rpx 12rpx 0rpx rgba(255,230,176,0.3);
			border-radius: 24rpx 24rpx 24rpx 24rpx;
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 30rpx;
			color: #35302D;
			
			.tex1{
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 400;
				font-size: 24rpx;
				color: #A19F9D;
				line-height: 34rpx;
				text-align: right;
				font-style: normal;
				text-transform: none;
				text{
					color: #FF6927;
				}
			}
			
			.list{
				display: flex;
				.content{
					width: 172rpx;
					margin-right: 30rpx;
					font-weight: 500;
					font-size: 28rpx;
					color: #35302D;
					text-align: center;
					.image1{
						width: 172rpx;
						height: 172rpx;
						border-radius: 20rpx;
					}
					.price{
						width: 100rpx;
						height: 34rpx;
						font-family: D-DIN, D-DIN;
						font-weight: 700;
						font-size: 22rpx;
						color: #FF6927;
						line-height: 30rpx;
						text-align: left;
						font-style: normal;
						text-transform: none;
					}
				}
			}
		}
		
		.btn{
			width: 650rpx;
			margin: 0 auto;
			height: 92rpx;
			background: linear-gradient( 90deg, #FFC947 0%, #FF7029 100%);
			border-radius: 500rpx 500rpx 500rpx 500rpx;
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 36rpx;
			color: #FFFFFF;
			line-height: 54rpx;
			text-align: center;
			font-style: normal;
			text-transform: none;
		}
	}
		
		.indexBottom{
			position: fixed;
			left: 0;
			bottom: 0;
			z-index: 99;
			width: 750rpx;
			height: 198rpx;
			background: linear-gradient( 180deg, #FFF2ED 0%, #FFFFFF 100%);
			display: flex;
			justify-content: center;
			align-items: center;
			
			.btn{
				width: 650rpx;
				height: 92rpx;
				background: linear-gradient( 90deg, #FFC947 0%, #FF7029 100%);
				border-radius: 500rpx 500rpx 500rpx 500rpx;
				display: flex;
				justify-content: center;
				align-items: center;
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 500;
				font-size: 32rpx;
				color: #FFFFFF;
				line-height: 88rpx;
				text-align: center;
				margin-bottom: 60rpx;
			}
		}
		
		.cang-list{
			width: 100%;
			flex: 1;
			margin: 0rpx auto;
			padding: 14rpx 20rpx;
			padding-bottom: 60rpx;
			display: flex;
			justify-content: flex-start;
			align-content: flex-start;
			gap: 14rpx;
			flex-wrap: wrap;
			border-radius: 20rpx;
			background: #F6F6F6;
			
			.cang-item{
				width: 226rpx;
				height: 340rpx;
				background: #ffffff;
				font-size: 30rpx;
				border-radius: 16rpx 16rpx 16rpx 16rpx;
				border: 2rpx solid #ffffff;
				box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(196, 196, 196, 0.1216);
				z-index: 10;
				position: relative;
				margin-bottom: 40rpx;
			
				.back{
					width: 56rpx;
					height: 32rpx;
					background: linear-gradient(286deg, #744BF1 0%, #C082FF 98.57%);
					border-radius: 16rpx 0rpx 0rpx 0rpx;
					bottom: 10rpx;
					right: 0;
					display: flex;
					justify-content: center;
					align-items: center;
					font-family: D-DIN, D-DIN;
					font-weight: 700;
					font-size: 24rpx;
					color: #FFFFFF;
					line-height: 26rpx;
					text-align: center;
					font-style: normal;
					text-transform: none;
				}
				
				.suo{
					width: 45rpx;
					height: 45rpx;
					top: 5rpx;
					right: 5rpx;
				}
				
				image{
					width: 214rpx;
					height: 214rpx;
					border-radius: 16rpx 16rpx 0 0;
				}
				
				.price{
					font-family: D-DIN, D-DIN;
						font-weight: 700;
						font-size: 32rpx;
						color: #FF6927;
						line-height: 24rpx;
						text-align: left;
						font-style: normal;
						text-transform: none;
				}

				.otim{
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 400;
					font-size: 26rpx;
					color: #000000;
					line-height: 38rpx;
					text-align: left;
					font-style: normal;
					text-transform: none;
					text-overflow: ellipsis;
					overflow: hidden;
					white-space: nowrap;
				}
				
			
				
				.bottom-box{
					margin: 20rpx auto 16rpx;
					display: flex;
					align-items: center;
					gap: 8rpx;
					width: 170rpx;
					height: 56rpx;
					background: linear-gradient(270deg, #FFE8C8 0%, #FFD7C2 100%);
					border-radius: 682rpx 682rpx 682rpx 682rpx;
					justify-content: space-between;
					padding: 0 6rpx;
					.minus-btn{
						position: relative;
						width: 46rpx;
						height: 46rpx;
						background: #FFFFFF;
						border-radius: 22rpx;
						display: flex;
						justify-content: center;
						align-items: center;
						font-family: D-DIN, D-DIN;
						font-weight: 700;
						font-size: 32rpx;
						color: #FF6927;
						line-height: 1;
						text-align: center;
						flex-shrink: 0;
						&::after {
							content: "";
							position: absolute;
							top: -16rpx;
							left: -16rpx;
							right: -16rpx;
							bottom: -16rpx;
						}
					}
					
					.quantity-display{
						flex: 1;
						height: 44rpx;
						display: flex;
						justify-content: center;
						align-items: center;
						font-family: D-DIN, D-DIN;
						font-weight: 700;
						font-size: 28rpx;
						color: #3D3834;
						line-height: 1;
						text-align: center;
					}
					
					.plus-btn{
						position: relative;
						width: 46rpx;
						height: 46rpx;
						background: #FFFFFF;
						border-radius: 22rpx;
						display: flex;
						justify-content: center;
						align-items: center;
						font-family: D-DIN, D-DIN;
						font-weight: 700;
						font-size: 32rpx;
						color: #FF6927;
						line-height: 1;
						text-align: center;
						flex-shrink: 0;
						&::after {
							content: "";
							position: absolute;
							top: -16rpx;
							left: -16rpx;
							right: -16rpx;
							bottom: -16rpx;
						}
					}
				}
			}
		}
		
		.top2{
			width: 690rpx;
			margin: 30rpx auto;
			
			.total{
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 400;
				font-size: 24rpx;
				color: #D9D9D9;
			}
			
			.tab1{
				display: flex;
				align-items: center;
				gap: 30rpx;
				
				.tab1-1{
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 400;
					font-size: 28rpx;
					line-height: 40rpx;
					text-align: center;
					color: #666666;
					transition: all 0.3s;
					padding: 8rpx 24rpx;
					cursor: pointer;
				}
				
				.act{
					background: linear-gradient(90deg, #FF6927 0%, #FFD54B 100%);
					border-radius: 40rpx;
					color: #FFFFFF !important;


					font-weight: 500;
				}
			}
		}
	}

</style>
