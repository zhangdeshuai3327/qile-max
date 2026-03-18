<template>
	<view class="container">
		
		<Header title="购物车"></Header>
		
		<view class="f-j-c" v-if="shopList && shopList.length > 0" style="padding: 0rpx 30rpx 20rpx; ">
			<view class="txt1">支付成功后，可前往【背包】查看赏品或申请发货</view>
			<view class="txt2" @click="index1 = index1 == 1 ? 0 : 1">{{index1 == 0 ? '编辑' : '完成'}}</view>
		</view>
		
		<mescroll-body @init="mescrollInit" @down="downCallback" @up="init">
			 <!-- 空购物车状态（新增） -->
			<view v-if="shopList.length === 0" class="empty-cart f-c-c">
				<!-- 空购物车图片 -->
				<image class="empty-img" :src="$indexImg('nothing.png')" mode="widthFix" style="width: 320rpx; max-width: 100%"></image>
				<view class="empty-txt">空空如也~</view>
				<!-- 去商城按钮 -->
				<view class="go-shop-btn f-c-c" @click="goToShop">去商城</view>
			</view>
			<view v-else  class="item f-c mb20"  :class="{'item-dark': index1 === 1 && item.is_check}" v-for="(item,index) in shopList" :key="index">
				<image @click="checkIsCheck(item,index)" style="width: 35rpx;height: 35rpx;" class="ml20" :src="$indexImg(item.is_check? 'img/k31.png' : 'img/k30.png')" mode=""></image>
				<image class="ml20 mr20 item-img" style="width: 180rpx;height: 180rpx;" :src="item.imgurl || $indexImg('img/logo.png')" mode=""></image>
				<view class="item1">
					<view class="title-wrap">
						<view v-if="item.is_ys == 1" class="item-ys-tag">预售</view>
						<view class="title">{{item.title}}</view>
					</view>
					<!-- 预售：定金/尾款 + 数量 + 截止日期 -->
					<template v-if="item.is_ys == 1">
						<view class="item-ys-price-row">
							<view class="item-ys-price-left">
								<text class="item-ys-label">定金</text>
								<text class="item-ys-amount">¥{{ item.deposit || '0.00' }}</text>
								<text class="item-ys-label ml16">尾款</text>
								<text class="item-ys-amount">¥{{ item.old_price != null ? item.old_price : (item.price || '0.00') }}</text>
							</view>
							<view class="number">×{{ item.check_num }}</view>
						</view>
						<view v-if="item.deposit_deadline" class="item-ys-deadline">{{ item.deposit_deadline }}前支付定金</view>
					</template>
					<!-- 现价：单价 + 数量选择器 -->
					<view v-else class="f-j-c">
						<view class="money">￥{{item.price}}</view>
						<view class="box f-j-c">
							<view @click="jian(item,index)" class="f-c">-</view>
							<view class="f-c-c">{{item.check_num}}</view>
							<view @click="jia(item,index)" class="f-c">+</view>
						</view>
					</view>
				</view>
			</view>
		</mescroll-body>
		
		<view class="bottom fixed f-j-c">
			<view class="f-c" @click="totalCheck"><image style="width: 35rpx;height: 35rpx;" class="ml20" :src="$indexImg(total_check ? 'img/k31.png' : 'img/k30.png')" mode=""></image>全选
				<view class="total-info">
					<text>已选<text style="color: #FF6927;">{{selectedGoodsCount}}</text> 件商品</text>
					<text>合计:<text style="color: #FF6927;">¥{{selectedGoodsTotal}}</text></text>
  				</view>
			</view>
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
						<background-image :src="$indexImg('title.png')" mode="">订单确认</background-image>
					</view>
					<view @click="$refs.payPop.close()" class="close f-c-c">
						<image :src="$indexImg('img/k49.png')" mode=""></image>
					</view>
				</view>
				
				<scroll-view :style="{height:orderDetail.cart.length == 1 ? 'fit-content' : '500rpx'}" scroll-y="true" >
					<view class="list">
						<view class="item f-c pay-item" v-for="(item,index) in orderDetail.cart" :key="index">
							<image class="ml20 mr20" style="width: 180rpx;height: 180rpx;" :src="item.imgurl || $indexImg('img/logo.png')" mode=""></image>
							<view class="item1">
								<view class="title-wrap">
									<view v-if="item.is_ys == 1" class="item-ys-tag">预售</view>
									<view class="title">{{item.title}}</view>
								</view>
								<template v-if="item.is_ys == 1">
									<view class="item-ys-price-row">
										<view class="item-ys-price-left">
											<text class="item-ys-label">定金</text>
											<text class="item-ys-amount">¥{{ item.deposit || '0.00' }}</text>
											<text class="item-ys-label ml16">尾款</text>
											<text class="item-ys-amount">¥{{ item.old_price != null ? item.old_price : (item.price || '0.00') }}</text>
										</view>
										<view class="number">x{{item.num}}</view>
									</view>
								</template>
								<view v-else class="f-j-c">
									<view class="money">￥{{item.price}}</view>
									<view class="number">x{{item.num}}</view>
								</view>
							</view>
						</view>
					</view>
				</scroll-view>
				
				<view class="pay2">
					<view class="f-j-c">
						<view>订单价格</view>
						<view>￥{{orderDetail.total}}</view>
					</view>
				</view>
				<!--<view class="pay2">
					<view class="f-j-c">
						<view>订单数量</view>
						<view>x{{orderDetail.cart.length}}</view>
					</view>
				</view>-->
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
					支付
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
		// 新增计算属性
		computed: {
			// 计算选中的商品总数量
			selectedGoodsCount() {
				return this.shopList.reduce((total, item) => {
					// 只统计选中的商品，check_num是选中数量（原逻辑），无则用num
					if (item.is_check) {
						total += item.check_num || item.num;
					}
					return total;
				}, 0);
			},
			// 计算选中商品的合计价格（保留2位小数）
			selectedGoodsTotal() {
				const totalPrice = this.shopList.reduce((sum, item) => {
					if (item.is_check) {
						const count = item.check_num || item.num;
						sum += Number(item.price) * count; // 价格转数字后计算
					}
					return sum;
				}, 0);
				return totalPrice.toFixed(2); // 格式化价格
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

			goToShop(){
				uni.switchTab({
        url: '/pages/strangeShop/strangeShop',
        success: () => {
        },
        fail: (err) => {
            // 兜底提示
            uni.showToast({
                icon: 'none',
                title: '跳转商城失败，请重试'
            });
        }
    })
			},
			swichPay(i){
				this.payType = i
			},
			confirm(){
				 // 筛选出已选中的商品
			const selectedItems = this.shopList.filter(item => item.is_check);
				if (selectedItems.length === 0) {
					uni.showToast({
					icon: 'none',
					title: '您还没有选择商品哦！'
					});
					this.$refs.tishiPop.close(); // 关闭弹窗
					return;
				}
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
				 // 筛选出已选中的商品
				const selectedItems = this.shopList.filter(item => item.is_check);
				// 校验是否有选中的商品
					if (selectedItems.length === 0) {
						uni.showToast({
						icon: 'none',
						title: '您还没有选择商品哦！'
						});
						return; // 终止后续逻辑执行
					}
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
						this.$set(v,'check_num',v.check_num|| v.origin_num)
						this.$set(v,'is_check',true)
					})
				}else{
					this.shopList.forEach((v,index)=>{
						//this.$set(v,'check_num',0)
						this.$set(v,'is_check',false)
					})
				}
			},
			checkIsCheck(item,i){
				item.is_check = !item.is_check
				
				if(item.is_check){
					this.$set(this.shopList[i],'check_num',item.num|| item.origin_num);
				}else{
					//this.$set(this.shopList[i],'check_num',0)
				}
				
				this.$set(this.shopList[i],'is_check',item.is_check)
				
				let p = 0
				
				console.log(p)
				
				this.shopList.forEach((v,index)=>{
					if(!v.is_check){
						p += 1
					}
				})
				this.total_check = p === 0;
				console.log(p)
				if(p>0){
					this.total_check = false
				}else{
					this.total_check = true
				}
			},
			jian(item,i){
  				// 数量最少为1
				if(item.check_num <= 1) return;
				
				this.$set(this.shopList[i],'check_num', item.check_num - 1);
				
				// 同步到后端（根据实际接口调整参数）
				this.updateCartNum(item.id, this.shopList[i].check_num);
				
				// 适配全选状态（数量修改后，若有未选中商品，取消全选）
				this.checkTotalCheckStatus();
							},
			jia(item,i){
					// 数量最多不超过商品总数量num
					if(item.check_num >= item.num) {
					uni.showToast({
					icon: 'none',
					title: '已达最大购买数量'
					});
					return;
				}
					this.$set(this.shopList[i],'check_num', item.check_num + 1);
					
					// 同步到后端（根据实际接口调整参数）
					this.updateCartNum(item.id, this.shopList[i].check_num);
					
					// 适配全选状态
					this.checkTotalCheckStatus();
					},
					// 检查全选状态（数量修改后更新全选按钮）
					checkTotalCheckStatus(){
					let p = 0;
					this.shopList.forEach((v)=>{
						if(!v.is_check){
						p += 1;
						}
					});
					this.total_check = p === 0;
					},
					totalCheck(){
					this.total_check = !this.total_check;
					
					if(this.total_check){
						this.shopList.forEach((v,index)=>{
						this.$set(v,'check_num',v.num); // 全选时数量设为商品总数量
						this.$set(v,'is_check',true);
						})
					}else{
						this.shopList.forEach((v,index)=>{
						this.$set(v,'check_num',1); // 取消全选时数量重置为1（而非0）
						this.$set(v,'is_check',false);
						})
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
						
						this.shopList.forEach((v, index) => {
							if(!v.origin_num){
								this.$set(v, 'origin_num', v.num)
							}
							if(!v.check_num){
								this.$set(v,'check_num',v.origin_num)
							}
							if(!v.is_check){
								this.$set(v,'is_check',false)
							}
							if(v.check_num > v.num){
								this.$set(v, 'check_num', v.num)
							}
							
							this.fetchProductDetail(v, index)
						})
						
						this.mescroll.endBySize(res.list.length, res.count)
					}
				})
			},
			fetchProductDetail(item, index) {
				this.$request({
					url: 'product_detail',
					data: { product_id: item.product_id },
					success: res => {
						const p = res.product
						if (!p) return
						const fields = ['is_ys', 'deposit', 'old_price', 'deposit_deadline']
						fields.forEach(key => {
							if (p[key] !== undefined) {
								this.$set(this.shopList[index], key, p[key])
							}
						})
					}
				})
			}
		}
	}
</script>

<style lang="scss">
	.container{
		padding-bottom: 160rpx;
		min-height: 100vh;
		background: linear-gradient(180deg, #FFECDC 0%, #FFFFFF 500rpx);
	}
	
.list{
	padding: 20rpx;
	box-sizing: border-box;
	.item{
		gap: 38rpx 0;
		display: flex;
		border: none;
		margin-bottom: 32rpx;
		display: block;
		min-height: 180rpx;
		&:last-child{
			margin-bottom: 0;
		}
		.item1{
			display: flex;
			flex-direction: column;
			justify-content: space-between;
			margin-bottom: 20rpx;
			.title{
				font-family: Source Han Sans, Source Han Sans;
				font-weight: 500;
				font-size: 28rpx;
				color: #333333;
				line-height: 40rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
			}
			.image{
				width: 180rpx;
				height: 180rpx;
				border-radius: 10rpx 10rpx 10rpx 10rpx
			}
		}
	}
}

.empty-cart{
	width: 100%;
    padding: 100rpx 0;
	display:flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	margin-top: 260rpx;
	.empty-image{

		width: 300rpx;
		height: 250rpx;
		margin-bottom: 40rpx;
		
	}
	.empty-txt{
		width: 120rpx;
		height: 28rpx;
		font-family: 思源黑体 CN, 思源黑体 CN;
		font-weight: 513;
		font-size: 24rpx;
		color: #A19F9D;
		line-height: 28rpx;
		text-align: center;
		font-style: normal;
		text-transform: none;
		margin-top:  38rpx;
	}
	.go-shop-btn{
		width: 260rpx;
		height: 92rpx;
		background: linear-gradient( 90deg, #FFC947 0%, #FF7029 100%);
		border-radius: 500rpx 500rpx 500rpx 500rpx;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 500;
		font-size: 36rpx;
		color: #FFFFFF;
		line-height: 52rpx;
		text-align: center;
		font-style: normal;
		text-transform: none;
		margin-top:  40rpx;
	}
}
.item{
	width: 690rpx;
	margin: 0 auto;
	min-height: 228rpx;
	padding: 20rpx 0;
	box-sizing: border-box;
	background: #FFFFFF;
	box-shadow: 0rpx 2rpx 12rpx 0rpx rgba(255,230,176,0.3),
				0rpx 0rpx 10rpx 0rpx rgba(255, 245, 230, 0.8);
	border-radius: 24rpx;
	margin-bottom: 24rpx;
	border: 1px solid rgba(255, 245, 230, 0.8);
	z-index: 10;
	position: relative;
}

.item1{
	padding-right: 30rpx;
	display: flex;
	justify-content: space-between;
	flex-flow: column;

	width: 500rpx;
	width: 398rpx;
	min-height: 164rpx;
	border-radius: 0rpx 0rpx 0rpx 0rpx;
}

/* 预售：标题与标签 */
.title-wrap{
	display: flex;
	align-items: flex-start;
	gap: 8rpx;
	.item-ys-tag{ flex-shrink: 0; margin-top: 6rpx; }
	.title{ flex: 1; min-width: 0; }
}
.item-ys-tag{
	display: inline-flex;
	align-items: center;
	justify-content: center;
	padding: 0 10rpx;
	height: 32rpx;
	background: linear-gradient( 89deg, #E3FFBA 0%, #B9FCBA 100%);
	border-radius: 8rpx;
	font-family: PingFang SC, PingFang SC;
	font-weight: 400;
	font-size: 20rpx;
	color: #3D3834;
	line-height: 32rpx;
	text-align: center;
	white-space: nowrap;
}
/* 预售：定金/尾款 + 数量 一行 */
.item-ys-price-row{
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-top: 8rpx;
	font-size: 24rpx;
	line-height: 36rpx;
	.item-ys-price-left{
		display: flex;
		align-items: center;
	}
	.item-ys-label{ color: #1EB317; }
	.item-ys-amount{ color: #1EB317; font-weight: 700; margin-left: 4rpx; }
	.ml16{ margin-left: 16rpx; }
}
.item-ys-deadline{
	margin-top: 4rpx;
	font-size: 22rpx;
	color: #A19F9D;
	line-height: 32rpx;
}
.item-ys-row{
	margin-top: 4rpx;
}
// 商品卡片变暗样式（仅编辑模式选中时生效）
/*.item-dark {
  opacity: 0.85; // 整体透明度降低，基础变暗
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
	background: rgba(216,216,216,0.58);
    border-radius: 24rpx; // 和卡片圆角保持一致，避免突兀
    pointer-events: none; // 关键：遮罩不影响卡片内元素的点击事件（如复选框、图片）
  }
}*/


.txt1{
	width: 528rpx;
	height: 36rpx;
	font-family: Source Han Sans, Source Han Sans;
	font-weight: 350;
	font-size: 24rpx;
	color: #A19F9D;
	line-height: 36rpx;
	text-align: left;
	font-style: normal;
	text-transform: none;
}

.txt2{
	width: 48rpx;
	height: 36rpx;
	font-family: Source Han Sans, Source Han Sans;
	font-weight: 350;
	font-size: 24rpx;
	color: #FF6927;
	line-height: 36rpx;
	text-align: right;
	font-style: normal;
	text-transform: none;
}

.title{
	font-family: Source Han Sans-Medium;
	font-weight: 500;
	font-size: 28rpx;
	color: #3D3834;
	line-height: 40rpx;
	text-align: left;
	font-style: normal;
	text-transform: none;
}

.money{
	font-family: D-DIN, D-DIN;
	font-weight: 700;
	font-size: 28rpx;
	color: #FF6927;
	line-height: 30rpx;
	text-align: left;
	font-style: normal;
	text-transform: none;
}

.number{
	width: 38rpx;
	height: 34rpx;
	font-family: Source Han Sans, Source Han Sans;
	font-weight: 400;
	font-size: 24rpx;
	color: #A19F9D;
	line-height: 34rpx;
	text-align: left;
	font-style: normal;
	text-transform: none;
}

.box{
	padding: 0 7rpx;
	width: 170rpx;
	height: 56rpx;
	background: linear-gradient(270deg, #FFE8C8 0%, #FFD7C2 100%);
	border-radius: 24rpx 24rpx 24rpx 24	rpx;
	border: 2rpx solid #FFFFFF;
	
	.f-c{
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

	.f-c-c{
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

	width: 750rpx;
	height: 198rpx;
	background: linear-gradient( 180deg, #FFF2ED 0%, #FFFFFF 100%);
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 0 30rpx;
	box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
	box-sizing: border-box;

	.f-c{
		display: flex;
		height: 40rpx;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 400;
		font-size: 28rpx;
		color: #A19F9D;
		line-height: 40rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
	}

	.m120{
		margin-right: 20rpx;

		}
	}
	.total-info {
		margin-left: 30rpx;
		display: flex;
		flex-direction: column;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 400;
		font-size: 24rpx;
		color: #A19F9D;
		line-height: 34rpx;
		font-style: normal;
		text-transform: none;
	}

	
	.btn{
		width: 296rpx;
		height: 92rpx;
		background: linear-gradient( 90deg, #FFC947 0%, #FF7029 100%);
		border-radius: 500rpx 500rpx 500rpx 500rpx;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 500;
		font-size: 36rpx;
		color: #FFFFFF;
		line-height: 52rpx;
		text-align: center;
		font-style: normal;
		text-transform: none;
	}


.pay{
	background: linear-gradient( 180deg, #FFFFFF 0%, #FFFFFF 100%);
	border-radius: 40rpx 40rpx 0rpx 0rpx;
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

		background: linear-gradient( 89deg, #EBFFC2 0%, #FFF6BC 35.47%, #FFD5A1 100%);
		border-radius: 24rpx 24rpx 0 0;
		.title{
			
			width: 700rpx;
			height: 136rpx;
			display: flex;
			justify-content: center;
			align-items: center;
			font-family: Alimama ShuHeiTi, Alimama ShuHeiTi;
			font-weight: 700;
			font-size: 32rpx;
			color: #3D3834;
			line-height: 40rpx;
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
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 400;
		font-size: 28rpx;
		color: #3D3834;
		line-height: 40rpx;
		text-align: left;
		font-style: normal;
		text-transform: none;
		margin-left: 40rpx;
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
				margin-right: 42rpx;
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
		height: 92rpx;
		background: linear-gradient( 90deg, #FFC947 0%, #FF7029 100%);
		border-radius: 500rpx 500rpx 500rpx 500rpx;
		font-family: Source Han Sans, Source Han Sans;
		font-weight: 500;
		font-size: 36rpx;
		color: #FFFFFF;
		line-height: 52rpx;
		text-align: center;
		font-style: normal;
		text-transform: none;
		margin-left: 40rpx;
		margin-top: 44rpx;
		display: flex;
		justify-content: center;
		align-items: center;
	}
}
</style>
