<template>
	<view>
		<Header title="购物车"></Header>
		
		<view class="f-j-c" style="padding: 0rpx 30rpx 20rpx;">
			<view class="txt1">支付成功后，可前往【背包】查看赏品或申请发货</view>
			<view class="txt2" @click="index1 = index1 == 1 ? 0 : 1">{{index1 == 0 ? '编辑' : '完成'}}</view>
		</view>
		
		<mescroll-body @init="mescrollInit" @down="downCallback" @up="init">
			<view class="item f-c mb20" v-for="(item,index) in shopList" :key="index">
				<image @click="checkIsCheck(item,index)" style="width: 35rpx;height: 35rpx;" class="ml20" :src="$indexImg(item.is_check? 'img/k31.png' : 'img/k30.png')" mode=""></image>
				<image class="ml20 mr20" style="width: 180rpx;height: 180rpx;" :src="item.imgurl || $indexImg('img/logo.png')" mode=""></image>
				<view class="item1">
					<view class="title">{{item.title}}</view>
					<view class="f-j-c" >
						<view class="money">￥{{item.price}}</view>
						<view>x{{item.num}}</view>
						<!-- <view class="box f-j-c">
							<view @click="jian(item,index)" class="f-c">
								<image :src="$indexImg('img/k21.png')" mode=""></image>
							</view>
							<view class="f-c-c">{{item.check_num}}</view>
							<view @click="jia(item,index)" class="f-c">
								<image :src="$indexImg('img/k22.png')" mode=""></image>
							</view>
						</view> -->
					</view>
				</view>
			</view>
		</mescroll-body>
		
		<view class="bottom fixed f-j-c">
			<view class="f-c" @click="totalCheck"><image style="width: 35rpx;height: 35rpx;" class="ml20" :src="$indexImg(total_check ? 'img/k31.png' : 'img/k30.png')" mode=""></image>全选</view>
			<view @click="index1 == 0 ? submit() : $refs.tishiPop.open()" class="btn f-c-c">{{index1 == 1 ? '删除' : '提交订单'}}</view>
		</view>
		
		<uni-popup ref="tishiPop" type="center">
			<view class="tishipop">
				<view>是否删除商品？</view>
				<view class="f-c-c mt80">
					<view class="btn f-c-c mr50" @click="$refs.tishiPop.close()">取消</view>
					<view @click="confirm" class="btn1 f-c-c">确定</view>
				</view>
			</view>
		</uni-popup>
		
		<uni-popup ref="payPop" type="bottom">
			<view v-if="orderDetail" class="pay relative">
				<view class="top1"></view>
				<view class="pay1 f-j-c">
					<view class="close"></view>
					<view class="title">
						<image class="wh100" :src="$indexImg('img/k50.png')" mode=""></image>
					</view>
					<view @click="$refs.payPop.close()" class="close f-c-c">
						<image :src="$indexImg('img/k49.png')" mode=""></image>
					</view>
				</view>
				
				<scroll-view :style="{height:orderDetail.cart.length == 1 ? 'fit-content' : '500rpx'}" scroll-y="true" >
					<view class="list">
						<view class="item f-c" v-for="(item,index) in orderDetail.cart">
							<image class="ml20 mr20" style="width: 180rpx;height: 180rpx;" :src="item.imgurl || $indexImg('img/logo.png')" mode=""></image>
							<view class="item1">
								<view class="title">{{item.title}}</view>
								<view class="f-j-c" >
									<view class="money">￥{{item.price}}</view>
									<view>x{{item.num}}</view>
								</view>
							</view>
						</view>
					</view>
				</scroll-view>
				
				<view class="pay2">
					<view class="f-j-c">
						<view>订单原价</view>
						<view>￥{{orderDetail.total}}</view>
					</view>
				</view>
				<view class="pay2">
					<view class="f-j-c">
						<view>订单数量</view>
						<view>x{{orderDetail.cart.length}}</view>
					</view>
				</view>
				<view class="pay3">
					<view>选择支付方式</view>
					
					<!-- #ifdef MP-WEIXIN -->
					<view @click="swichPay(payType == 0 || payType == 3 || payType == 2 ? 1 : 0)" class="f-j-c mt30">
						<view class="f-c-c">
							<view class="tubiao f-c">
								<image :src="$indexImg('img/k87.png')" mode=""></image>
							</view>
							<view class="ml10">微信支付</view>
						</view>
						<view class="check f-c">
							<image :src="$indexImg(payType == 1 ? 'img/k31.png' : 'img/k30.png')" mode=""></image>
						</view>
					</view>
					<!-- #endif -->
					
					<!-- #ifndef MP-WEIXIN -->
					<view @click="swichPay(payType == 0 || payType == 1 || payType == 2 ? 3 : 0)" class="f-j-c mt30">
						<view class="f-c-c">
							<view class="tubiao f-c">
								<image :src="$indexImg('img/k87.png')" mode=""></image>
							</view>
							<view class="ml10">微信支付</view>
						</view>
						<view class="check f-c">
							<image :src="$indexImg(payType == 3 ? 'img/k31.png' : 'img/k30.png')" mode=""></image>
						</view>
					</view>
					
					<view @click="swichPay(payType == 0 || payType == 3 || payType == 1 ? 2 : 0)" class="f-j-c mt30">
						<view class="f-c-c">
							<view class="tubiao f-c">
								<image :src="$indexImg('img/k88.png')" mode=""></image>
							</view>
							<view class="ml10">支付宝支付</view>
						</view>
						<view class="check f-c">
							<image :src="$indexImg(payType == 2 ? 'img/k31.png' : 'img/k30.png')" mode=""></image>
						</view>
					</view>
					<!-- #endif -->
					
					<view class="f-j-c mt30">
						<view class="f-c-c">
							<view class="tubiao f-c">
								<image :src="$indexImg('img/k51.png')" mode=""></image>
							</view>
							<view class="ml10">钻石抵扣{{orderDetail.result.use_yue}}钻石(钻石：￥{{yue}})</view>
						</view>
						<view class="check f-c">
							<image :src="$indexImg(is_yue == 0 ? 'img/k30.png' : 'img/k62.png')" mode=""></image>
						</view>
					</view>
				</view>
				<view class="pay4 f-c mt20">
					<view @click="ischeck = !ischeck" class="f-c-c">
						<image style="width: 35rpx;height: 35rpx;" :src="$indexImg(ischeck ? 'img/k62.png' : 'img/k30.png')" mode=""></image>
					</view>
					<view class="ml20">我已满18周岁，已阅读并同意 <text style="color:  rgba(255, 105, 39, 1);" @click="_A.go('packageRule/battle/battle?id=1&title=用户协议')">《用户协议》</text> </view>
				</view>
				<view class="rule">
					<scroll-view class="rule-inner" scroll-y>
						<view v-html="content"></view>
					</scroll-view>
				</view>
				
				<view class="btn" @tap="$u.throttle(payment, 1000)">
					确定支付
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				yue:'',
				shopList:[],
				ischeck:false,
				is_yue:true,
				total_check:false,
				payType:1,
				orderDetail:'',
				result:'',
				index1:0, //编辑0 完成1 状态
				content:''
			}
		},
		onLoad() {
			
			let _this = this
			uni.getSystemInfo({
			  success: function (res) {
				console.log(res)
				if(res.platform == 'android'){
					_this.payType = 3
				}else if(res.platform == 'ios'){
					_this.payType = 2
				}else if(res.platform == 'devtools'){
					_this.payType = 1
				}
			  },
			  fail: function (err) {
			    console.error('获取设备信息失败：', err);
			  }
			});
			
			this.$request({
				url:'user',
				data: {},
				success: res => {
					this.yue = res.userinfo.yue
				}
			})
		},
		onReady() {
			this.$request({
				url: `danye`,
				data: {
					type:4
				},
				success: res => {
					this.content = res.content2
				},
				error: err => {
				}
			})
		},
		methods: {
			swichPay(i){
				this.payType = i
			},
			confirm(){
				let _this = this
				
				const arr = this.shopList
				  .filter(item => item.is_check)
				  .map(v => v.id)
				  .join(',');
				
				this.$request({
					url: 'product_cart_del',
					data: {cart_id:arr},
					success: res => {
						uni.showToast({
							icon:'none',
							title:'删除成功',
							success() {
								_this.$refs.tishiPop.close()
								_this.mescroll.resetUpScroll(true)
							}
						})
						
						
					}
				})
			},
			submit(){
				const arr = this.shopList
				  .filter(item => item.is_check)
				  .map(v => v.id)
				  .join(',');
				  
				this.$request({
					url: 'product_cart_orderinfo',
					data: {cart_id:arr,pay_type:this.payType,is_yue:this.is_yue ? 1 : 0},
					success: res => {
						this.orderDetail = res
						
						this.$refs.payPop.open()
					}
				})
			},
			payment(){
				if(!this.ischeck){
					this._A.toast('请先同意协议')
					return
				}
				
				const arr = this.shopList
				  .filter(item => item.is_check)
				  .map(v => v.id)
				  .join(',');
				
				this.$request({
					url: 'product_cart_orderadd',
					data: {cart_id:arr,pay_type:this.payType,is_yue:this.is_yue ? 1 : 0},
					success: res => {
						this.result = res.result
						this.$refs.payPop.close()
						this.mescroll.resetUpScroll(true)
					}
				})
			},
			totalCheck(){
				this.total_check = !this.total_check
				
				if(this.total_check){
					this.shopList.forEach((v,index)=>{
						this.$set(v,'check_num',v.num)
						this.$set(v,'is_check',true)
					})
				}else{
					this.shopList.forEach((v,index)=>{
						this.$set(v,'check_num',0)
						this.$set(v,'is_check',false)
					})
				}
			},
			checkIsCheck(item,i){
				item.is_check = !item.is_check
				
				if(item.is_check){
					this.$set(this.shopList[i],'check_num',item.num)
				}else{
					this.$set(this.shopList[i],'check_num',0)
				}
				
				this.$set(this.shopList[i],'is_check',item.is_check)
				
				let p = 0
				
				console.log(p)
				
				this.shopList.forEach((v,index)=>{
					if(!v.is_check){
						p += 1
					}
				})
				console.log(p)
				if(p>0){
					this.total_check = false
				}else{
					this.total_check = true
				}
			},
			jian(item,i){
				console.log(item)
				if(item.check_num == 0){
					return
				}else{
					item.check_num = item.check_num - 1
					this.$set(this.shopList[i],'check_num',item.check_num)
				}
				let p = 0
				this.shopList.forEach((v,index)=>{
					if(!v.is_check){
						p += 1
					}
				})
				console.log(p)
				if(p>0){
					this.total_check = false
				}else{
					this.total_check = true
				}
			},
			jia(item,i){
				console.log(item)
				
				if(item.check_num == item.num){
					return
				}else{
					item.check_num = item.check_num + 1
					this.$set(this.shopList[i],'check_num',item.check_num)
				}
				
				let p = 0
				this.shopList.forEach((v,index)=>{
					if(!v.is_check){
						p += 1
					}
				})
				
				if(p>0){
					this.total_check = false
				}else{
					this.total_check = true
				}
			},
			init(page){
				this.$request({
					url: 'product_cart',
					data: {page:page.num},
					success: res => {
						if(page.num == 1){
							this.shopList = res.list
						}else{
							this.shopList.push(...res.list)
						}
						
						this.shopList.forEach(v=>{
							if(!v.check_num){
								this.$set(v,'check_num',0)
							}
							
							if(!v.is_check){
								this.$set(v,'is_check',false)
							}
						})
						
						this.mescroll.endBySize(res.list.length, res.count)
					}
				})
			}
		}
	}
</script>

<style lang="scss">
	
.list{
	.item{
		border: none;
		margin-bottom: 20rpx;
	}
}

.item{
	width: 690rpx;
	margin: 0 auto;
	height: 240rpx;
	background: #F0EBE4;
	border-radius: 16rpx 16rpx 16rpx 16rpx;
	border: 2rpx solid #965538;
	margin-bottom: 20rpx;
}

.item1{
	padding-right: 30rpx;
	display: flex;
	justify-content: space-between;
	flex-flow: column;
	height: 180rpx;
	width: 500rpx;
}

.txt1{
	font-weight: 350;
	font-size: 24rpx;
	color: #FF8E5B;
}

.txt2{
	font-weight: 350;
	font-size: 24rpx;
	color: #3D3D3D;
}

.title{
	font-weight: 500;
	font-size: 28rpx;
	color: #3D3D3D;
}

.money{
	font-weight: 500;
	font-size: 28rpx;
	color: #FF6927;
}

.box{
	padding: 0 7rpx;
	width: 170rpx;
	height: 56rpx;
	background: #F0EBE4;
	border-radius: 12rpx 12rpx 12rpx 12rpx;
	border: 2rpx solid #965538;
	
	
	image{
		width: 44rpx;
		height: 44rpx;
	}
	
	
}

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

.bottom{
	border-top: 4rpx solid #965538;
	border-radius: 50rpx 50rpx 0 0;
	bottom: 0;
	width: 750rpx;
	height: 160rpx;
	background: #F0EBE4;
	padding: 0 20rpx;
	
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
}

.pay{
	background: #F0EBE4;
	border-radius: 40rpx 40rpx 0rpx 0rpx;
	border: 4rpx solid #965538;
	padding-bottom: 30rpx;
	
	.top1{
		width: 700rpx;
		height: 144rpx;
		position: absolute;
		top: 0;
		left: 50%;
		transform: translate(-50%);
		background: url($indexImg + 'img/k48.png') no-repeat 0 0 / 100% 100%;
	}
	
	.pay1{
		
		.title{
			
			width: 160rpx;
			height: 50rpx;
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
	
	.pay2{
		width: 690rpx;
		margin: 0 auto;
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 500;
		font-size: 28rpx;
		color: #232323;
		line-height: 42rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
		border-bottom: 2rpx solid rgba(237, 202, 168, 0.3);
		// padding-bottom: 20rpx;
		
		view{
			padding: 10rpx 0;
		}
		
	}
	
	.pay3{
		padding-top: 30rpx;
		width: 690rpx;
		margin: 0 auto;
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 500;
		font-size: 28rpx;
		color: #232323;
		
		.tubiao{
			
			image{
				width: 50rpx;
				height: 50rpx;
			}
		}
		
		.check{
			
			image{
				width: 35rpx;
				height: 35rpx;
			}
		}
	}
	
	.rule {
		width: 690rpx;
		margin: 30rpx auto;
		border-radius: 20rpx;
		box-sizing: border-box;
	
		.rule-inner {
			max-height: 140rpx;
			font-size: 27rpx;
			color: #999999;
		}
	}
	
	.pay4{
		width: 690rpx;
		margin: 30rpx auto 0;
	}
	
	.btn{
		width: 650rpx;
		margin: 0 auto;
		height: 92rpx;
		background: #FF6927;
		border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
		border: 2rpx solid #965538;
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 500;
		font-size: 36rpx;
		color: #FFFFFF;
		line-height: 92rpx;
		text-align: center;
		font-style: normal;
		text-transform: none;
	}
}
</style>
