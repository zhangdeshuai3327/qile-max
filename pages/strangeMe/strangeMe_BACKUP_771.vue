<<<<<<< HEAD
<template>
	<view class="container">
		<Header :isBack="false" titleColor="#fff" title=""></Header>
		
		
		<!-- #ifdef MP-WEIXIN -->
			<view @click="user_info.ID == '0' ? _A.go('pages/login/wxLogin/wxLogin') : _A.go('pages/strangeMe/change/change')" class="f-j-c info-box">
				<view class="f-c">
					<view class="avatar f-c-c">
						<image :src="user_info.headimg || $indexImg('img/default_user.png')" mode=""></image>
					</view>
					<view class="info ml20">
						<view class="nickname">{{user_info.nickname || '用户昵称'}}</view>
						<view class="mt10 f-c">
							<view class="f-c mr20">
								<image style="width: 108rpx;height: 46rpx;" :src="$indexImg('img/k26.png')" mode=""></image>
							</view>
							<view style="font-size: 26rpx;">UID：{{user_info.ID}}</view>
						</view>
					</view>
				</view>
				<view class="right">
					<u-icon name="arrow-right" color="#3D3834" size="32"></u-icon>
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
						<view class="nickname">{{user_info.nickname || '用户昵称'}}</view>
						<view class="mt10 f-c">
							<view class="f-c mr20">
								<image style="width: 108rpx;height: 46rpx;" :src="$indexImg('img/k26.png')" mode=""></image>
							</view>
							<view style="font-size: 26rpx;">UID：{{user_info.ID}}</view>
						</view>
					</view>
				</view>
				<view class="right">
					<u-icon name="arrow-right" color="#3D3834" size="32"></u-icon>
				</view>
			</view>
		<!-- #endif -->
		
		
		
		<!-- #ifndef MP-WEIXIN -->
		<view class="middle-wrapper">
			<view class="jin-container">
				<view class="jin-box f-j-c">
					<view @click="_A.go('pages/strangeMe/zuanshi/zuanshi')" class="jin-item">
						<view class="text1">{{user_info.yue}}</view>
						<view class="text2">钻石</view>
					</view>
					<view class="divider"></view>
					<view @click="_A.go('pages/strangeMe/kajuan/kajuan')" class="jin-item">
						<view class="text1">{{user_info.coupon_num}}</view>
						<view class="text2">卡券</view>
					</view>
				</view>
			</view>
			<view class="quanyi" @click="_A.go('pages/strangeMe/quanyi/quanyi')">
				<image class="quanyi-icon" src="../../public/images/vip.png" mode="aspectFit"></image>
			</view>
			<view class="zhanleng" @click="_A.go('packageBattleOrder/battleIndex/battleIndex')">
				<image class="zhanleng-icon" src="../../public/images/batteroder.png" mode="aspectFit"></image>
			</view>
		</view>
		<!-- #endif -->
		
		<!-- #ifdef MP-WEIXIN -->
		<view class="middle-wrapper">
			<view class="jin-container">
				<view class="jin-box f-j-c">
					<view @click="_A.go('pages/strangeMe/zuanshi/zuanshi')" class="jin-item">
						<view class="text1">{{user_info.yue}}</view>
						<view class="text2">钻石</view>
					</view>
					<view class="divider"></view>
					<view @click="_A.go('pages/strangeMe/kajuan/kajuan')" class="jin-item">
						<view class="text1">{{user_info.coupon_num}}</view>
						<view class="text2">卡券</view>
					</view>
				</view>
			</view>
			<view class="quanyi" @click="_A.go('pages/strangeMe/quanyi/quanyi')">
				<image class="quanyi-icon" src="../../public/images/vip.png" mode="aspectFit"></image>
			</view>
			<view class="zhanleng" @click="_A.go('packageBattleOrder/battleIndex/battleIndex')">
				<image class="zhanleng-icon" src="../../public/images/batteroder.png" mode="aspectFit"></image>
			</view>
		</view>
		<!-- #endif -->
		
		<view class="bottom1">
			<view class="title mt30" style="margin-left: 72rpx;">我的订单</view>
			<view class="bottom-nav">
				<view @click="_A.go(item.path)" class="bottom-nav-1" :class="{'ml-cart': index === 3}" v-for="(item,index) in bottomList1" :key="index">
					<view>
						<image v-if="index === 0" src="../../public/images/tobeshipped.png" mode="aspectFit"></image>
						<image v-else-if="index === 1" src="../../public/images/tobegetted.png" mode="aspectFit"></image>
						<image v-else-if="index === 2" src="../../public/images/finished.png" mode="aspectFit"></image>
						<image v-else-if="index === 3" src="../../public/images/shoopingcart.png" mode="aspectFit"></image>
					</view>
					<view>
						{{item.title}}
					</view>
				</view>
			</view>
		</view>
		
		<view @click="_A.go('pages/strangeMe/enterApp/enterApp')" class="ad-banner">
			<image class="ad-image" :src="$indexImg('img/k104.png')" mode=""></image>
		</view>
		
		<view class="bottom2">
			<view class="vertical-nav">
			  <view 
			    v-for="(item, index) in bottomList2" 
			    :key="index"
			    class="nav-item-vertical"
			  >
			    <!-- #ifndef MP-WEIXIN -->
			    <view 
			      v-if="item.title == '客服中心'" 
			      @click="kefu"
			      class="nav-content"
			    >
			      <image v-if="index === 0" src="../../public/images/invent.png" mode="aspectFit"></image>
			      <image v-else-if="index === 1" src="../../public/images/switch.png" mode="aspectFit"></image>
			      <image v-else-if="index === 2" src="../../public/images/address.png" mode="aspectFit"></image>
			      <image v-else-if="index === 3" src="../../public/images/servicecenter.png" mode="aspectFit"></image>
			      <image v-else-if="index === 4" src="../../public/images/setting.png" mode="aspectFit"></image>
			      <view class="nav-title">{{ item.title }}</view>
			      <u-icon name="arrow-right" color="#3D3834" size="32"></u-icon>
			    </view>
			    <!-- #endif -->
			    
			    <!-- #ifdef MP-WEIXIN -->
			    <button 
			      v-if="item.title == '客服中心'" 
			      open-type="contact" 
			      class="nav-content nav-button"
			    >
			      <image v-if="index === 0" src="../../public/images/invent.png" mode="aspectFit"></image>
			      <image v-else-if="index === 1" src="../../public/images/switch.png" mode="aspectFit"></image>
			      <image v-else-if="index === 2" src="../../public/images/address.png" mode="aspectFit"></image>
			      <image v-else-if="index === 3" src="../../public/images/servicecenter.png" mode="aspectFit"></image>
			      <image v-else-if="index === 4" src="../../public/images/setting.png" mode="aspectFit"></image>
			      <view class="nav-title">{{ item.title }}</view>
			      <u-icon name="arrow-right" color="#3D3834" size="32"></u-icon>
			    </button>
			    <!-- #endif -->
			    
			    <view 
			      v-else-if="item.title == '兑换码'" 
			      @click="$refs.duihuanPop.open()"
			      class="nav-content"
			    >
			      <image v-if="index === 0" src="../../public/images/invent.png" mode="aspectFit"></image>
			      <image v-else-if="index === 1" src="../../public/images/switch.png" mode="aspectFit"></image>
			      <image v-else-if="index === 2" src="../../public/images/address.png" mode="aspectFit"></image>
			      <image v-else-if="index === 3" src="../../public/images/servicecenter.png" mode="aspectFit"></image>
			      <image v-else-if="index === 4" src="../../public/images/setting.png" mode="aspectFit"></image>
			      <view class="nav-title">{{ item.title }}</view>
			      <u-icon name="arrow-right" color="#3D3834" size="32"></u-icon>
			    </view>
			    
			    <view 
			      v-else 
			      @click="_A.go(item.path)" 
			      class="nav-content"
			    >
			      <image v-if="index === 0" src="../../public/images/invent.png" mode="aspectFit"></image>
			      <image v-else-if="index === 1" src="../../public/images/switch.png" mode="aspectFit"></image>
			      <image v-else-if="index === 2" src="../../public/images/address.png" mode="aspectFit"></image>
			      <image v-else-if="index === 3" src="../../public/images/servicecenter.png" mode="aspectFit"></image>
			      <image v-else-if="index === 4" src="../../public/images/setting.png" mode="aspectFit"></image>
			      <view class="nav-title">{{ item.title }}</view>
			      <u-icon name="arrow-right" color="#3D3834" size="32"></u-icon>
			    </view>
			  </view>
			</view>
		</view>
		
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
					{title:'待发货',path:'pages/strangeMe/order/order?type=0'},
					{title:'待收货',path:'pages/strangeMe/order/order?type=1'},
					{title:'已完成',path:'pages/strangeMe/order/order?type=2'},
					{title:'购物车',path:'pages/strangeWarehouse/gouwu/gouwu'}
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
							{title:'邀请好友',img:'../../public/images/invent.png',isLocal:true,path:'packageInviteFriend/InviteFriend/InviteFriend'},
							{title:'兑换码',img:'img/me7.png'},
							{title:'收货地址',img:'img/me8.png',path:'pages/strangeMe/address/address'},
							{title:'客服中心',img:'img/me9.png'},
							{title:'设置',img:'img/me10.png',path:'pages/strangeMe/set/set'}
						]
					}else{
						this.bottomList2 = [
							{title:'邀请好友',img:'../../public/images/invent.png',isLocal:true,path:'packageInviteFriend/InviteFriend/InviteFriend'},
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
													{title:'邀请好友',img:'../../public/images/invent.png',isLocal:true,path:'packageInviteFriend/InviteFriend/InviteFriend'},
													{title:'兑换码',img:'img/me7.png'},
													{title:'收货地址',img:'img/me8.png',path:'pages/strangeMe/address/address'},
													{title:'客服中心',img:'img/me9.png'},
													{title:'设置',img:'img/me10.png',path:'pages/strangeMe/set/set'}
												]
											}else{
												_this.bottomList2 = [
													{title:'邀请好友',img:'../../public/images/invent.png',isLocal:true,path:'packageInviteFriend/InviteFriend/InviteFriend'},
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
=======
<template>
	<view class="strange-me-container container">
		<!-- <Header :isBack="false" titleColor="#fff" :title="''"></Header> -->


		<!-- #ifdef MP-WEIXIN -->
		<view @click="user_info.ID == '0' ? _A.go('pages/login/wxLogin/wxLogin') : _A.go('pages/strangeMe/change/change')"
			class="f-j-c info-box">
			<view class="f-c">
				<view class="avatar f-c-c">
					<image :src="user_info.headimg || $indexImg('img/default_user.png')" mode=""></image>
				</view>
				<view class="info ml20">
					<view class="nickname">{{ user_info.nickname || '用户昵称' }}</view>
					<view class="mt10 f-c">
						<view class="f-c mr20">
							<image style="width: 108rpx;height: 46rpx;" :src="$indexImg('img/k26.png')" mode=""></image>
						</view>
						<view style="font-size: 26rpx;color: #A19F9D;">UID：{{ user_info.ID }}</view>
					</view>
				</view>
			</view>
			<view class="right">
				<u-icon name="arrow-right" color="#A19F9D" size="32"></u-icon>
			</view>
		</view>
		<!-- #endif -->

		<!-- #ifndef MP-WEIXIN -->
		<view @click="user_info.ID == '0' ? _A.go('pages/login/appLogin/appLogin') : _A.go('pages/strangeMe/change/change')"
			class="f-j-c info-box">
			<view class="f-c">
				<view class="avatar f-c-c">
					<image :src="user_info.headimg || $indexImg('img/default_user.png')" mode=""></image>
				</view>
				<view class="info ml20">
					<view class="nickname">{{ user_info.nickname || '用户昵称' }}</view>
					<view class="mt10 f-c">
						<view class="f-c mr20">
							<image style="width: 108rpx;height: 46rpx;" :src="$indexImg('img/k26.png')" mode=""></image>
						</view>
						<view style="font-size: 26rpx;">UID：{{ user_info.ID }}</view>
					</view>
				</view>
			</view>
			<view class="right">
				<u-icon name="arrow-right" color="#A19F9D" size="32"></u-icon>
			</view>
		</view>
		<!-- #endif -->

		<view class="middle-wrapper">
			<view class="jin-container">
				<view class="jin-box f-j-c">
					<view @click="_A.go('pages/strangeMe/zuanshi/zuanshi')" class="jin-item">
						<view class="text1">{{ user_info.yue }}</view>
						<view class="text2">钻石</view>
					</view>
					<view class="divider"></view>
					<view @click="_A.go('pages/strangeMe/kajuan/kajuan')" class="jin-item">
						<view class="text1">{{ user_info.coupon_num }}</view>
						<view class="text2">卡券</view>
					</view>
				</view>
			</view>
			<view class="quanyi" @click="_A.go('pages/strangeMe/quanyi/quanyi')">
				<image class="quanyi-icon" :src="$indexImg('self-vip.png')" mode="aspectFit"></image>
			</view>
			<view class="zhanleng" @click="_A.go('packageBattleOrder/battleIndex/battleIndex')">
				<image class="zhanleng-icon" :src="$indexImg('self-everyday-task.png')" mode="aspectFit"></image>
			</view>
		</view>

		<view class="bottom1">
			<view class="title mt30" style="margin-left: 40rpx;">我的订单</view>
			<view class="bottom-nav">
				<view @click="_A.go(item.path)" class="bottom-nav-1" :class="{ 'ml-cart': index === 3 }"
					v-for="(item, index) in bottomList1" :key="index">
					<view>
						<image :src="item.icon" mode="aspectFit"></image>
					</view>
					<view>
						{{ item.title }}
					</view>
				</view>
			</view>
		</view>

		<view @click="_A.go('pages/strangeMe/enterApp/enterApp')" class="ad-banner">
			<image class="ad-image" :src="$indexImg('img/k104.png')" mode=""></image>
		</view>

		<view class="bottom2">
			<view class="vertical-nav">
				<view v-for="(item, index) in bottomList2" :key="index" class="nav-item-vertical">
					<!-- #ifndef MP-WEIXIN -->
					<view v-if="item.title == '客服中心'" @click="kefu" class="nav-content">						
						<image :src="item.img" mode="aspectFit"></image>
						<view class="nav-title">{{ item.title }}</view>
						<u-icon name="arrow-right" color="#A19F9D" size="32"></u-icon>
					</view>
					<!-- #endif -->

					<!-- #ifdef MP-WEIXIN -->
					<button v-if="item.title == '客服中心'" open-type="contact" class="nav-content nav-button">

						<image :src="item.img" mode="aspectFit"></image>
						<view class="nav-title">{{ item.title }}</view>
						<u-icon name="arrow-right" color="#A19F9D" size="32"></u-icon>
					</button>
					<!-- #endif -->

					<view v-else-if="item.title == '兑换码'" @click="$refs.duihuanPop.open()" class="nav-content">
						<image :src="item.img" mode="aspectFit"></image>
						<view class="nav-title">{{ item.title }}</view>
						<u-icon name="arrow-right" color="#A19F9D" size="32"></u-icon>
					</view>

					<view v-else @click="_A.go(item.path)" class="nav-content">
						<image :src="item.img" mode="aspectFit"></image>
						<view class="nav-title">{{ item.title }}</view>
						<u-icon name="arrow-right" color="#A19F9D" size="32"></u-icon>
					</view>
				</view>
			</view>
		</view>

		<uni-popup ref="duihuanPop" type="center">
			<view>
				<view :style="{ background: `url(${$indexImg('img/k186.png')}) no-repeat 0 0 / 100% 100%` }" class="duihuanpop">
					<input v-model="duihuanma" type="text" placeholder="请输入兑换码" />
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
			duihuanma: '',
			user_info: {},
			bottomList1: [],
			bottomList2: []
		}
	},
	onShow() {
		this.$request({
			url: 'user',
			data: {},
			success: res => {
				this.user_info = res.userinfo
				this.bottomList2 = [
						{ title: '邀请好友', img: this.$indexImg('self-adduser.png'), isLocal: true, path: 'packageInviteFriend/InviteFriend/InviteFriend' },
						{ title: '兑换码', img: this.$indexImg('self-card.png') },
						{ title: '收货地址', img: this.$indexImg('self-address.png'), path: 'pages/strangeMe/address/address' },
						{ title: '客服中心', img: this.$indexImg('self-help.png') },
						{ title: '设置', img: this.$indexImg('self-setting.png'), path: 'pages/strangeMe/set/set' }
					]
			}
		})
	},

	onReady() {
		this.bottomList1 = [
			{ title: '待发货', path: 'pages/strangeMe/order/order?type=0', icon: this.$indexImg('order-waite-post.png') },
			{ title: '待收货', path: 'pages/strangeMe/order/order?type=1', icon: this.$indexImg('order-waite-have.png') },
			{ title: '已完成', path: 'pages/strangeMe/order/order?type=2', icon: this.$indexImg('order-finash.png') },
			{ title: '购物车', path: 'pages/strangeWarehouse/gouwu/gouwu', icon: this.$indexImg('order-buy-car.png') }
		];

	},
	methods: {
		tuichu() {

			let _this = this

			uni.showModal({
				title: "注销账号",
				content: '确认注销账号吗？',
				confirmText: '确定',
				cancelText: '取消',
				success: data => {
					if (data.confirm) {
						_this.$request({
							url: 'cancellation',
							data: {

							},
							success: res => {
								_this.$request({
									url: 'user',
									data: {},
									success: res => {
										_this.user_info = res.userinfo
										this.bottomList2 = [
						{ title: '邀请好友', img: this.$indexImg('self-adduser.png'), isLocal: true, path: 'packageInviteFriend/InviteFriend/InviteFriend' },
						{ title: '兑换码', img: this.$indexImg('self-card.png') },
						{ title: '收货地址', img: this.$indexImg('self-address.png'), path: 'pages/strangeMe/address/address' },
						{ title: '客服中心', img: this.$indexImg('self-help.png') },
						{ title: '设置', img: this.$indexImg('self-setting.png'), path: 'pages/strangeMe/set/set' }
					]
									}
								})
							}
						})
					} else if (data.cancel) {

					}
				}
			})
		},
		duihaun() {
			let _this = this
			this.$request({
				url: 'exchange_code',
				data: { code: this.duihuanma },
				success: res => {
					uni.showToast({
						icon: 'none',
						title: '兑换' + res.title + '成功',
						success() {
							setTimeout(() => {
								_this.duihuanma = ''
								_this.$refs.duihuanPop.close()
							}, 1000)
						}
					})
				}, error: res => {

				}
			})
		},
		kefu() {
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
.strange-me-container{
	padding-top: 140rpx;
	border-top: 1px solid rgba(0,0,0,0);

	.bottom1{
		border-top: 1px solid rgba(0,0,0,0);
	}

	.bottom-nav{
		justify-content: space-between;
    padding-left: 0 ;
    margin: 0 auto;
    width: 90%;
	}
}
.duihuanpop {
	padding: 200rpx 40rpx 0;
	width: 690rpx;
	height: 840rpx;
	text-align: center;
}

input {
	width: 586rpx;
	margin: 0 auto;
	padding: 0 15rpx;
	height: 88rpx;
	background: #FFFFFF;
	border-radius: 20rpx 20rpx 20rpx 20rpx;
	text-align: center;
}

.ty1 {
	font-family: Source Han Sans CN, Source Han Sans CN;
	font-weight: 500;
	font-size: 28rpx;
	color: #232323;
}

.ty2 {
	font-weight: 350;
	font-size: 28rpx;
	color: #666666;
}

.btn {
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
>>>>>>> dev/v1.1.0
