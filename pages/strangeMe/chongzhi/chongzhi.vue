<template>
	<view class="container">
		<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">
			<Header backColor="#000000" titleColor='#000000' title="钻石充值"></Header>
			<view class="box1 f-j-c" v-if="result">
				<view class="left">
					<view class="txt1 mt25">钻石余额</view>
					<view class="txt2 mt20">{{result.userinfo.yue}}
						<image class="diamond-icon" src="/static/images/diamond.png" mode="widthFix"></image>
					</view>
					
				</view>
				<view class="right">
					<view class="zuanshi"></view>
					<view class="bac3 f-c-c mt20" @click="_A.go('pages/strangeMe/zuanshi/zuanshi')">钻石明细>></view>
				</view>
			</view>
			
			<view class="title ml35 mt40">请选择充值余额：</view>
			
			<view class="list">
				<view @click="check_num = index" v-for="(item,index) in result.res" class="item mt30 relative" :class="{'act':index == check_num}">
					<view class="item-box">
						<image class="item-zuan" :src="$indexImg('img/k20' + Number(index + 1) + '.png')" mode="heightFix"></image>
						<view class="money-text">{{item.diamonds}}<text style="font-size: 20rpx; color: #1BCBFF;">钻石</text></view>
					</view>
					<view class="money">￥{{item.diamonds}}</view>
					
				</view>
			</view>
			
			<view @click="check_num = 8" class="zidingyi f-j-c relative" :class="{'act':check_num == 8}">
				<input v-model="money" maxlength="8" placeholder-style="color:#A19F9D" type="number" placeholder="自行填写充值金额"/>
				<image class="zuan1" :src="$indexImg('img/k207.png')" mode="heightFix"></image>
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
					共计：<text>{{price}}</text>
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
				platform:1,
				showMorePay: false 	// 控制支付方式折叠状态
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
			},
			toggleMorePay() {
				this.showMorePay = !this.showMorePay;
			}

			
		}
	}
</script>

<style lang="scss">
	.container{
		
		width: 750rpx;
		min-height: 100vh;
		background:linear-gradient(180deg, #FFD88A 0%, #FFEDBE 282rpx, #F5F5F5 282rpx, #FFFFFF 100%);
	}
	
	.pay{
		margin: 0 auto 20rpx;
		background: linear-gradient( 180deg, #FFF2ED 0%, #FFFFFF 100%);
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
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 400;
		font-size: 24rpx;
		color: #666666;
		line-height: 34rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
		padding: 30rpx;
		line-height: 36rpx;
		bottom: 0;
		width: 750rpx;
		background: linear-gradient( 180deg, #FFF2ED 0%, #FFFFFF 100%);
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
				border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
			}
		}
	}
	
	.zidingyi{
		width: 690rpx;
		padding: 0 40rpx;
		margin: 40rpx auto;
		height: 184rpx;
		background: linear-gradient( 180deg, #FFFFFF 0%, #F6F6F6 100%);
		border-radius: 16rpx 16rpx 16rpx 16rpx;
		border: 2rpx solid #DDDDDD;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 400;
		font-size: 32rpx;
		line-height: 46rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
		margin-top: 22rpx;
		.zuan1{
			width: 104.54rpx;
			height: 96.32rpx;
		}
		

	}
	
	.act{
		background: linear-gradient( 180deg, #FFF7E4 0%, #FFE3D6 100%) !important;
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
			background: linear-gradient( 180deg, #FFFFFF 0%, #F6F6F6 100%);
			border-radius: 16rpx 16rpx 16rpx 16rpx;
			border: 2rpx solid #DDDDDD;
			display: flex;
			flex-flow: column;
			justify-content: center;
			align-items: center;
			margin-top: 20rpx;
			//让图片和文字水平排列
			.item-box{
				display: flex;
				align-items: center;
				margin-top: 32rpx;
			//让文字和价格垂直排列	
				.money-text{
					display: flex ;
					flex-direction: column;
					align-items: center;
					margin-left: 4rpx;
					font-size: 40rpx;
					color: #1BCBFF;
				}
			}

			.item-zuan{
				height: 96rpx;
				
			}
			
			.money{
				margin-top: 6rpx;
				font-family: DIN, DIN;
				font-weight: 700;
				font-size: 32rpx;
				color: #979797;
				text-align: center;
				border-radius: 0rpx 0rpx 22rpx 22rpx;
				width: 100%;
				height:56rpx;
				background: #EEEEEE;
				border-radius: 0rpx 0rpx 22rpx 22rpx;
			}


		}
		
		.act{
			//修改选择后的背景颜色
			border: 2rpx solid #FF6927;
		}
	}
	
	.box1{
		width: 690rpx;
		height: 208rpx;
		margin: 0 auto;
		padding: 20rpx 40rpx 0;
		background: linear-gradient( 90deg, #FFC947 0%, #FF7029 100%);
		border-radius: 24rpx 24rpx 24rpx 24rpx;
		text-align: center;

		.left{
			.txt1{
				width: 112rpx;
				height: 38rpx;
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 400;
				font-size:28rpx;
				color: #FFFFFF;
				line-height: 37rpx;
				text-align: right;
				font-style: normal;
				text-transform: none;
				display: flex;
				flex-direction: column;
				margin-top: 8rpx;
			}
			.txt2{
				width: 300rpx;
				height: 68rpx;
				font-family: D-DIN, D-DIN;	
				font-weight: 700;
				font-size: 60rpx;
				color: #FFFFFF;
				line-height: 72rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
				display: flex;
				align-items: center;

				
			}
			.diamond-icon {
				width: 48rpx;
				height: 48rpx;
				margin-left: 4rpx;
			}
		}
		
		.right{
			
			.bac3{
				display: flex;
				flex-direction: column;
				width: 152rpx;
				height: 38rpx;
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 400;
				font-size:28rpx;
				color: #FFFFFF;
				line-height: 37rpx;
				text-align: right;
				font-style: normal;
				text-transform: none;
				letter-spacing: 2rpx;
				margin-top: 86rpx !important;
			}

		}
		
		
	}
	
	.title{
		width: 256rpx;
		height: 38rpx;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 500;
		font-size: 32rpx;
		color: #3D3D3D;
		line-height: 37rpx;
		text-align: right;
		font-style: normal;
		text-transform: none;
	}
</style>
