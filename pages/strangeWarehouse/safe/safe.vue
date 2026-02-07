<template>
	<view class="container">
		<Header backColor="#fff" titleColor='#fff' title="保险柜"></Header>
	
		<view class="top2 f-j-c">
			<view class="tab1 f-c">
				<view @click="changeCurrent1(1)" class="tab1-1" :class="{'act':current1 == 1}">待发货</view>
				<view @click="changeCurrent1(2)" class="tab1-1 ml30" :class="{'act':current1 == 2}">预售款</view>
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
				<view class="bottom-box absolute f-j-c">
					<view @click="jian(item,index)" class="f-c">
						<image :src="$indexImg('img/k21.png')" mode=""></image>
					</view>
					<view class="f-c-c">{{item.buy_num}}</view>
					<view @click="jia(item,index)" class="f-c">
						<image :src="$indexImg('img/k22.png')" mode=""></image>
					</view>
				</view>
			</view>
		</view>
		
		<view class="indexBottom fixed f-j-c">
			<view class="btn f-c-c" @click="$refs.tishiPop.open()">移除保险柜</view>
			<!-- <view class="btn f-c-c" @click="$refs.tishiPop.open()">移进保险柜</view> -->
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
			width: 750rpx;
			height: 144rpx;
			background: #F0EBE4;
			border-radius: 32rpx 32rpx 0rpx 0rpx;
			bottom: 0;
			
			.btn{
				width: 650rpx;
				height: 92rpx;
				margin: -20rpx auto 0;
				background: #FF6927;
				border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
				border: 2rpx solid #965538;
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 500;
				font-size: 36rpx;
				color: #FFFFFF;
				line-height: 54rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
			}
		}
		
		.cang-list{
			width: 690rpx;
			margin: 40rpx auto;
			display: flex;
			justify-content: space-around;
			flex-wrap: wrap;
			background: linear-gradient( 180deg, #FFF9E8 0%, #F6F6F6 100%);
			.cang-item{
				width: 218rpx;
				height: 360rpx;
				background: #F0EBE4;
				font-size: 30rpx;
				border-radius: 16rpx 16rpx 16rpx 16rpx;
				border: 2rpx solid #965538;
				position: relative;
				
				.back{
					padding: 2rpx 30rpx;
					background: rgba(0, 0, 0, 0.6);
					border-radius: 14rpx 0rpx 0rpx 0rpx;
					bottom: 10rpx;
					right: 0;
					font-family: Source Han Sans, Source Han Sans;
					font-weight: 400;
					font-size: 20rpx;
					color: #FFFFFF;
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
					font-family: Source Han Sans CN, Source Han Sans CN;
					font-weight: 500;
					font-size: 30rpx;
					color: #FF6927;
					line-height: 34rpx;
					text-align: left;
					font-style: normal;
					text-transform: none;
				}
				
				.bottom-box{
					width: 180rpx;
					padding: 6rpx;
					left: 50%;
					bottom:-20rpx;
					transform: translate(-50%);
					background: url($indexImg + 'img/k20.png') no-repeat 0 0 / 100% 100%;
					
					font-family: Source Han Sans CN, Source Han Sans CN;
					font-weight: 500;
					font-size: 26rpx;
					color: #FF8E5B;
					line-height: 40rpx;
					text-align: left;
					font-style: normal;
					text-transform: none;
					
					image{
						width: 45rpx;
						height: 45rpx;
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
				color: #D9D9D9;
				
				
				.act{
					color: #FF8E5B;
					position: relative;
				}
				
				.act::after{
					content: '';
					width: 46rpx;
					height: 8rpx;
					background: #FF8E5B;
					border-radius: 838rpx 838rpx 838rpx 838rpx;
					position: absolute;
					bottom: -10rpx;
					left: 50%;
					transform: translate(-50%);
				}
			}
		}
	}
</style>
