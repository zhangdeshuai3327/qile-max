<template>
	<view class="container">
		<Header :isBack="false" titleColor="#fff" title="我的"></Header>
		
		
		<!-- #ifdef MP-WEIXIN -->
			<view @click="user_info.ID == '0' ? _A.go('pages/login/wxLogin/wxLogin') : _A.go('pages/strangeMe/change/change')" class="f-j-c info-box">
				<view class="f-c">
					<view class="avatar f-c-c">
						<image :src="user_info.headimg || $indexImg('img/default_user.png')" mode=""></image>
					</view>
					<view class="info ml20">
						<view>{{user_info.nickname || '用户昵称'}}</view>
						<view class="mt10 f-c">
							<view class="f-c mr20">
								<image style="width: 108rpx;height: 46rpx;" :src="$indexImg('img/k26.png')" mode=""></image>
							</view>
							<view style="font-size: 26rpx;">UID：{{user_info.ID}}</view>
						</view>
					</view>
				</view>
				<view class="right">
					<image class="wh100" :src="$indexImg('img/right.png')" mode=""></image>
				</view>
			</view>
		<!-- #endif -->
		
		<!-- #ifndef MP-WEIXIN -->
			<view @click="user_info.ID == '0' ? _A.go('pages/login/appLogin/appLogin') : _A.go('pages/strangeMe/change/change')" class="f-j-c info-box">
				<view class="f-c">
					<view class="avatar f-c-c">
						<image :src="user_info.headimg || $indexImg('img/default_user.png')" mode=""></image>
					</view>
					<view class="info ml20">
						<view>{{user_info.nickname || '用户昵称'}}</view>
						<view class="mt10 f-c">
							<view class="f-c mr20">
								<image style="width: 108rpx;height: 46rpx;" :src="$indexImg('img/k26.png')" mode=""></image>
							</view>
							<view style="font-size: 26rpx;">UID：{{user_info.ID}}</view>
						</view>
					</view>
				</view>
				<view class="right">
					<image class="wh100" :src="$indexImg('img/right.png')" mode=""></image>
				</view>
			</view>
		<!-- #endif -->
		
		
		
		<view class="quanyi f-j-c">
			<view>
				<view class="quanyi1">VIP专属权益</view>
				<view>
					<view style="display: flex;justify-content: flex-end;width: 406rpx;">
						{{Number(user_info.consume) || 0}}/{{user_info.xia_jinyan || 0}}
					</view>
					<view class="quanyi1_progress mt10">
						<view :style="{width: `${user_info.xiaofei_jindu || 0}%`}"></view>
					</view>
				</view>
			</view>
			<view @click="_A.go('pages/strangeMe/quanyi/quanyi')" class="wh100" style="display: flex;justify-content: flex-end;align-items: center;">
				<image style="width: 200rpx;height: 68rpx;" :src="$indexImg('img/k27.png')" mode=""></image>
			</view>
		</view>
		
		<!-- #ifndef MP-WEIXIN -->
		<view class="jin f-j-c">
			<view @click="_A.go('pages/strangeMe/zuanshi/zuanshi')" class="jin1 f-j-c">
				<view>
					<view class="text1">{{user_info.yue}}</view>
					<view class="text2">我的钻石</view>
				</view>
				
				<!-- #ifndef MP-WEIXIN -->
				<view @click.stop="_A.go('pages/strangeMe/chongzhi/chongzhi')" class="chongzhi" v-if="user_info.is_chongzhi == 1">
					去充值
				</view>
				<!-- #endif -->
				
				
			</view>
			<view @click="_A.go('pages/strangeMe/kajuan/kajuan')" class="jin2 f-c">
				<view>
					<view class="text1">{{user_info.coupon_num}}</view>
					<view class="text2">我的卡券</view>
				</view>
			</view>
		</view>
		<!-- #endif -->
		
		<!-- #ifdef MP-WEIXIN -->
		<view class="jin f-j-c">
			<view @click="_A.go('pages/strangeMe/zuanshi/zuanshi')" class="jin1 f-j-c">
				<view>
					<view class="text1">{{user_info.yue}}</view>
					<view class="text2">我的钻石</view>
				</view>
				
				<!-- #ifndef MP-WEIXIN -->
				<view @click.stop="_A.go('pages/strangeMe/chongzhi/chongzhi')" class="chongzhi" v-if="user_info.is_chongzhi == 1">
					去充值
				</view>
				<!-- #endif -->
				
				
			</view>
			<view @click="_A.go('pages/strangeMe/kajuan/kajuan')" class="jin2 f-c">
				<view>
					<view class="text1">{{user_info.coupon_num}}</view>
					<view class="text2">我的卡券</view>
				</view>
			</view>
		</view>
		<!-- #endif -->
		
		<!-- <view @click="_A.go('pages/strangeMe/enterApp/enterApp')" class="f-c-c mb20">
			<image style="width: 690rpx;height: 190rpx;" :src="$indexImg('img/k104.png')" mode=""></image>
		</view> -->
		<!-- #ifdef MP-WEIXIN -->
		<view @click="_A.go('pages/strangeMe/enterApp/enterApp')" class="f-c-c mb20">
			<image style="width: 690rpx;height: 190rpx;" :src="$indexImg('img/k104.png')" mode=""></image>
		</view>
		<!-- #endif -->
		
		<view class="bottom1">
			<view class="ml30 title mt30">我的订单</view>
			<view class="bottom-nav">
				<view @click="_A.go(item.path)" class="bottom-nav-1" v-for="(item,index) in bottomList1" :key="index">
					<view>
						<image lazy-load="" :src="$indexImg(item.img)" mode=""></image>
					</view>
					<view>
						{{item.title}}
					</view>
				</view>
			</view>
		</view>
		
		<view class="bottom2">
			<view class="bottom-nav">
			  <view 
			    v-for="(item, index) in bottomList2" 
			    :key="index"
			    class="bottom-nav-1"
			  >
			  
			  
			  <!-- #ifndef MP-WEIXIN -->
			  <!-- 情况2：如果是“兑换码”，弹出弹窗 -->
			  <view 
			    v-if="item.title == '客服中心'" 
			    @click="kefu"
			    class="nav-item"
			  >
			    <view class="f-c-c">
			    					  <image :src="$indexImg(item.img)" mode="aspectFit"></image>
			    </view>
			    <view class="title1">{{ item.title }}</view>
			  </view>
			  <!-- #endif -->
			  
			   <!-- #ifdef MP-WEIXIN -->
			   <button 
			   style="background-color: #00000000;"
			     v-if="item.title == '客服中心'" 
			     open-type="contact" 
			     class="contact-button"
			   >
			     <view class="f-c-c">
			     					  <image :src="$indexImg(item.img)" mode="aspectFit"></image>
			     </view>
			     <view class="title1">{{ item.title }}</view>
			   </button>
			   <!-- #endif -->
				
			    <!-- 情况2：如果是“兑换码”，弹出弹窗 -->
			    <view 
			      v-else-if="item.title == '兑换码'" 
			      @click="$refs.duihuanPop.open()"
			      class="nav-item"
			    >
			      <view class="f-c-c">
			      					  <image :src="$indexImg(item.img)" mode="aspectFit"></image>
			      </view>
			      <view class="title1">{{ item.title }}</view>
			    </view>
			
			    <!-- 情况3：其他项，正常跳转 -->
			    <view 
			      v-else 
			      @click="_A.go(item.path)" 
			      class="nav-item"
			    >
			      <view class="f-c-c">
					  <image :src="$indexImg(item.img)" mode="aspectFit"></image>
				  </view>
			      <view class="title1">{{ item.title }}</view>
			    </view>
			  </view>
			</view>
		</view>
		
		<!-- #ifndef MP-WEIXIN -->
		<view class="btn f-c-c" @click="tuichu">注销登录</view>
		<!-- #endif -->
		
		<uni-popup ref="duihuanPop" type="center">
			<view>
				<view :style="{background:`url(${$indexImg('img/k186.png')}) no-repeat 0 0 / 100% 100%`}" class="duihuanpop">
					<input v-model="duihuanma" type="text" placeholder="请输入兑换码"/>
					<view class="ty1 mt20">兑换说明</view>
					<view class="ty2 mt20">凭兑换码可以兑换官方发布的卡片、优惠券 等礼品，最终解释权为官方所有。</view>
					<view @tap="$u.throttle(duihaun, 1000)" class="btn f-c-c mt200">立即兑换</view>
				</view>
			</view>
		</uni-popup>
		
		<Tabbar :index="3" />
	</view>
</template>

<script>
	export default {
		data() {
			return {
				duihuanma:'',
				user_info:{},
				bottomList1:[
					{title:'待发货',img:'img/me1.png',path:'pages/strangeMe/order/order?type=0'},
					{title:'待收货',img:'img/me2.png',path:'pages/strangeMe/order/order?type=1'},
					{title:'已完成',img:'img/me3.png',path:'pages/strangeMe/order/order?type=2'}
				],
				bottomList2:[]
			}
		},
		onShow() {
			this.$request({
				url:'user',
				data: {},
				success: res => {
					this.user_info = res.userinfo
					
					if(res.userinfo.is_fenxiang == 1){
						this.bottomList2 = [
							{title:'战令',img:'img/me4.png',path:'packageBattleOrder/battleIndex/battleIndex'},
							{title:'邀请好友',img:'img/me5.png',path:'packageInviteFriend/InviteFriend/InviteFriend'},
							{title:'购物车',img:'img/me6.png',path:'pages/strangeWarehouse/gouwu/gouwu'},
							{title:'兑换码',img:'img/me7.png'},
							{title:'收货地址',img:'img/me8.png',path:'pages/strangeMe/address/address'},
							{title:'客服中心',img:'img/me9.png'},
							{title:'设置',img:'img/me10.png',path:'pages/strangeMe/set/set'}
						]
					}else{
						this.bottomList2 = [
							{title:'战令',img:'img/me4.png',path:'packageBattleOrder/battleIndex/battleIndex'},
							{title:'购物车',img:'img/me6.png',path:'pages/strangeWarehouse/gouwu/gouwu'},
							{title:'兑换码',img:'img/me7.png'},
							{title:'收货地址',img:'img/me8.png',path:'pages/strangeMe/address/address'},
							{title:'客服中心',img:'img/me9.png'},
							{title:'设置',img:'img/me10.png',path:'pages/strangeMe/set/set'}
						]
					}
				}
			})
		},
		onReady() {
			
		},
		methods: {
			tuichu(){
				
				let _this = this
				
				uni.showModal({
					title: "注销账号",
					content:'确认注销账号吗？',
					confirmText: '确定',
					cancelText: '取消',
					success: data => {
						if (data.confirm) {
							_this.$request({
								url:'cancellation',
								data: {
									
								},
								success: res => {
									_this.$request({
										url:'user',
										data: {},
										success: res => {
											_this.user_info = res.userinfo
											
											if(res.userinfo.is_fenxiang == 1){
												_this.bottomList2 = [
													{title:'战令',img:'img/me4.png',path:'packageBattleOrder/battleIndex/battleIndex'},
													{title:'邀请好友',img:'img/me5.png',path:'packageInviteFriend/InviteFriend/InviteFriend'},
													{title:'购物车',img:'img/me6.png',path:'pages/strangeWarehouse/gouwu/gouwu'},
													{title:'兑换码',img:'img/me7.png'},
													{title:'收货地址',img:'img/me8.png',path:'pages/strangeMe/address/address'},
													{title:'客服中心',img:'img/me9.png'},
													{title:'设置',img:'img/me10.png',path:'pages/strangeMe/set/set'}
												]
											}else{
												_this.bottomList2 = [
													{title:'战令',img:'img/me4.png',path:'packageBattleOrder/battleIndex/battleIndex'},
													{title:'购物车',img:'img/me6.png',path:'pages/strangeWarehouse/gouwu/gouwu'},
													{title:'兑换码',img:'img/me7.png'},
													{title:'收货地址',img:'img/me8.png',path:'pages/strangeMe/address/address'},
													{title:'客服中心',img:'img/me9.png'},
													{title:'设置',img:'img/me10.png',path:'pages/strangeMe/set/set'}
												]
											}
										}
									})
								}
							})
						} else if (data.cancel) {
							
						}
					}
				})
			},
			duihaun(){
				let _this = this
				this.$request({
					url:'exchange_code',
					data: {code:this.duihuanma},
					success: res => {
						uni.showToast({
							icon:'none',
							title:'兑换' + res.title + '成功',
							success() {
								setTimeout(()=>{
									_this.duihuanma = ''
									_this.$refs.duihuanPop.close()
								},1000)
							}
						})
					},error:res => {
						
					}
				})
			},
			kefu(){
				this.$request({
				    url: 'configure',
				    success: (res) => {
				        const kefuUrl = res.kefu;
				        if (!kefuUrl) {
				            uni.showToast({ title: '客服链接未配置', icon: 'none' });
				            return;
				        }
				
				        // #ifdef H5
				        // H5 端：直接打开新窗口
				        window.open(kefuUrl, '_blank');
				        // #endif
				
				        // #ifdef APP-PLUS
				        // App 端：使用 plus.runtime.openURL 打开外部浏览器或应用
				        plus.runtime.openURL(kefuUrl, (error) => {
				            // 打开失败（比如没有安装能处理该链接的应用）
				            uni.showToast({ title: '无法打开客服链接', icon: 'none', duration: 3000 });
				            console.log('打开客服失败:', error);
				        });
				        // #endif
				    },
				    error: (res) => {
				        this.$refs.duihuanPop.close();
				    }
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
@import 'strangeMe.scss';
.duihuanpop {
		padding: 200rpx 40rpx 0;
		width: 690rpx;
		height: 840rpx;
		text-align: center;
	}
	
	input{
		width: 586rpx;
		margin: 0 auto;
		padding: 0 15rpx;
		height: 88rpx;
		background: #FFFFFF;
		border-radius: 20rpx 20rpx 20rpx 20rpx;
		text-align: center;
	}
	
	.ty1{
		font-family: Source Han Sans CN, Source Han Sans CN;
		font-weight: 500;
		font-size: 28rpx;
		color: #232323;
	}
	
	.ty2{
		font-weight: 350;
		font-size: 28rpx;
		color: #666666;
	}
	
	.btn{
		width: 592rpx;
		height: 92rpx;
		background: #FFE5A7;
		border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
		border: 4rpx solid #965538;
		font-weight: 500;
		font-size: 36rpx;
		color: #894B32;
	}
</style>
