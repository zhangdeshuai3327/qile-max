<template>
	<view class="container">
		<Header backColor="#3D3834" titleColor='#3D3834' title="保险柜"></Header>
	
		<view class="top2 f-j-c">
			<view class="tab1 f-c">
				<view @click="changeCurrent1(1)" class="tab1-1" :class="{'act':current1 == 1}">待发货</view>
				<view @click="changeCurrent1(2)" class="tab1-1" :class="{'act':current1 == 2}">预售款</view>
			</view>
			<view class="total">
				<view @click="totalCheck" class="f-c">
					<image :src="$indexImg(total ? 'img/k62.png' : 'img/k19.png')" style="width: 30rpx;height: 30rpx;margin-right: 10rpx;" mode=""></image>全选
				</view>
			</view>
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
					￥{{item.out_money}}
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
		
		<uni-popup ref="tishiPop" type="center">
			<view class="tishipop">
				<view>请问您是否要将所选赏品移出保险柜？</view>
				<view class="f-c-c mt80">
					<view class="btn f-c-c mr50" @click="$refs.tishiPop.close()">取消</view>
					<view class="btn1 f-c-c" @tap="$u.throttle(yichu, 1000)">确定</view>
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
				
				
				
				this.$request({
					url: 'warehouse2',
					data: {type:this.type == 1 ? 2 : 6,is_ys:this.current1==1?2:1},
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
						is_lock:2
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
		.tishipop{
			text-align: center;
			padding-top: 260rpx;
			width: 690rpx;
			height: 548rpx;
			background: url($indexImg + 'img/k91.png') no-repeat 0 0 / 100% 100%;
		
			.btn{
				width: 232rpx;
				height: 72rpx;
				background: #FFE5A7;
				border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
				border: 4rpx solid #965538;
				
				font-weight: 500;
				font-size: 28rpx;
				color: #894B32;
				opacity: 0.6;
			}
			
			.btn1{
				width: 232rpx;
				height: 72rpx;
				background: #FFE5A7;
				border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
				border: 4rpx solid #965538;
				
				font-weight: 500;
				font-size: 28rpx;
				color: #894B32;
			}
		}
		
		.indexBottom{
			width: 100%;
			left: 0;
			bottom: 0;
			padding: 20rpx 30rpx;
			padding-bottom: 20rpx;
			background: #F0EBE4;
			box-shadow: 0 4rpx 16rpx 0 rgba(0, 0, 0, 0.1);
			
			.btn{
				width: 100%;
				height: 88rpx;
				background: linear-gradient(90deg, #FFC947 0%, #FF7029 100%);
				border-radius: 24rpx;
				display: flex;
				justify-content: center;
				align-items: center;
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 500;
				font-size: 32rpx;
				color: #FFFFFF;
				line-height: 88rpx;
				text-align: center;
				margin-bottom: 86rpx;
			}
		}
		
		.cang-list{
			width: 690rpx;
			margin: 40rpx auto;
			display: flex;
			justify-content: space-around;
			flex-wrap: wrap;
			
			.cang-item{
				width: 226rpx;
				height: 368rpx;
				background: #FFFFFF;
				font-size: 30rpx;
				border-radius: 16rpx 16rpx 16rpx 16rpx;
				border: 2rpx solid #FFFFFF;
				box-shadow: 0rpx 4rpx 12rpx 0rpx rgba(196, 196, 196, 0.1216);
				z-index: 10;
				position: relative;
				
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
				}
				
			
				
				.bottom-box{
					margin: 12rpx auto 16rpx;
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
						width: 44rpx;
						height: 44rpx;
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
						width: 44rpx;
						height: 44rpx;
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
