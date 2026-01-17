<template>
	<view class="container">
		
		<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">
			<Header backColor="#fff" titleColor='#fff' title="充值"></Header>
			<view class="box1 f-j-c" v-if="result">
				<view class="left">
					<view class="txt1 mt25">当前余额</view>
					<view class="txt2 mt20">{{result.userinfo.yue}}</view>
				</view>
				<view class="right">
					<view class="zuanshi"></view>
					<view class="bac3 f-c-c mt20" @click="_A.go('pages/strangeMe/zuanshi/zuanshi')">钻石明细</view>
				</view>
			</view>
			
			<view class="title ml35 mt40">请选择充值余额：</view>
			
			<view class="list">
				<view @click="check_num = index" v-for="(item,index) in result.res" class="item mt30 relative" :class="{'act':index == check_num}">
					<image class="item-zuan" :src="$indexImg('img/k20' + Number(index + 1) + '.png')" mode="heightFix"></image>
					<view class="money">{{item.diamonds}}</view>
					<view v-if="check_num == index" class="absolute back f-c-c">当前选择</view>
				</view>
			</view>
			
			<view @click="check_num = 8" class="zidingyi f-j-c relative" :class="{'act':check_num == 8}">
				<input v-model="money" maxlength="8" placeholder-style="color:rgba(150, 85, 56, 0.6)" type="number" placeholder="自行填写充值金额"/>
				<image class="zuan1" :src="$indexImg('img/k207.png')" mode="heightFix"></image>
				<view v-if="check_num == 8" class="absolute back f-c-c">当前选择</view>
			</view>
		</mescroll-body>
		
		
		
		<view class="fixed bto">
			<view class="flex">
				<view @click="is_check = !is_check" class="mt2 mr15">
					<image style="width: 36rpx;height: 36rpx;" :src="$indexImg(is_check ? 'img/k31.png' : 'img/k30.png')" mode=""></image>
				</view>
				<view>
					本人已满18周岁且具备完全行为能力，充值即代表同意 <text style="color: #FA5151;">《购买协议须知隐私条款》</text>
				</view>
			</view>
			<view class="pay">
				<view v-if="platform == 2" @click="payType = payType == 0 || payType == 2 ? 3 : 0" class="pay1 f-j-c">
					<view class="f-c">
						<image class="image1" :src="$indexImg('img/k87.png')" mode=""></image>微信支付
					</view>
					<view class="f-c">
						<image class="image2" :src="$indexImg(payType == 3 ? 'img/k62.png' : 'img/k19.png')" mode=""></image>
					</view>
				</view>
				<view v-if="platform == 3 || platform == 2" @click="payType = payType == 0 || payType == 3 ? 2 : 0" class="pay1 f-j-c">
					<view class="f-c">
						<image class="image1" :src="$indexImg('img/k88.png')" mode=""></image>支付宝支付
					</view>
					<view class="f-c">
						<image class="image2" :src="$indexImg(payType == 2 ? 'img/k62.png' : 'img/k19.png')" mode=""></image>
					</view>
				</view>
			</view>
			<view class="f-j-c">
				<view class="ty1">
					共计：￥ <text>{{price}}</text>
				</view>
				<view class="btn f-c-c" @tap="$u.throttle(payment, 1000)">立即支付</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				is_check:false,
				payType:1,
				result:'',
				money:'',
				check_num:0,
				platform:1
			}
		},
		onLoad() {			
			this.$request({
				url:'recharge',
				data: {},
				success: res => {
					this.result = res
				}
			})
			let _this = this
			uni.getSystemInfo({
			  success: function (res) {
				
				if(res.platform == 'android'){
					_this.platform = 2
					_this.payType = 3
				}else if(res.platform == 'ios'){
					_this.platform = 3
					_this.payType = 2
				}else if(res.platform == 'devtools'){
					_this.platform = 1
					_this.payType = 1
				}
			  },
			  fail: function (err) {
			    console.error('获取设备信息失败：', err);
			  }
			});
		},
		computed:{
			price(){
				const  proportion = this?.result?.userinfo?.proportion || 1
				console.log('proportion', proportion)
				return this.check_num == 8 ? (this.money == '' ? 0 : this.money / proportion) : 
					(this.result.res ? this.result.res[this.check_num].money : 0)
			}
		},
		methods: {
			init(){
				console.log('payment', 444)
				this.$request({
					url:'recharge',
					data: {},
					success: res => {
						this.result = res
						this.mescroll.endBySize(0, 0)
					},
					fail: err => {
					    console.log('充值请求失败333', err) 
					  }
				})
			},
			payment(){
				console.log('payment', 111)
				if(!this.is_check){
					this._A.toast('请先同意协议')
					return
				}
				console.log('payment', 222)
				this.$request({
					url:'recharge_add2',
					data: {
						money:this.price,
						pat_type:this.payType
					},
					success: res => {
						console.log('res', res)
						console.log('payment', 333)
					},
					// 补充fail回调，看是否请求失败
					  fail: err => {
					    console.log('充值请求失败', err) 
					  }
				})
			}
			
		}
	}
</script>

<style lang="scss">
	.container{
		height: 2000rpx;
	}
	
	.pay{
		margin: 0 auto 20rpx;
		background: #F0EBE4;
		border-radius: 24rpx 24rpx 24rpx 24rpx;
		
		.pay1{
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 28rpx;
			color: #1F1F1F;
			margin: 30rpx 0;
			
			.image1{
				width: 40rpx;
				height: 40rpx;
				margin-right: 15rpx;
			}
			.image2{
				width: 30rpx;
				height: 30rpx;
			}
		}
	}
	
	.bto{
		padding: 30rpx;
		line-height: 36rpx;
		bottom: 0;
		width: 750rpx;
		background: #F0EBE4;
		border-radius: 32rpx 32rpx 0rpx 0rpx;
		
		.btn{
			width: 296rpx;
			height: 92rpx;
			background: #FF6927;
			border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
			border: 2rpx solid #965538;
			
			font-weight: 500;
			font-size: 36rpx;
			color: #FFFFFF;
		}
		
		.ty1{
			font-size: 24rpx;
			color: #666666;
			
			text{
				font-weight: 500;
				font-size: 36rpx;
				color: #FF6927;
			}
		}
	}
	
	.zidingyi{
		width: 690rpx;
		padding: 0 40rpx;
		margin: 40rpx auto;
		height: 184rpx;
		background: #F0EBE4;
		border-radius: 16rpx 16rpx 16rpx 16rpx;
		
		.zuan1{
			width: 104.54rpx;
			height: 96.32rpx;
		}
		
		.back{
			width: 128rpx;
			height: 40rpx;
			background: #FFB640;
			border-radius: 0rpx 8rpx 0rpx 16rpx;
			border: 2rpx solid #965538;
			
			top: 0;
			right: 0;
			
			font-size: 24rpx;
			color: #FFFFFF;
		}
	}
	
	.act{
		border: 8rpx solid #965538;
	}
	
	.list{
		width: 690rpx;
		margin: 0 auto;
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
		.item{
			width: 334rpx;
			height: 184rpx;
			background: #F0EBE4;
			border-radius: 16rpx 16rpx 16rpx 16rpx;
			
			display: flex;
			flex-flow: column;
			justify-content: center;
			align-items: center;
			
			.item-zuan{
				height: 96rpx;
			}
			
			.money{
				font-family: DIN, DIN;
				font-weight: 700;
				font-size: 36rpx;
				color: #965538;
			}
			
			.back{
				width: 128rpx;
				height: 40rpx;
				background: #FFB640;
				border-radius: 0rpx 8rpx 0rpx 16rpx;
				border: 2rpx solid #965538;
				
				top: 0;
				right: 0;
				
				font-size: 24rpx;
				color: #FFFFFF;
			}
		}
		
		.act{
			border: 8rpx solid #965538;
		}
	}
	
	.box1{
		width: 690rpx;
		height: 208rpx;
		margin: 0 auto;
		padding: 20rpx 40rpx 0;
		background: url($indexImg + 'img/k52.png') no-repeat 0 0 / 100% 100%;
		text-align: center;

		.left{
			.txt1{
				font-size: 28rpx;
				color: #965538;
			}
			
			.txt2{
				font-family: HelloFont WenYiHei, HelloFont WenYiHei;
				font-weight: 400;
				font-size: 36rpx;
				color: #965538;
			}
		}
		
		.right{
			.zuanshi{
				width: 72rpx;
				margin: 0 auto;
				height: 72rpx;
				background: url($indexImg + 'img/k51.png') no-repeat 0 0 / 100% 100%;
			}
			
			.bac3{
				width: 136rpx;
				height: 48rpx;
				background: #FF6927;
				border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
				border: 2rpx solid #965538;
				
				font-size: 24rpx;
				color: #FFFFFF;
			}
		}
		
		
	}
	
	.title{
		font-weight: 700;
		font-size: 32rpx;
		color: #FFFFFF;
	}
</style>
