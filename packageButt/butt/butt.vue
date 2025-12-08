<template>
	<view>
		<view class="container">
			<Header title="对对碰" back-color="#000" title-color="#000"></Header>

			<view class="box_1 f-c" @tap="$refs.wxtPopup.open('购买规则',28)">
				<image :src="$indexImg('img/k107.png')" class="box1_icon-1"></image>
				<u-notice-bar class="f1" mode="horizontal" type="none" :volumeIcon="false" font-size="24rpx" color="#000000"
					:list="[ruleBox]"></u-notice-bar>
				<image :src="$indexImg('img/k90.png')" class="box1_icon-2"></image>
			</view>

			<swiper :display-multiple-items="3" class="box_2" :current="swiperCurrent" @change="swiperChange" circular>
				<swiper-item v-for="(item,index) in swiperList" :key="index" class="f-c-c">
					<view class="f-c-c box_2_img" :class="{scaleImg:sacleCurrent==index}">
						<image :src="item.imgurl" class="wh100" />
					</view>
				</swiper-item>
			</swiper>

			<view class="box_7 omit t-c" v-if="swiperList.length">{{swiperList[sacleCurrent].title}}</view>

			<view class="box_4 f-c j-s">
				<view class="box4_item f-c">
					<!-- <view class="box4_item_title f-c-c">许愿卡牌</view> -->
					<view class="box4_item_card mr10 f-d-c f-c mt12" v-if="detail.wish_status == 1">
						<image :src="detail.order_list_peng_wish_img" class="wh100"></image>
						<text class="box4_item_card_txt3 mt6 omit t-c">{{detail.goodslist_title}}</text>
					</view>
				</view>
				<view class="box4_item item-2 box4_item1 f-c">
					<!-- <view class="box4_item_title f-c-c">奖励卡牌</view> -->
					<view class="flex j-s mt12">
						<view>
							<view class="box4_item_txt1">已碰次数：</view>
							<view class="box4_item_txt2">{{detail.peng_num || 0}}<text class="box4_item_txt1">次</text></view>
						</view>
						<view class="relative f1 ml20">
							<template v-for="(item,index) in detail.order_list_peng_wish">
								<image @click="$u.throttle(openWishGood, 300)" :src="$indexImg('img/k106.png')" :style="{
									left:`${index*12}rpx`,
									zIndex:index+1
								}" class="absolute box4_item_img"></image>
							</template>
						</view>
					</view>
				</view>
			</view>
			<view class="box_5 f-c f-w" v-if="detail.order_id == 0">
				<view class="box5_item relative mb25 f-d-c f-c" :class="{ml24:index%3!=0}"
					v-for="(item,index) in detail.goods_list" :key="index">
					<image :src="$indexImg('img/k106.png')" class="wh100"></image>
				</view>
			</view>
			<view class="box_5 f-c f-w" v-else>
				<view v-for="(item,index) in detail.order_list_peng" :key="item.id" class="box5_item relative mb25"
					:class="{ml24:index%3!=0}" @click="pengItem(item)">
					<image :src="item.goodslist_imgurl" class="box5_item_img wh100"></image>
					<image :src="$indexImg('img/k106.png')" class="card_back card_face z-2" v-if="!item.isRotate"></image>
					<image v-if="item.isSelect" :src="$indexImg('img/k111.png')" class="absolute box5_item_select z-4">
					</image>
				</view>
			</view>

			<view class="box_6 fixed" @click="$refs.payPop.open(0)" v-if="detail.order_id==0">
				<!-- 开始游戏 -->
			</view>

			<view class="box_tools fixed f-d-c z-20">
				<!-- <zhan-wei></zhan-wei> -->
				<image :src="$indexImg(musicStatus?'img/k114.png':'img/k113.png')" class="box_tool"
					@click="changeMusicStatus">
				</image>
				<image :src="$indexImg('img/k117.png')" class="box_tool" @tap="$refs.rulePop.open(28)"></image>
				<image :src="$indexImg('img/k115.png')" class="box_tool" @click="openRankPopup"></image>
				<image :src="$indexImg('img/k116.png')" class="box_tool" @click="openPrizeGoods"></image>
			</view>

			<!-- <view class="box_congra z-99 fixed f-c-c f-d-c" :class="{showCongra:buttStatus}" @click.stop="">
				<image :src="$img1('img/b_13.png')"></image>
			</view> -->
		</view>

		<!-- 弹窗-支付 -->
		<PayPop v-if="swiperList[sacleCurrent]" @paySuccress="paySuccress" :goods_id="swiperList[sacleCurrent].id" title='对对碰' order='peng_ordermoney' pay='peng_orderbuy' ref="payPop"></PayPop>

		<!-- 许愿弹窗 -->
		<uni-popup ref="wishRef" type="center" :mask-click="false">
			<view class="mask_wish f-d-c f-c-c">
				<image :src="$indexImg('img/k110.png')" class="wish_head"></image>
				<view class="wish_item">
					<scroll-view scroll-y class="mt20" style="height: 900rpx;">
						<view class="f-c f-w">
							<view class="wish_item_box relative mb25 f-d-c f-c" :class="{ml24:index%3!=0}"
								v-for="(item,index) in wishList" :key="index" @click="selectWishItem(item)">
								<image :src="item.imgurl" class="wish_item_box_img wh100"></image>
								<image v-if="item.isSelect" :src="$indexImg('img/k111.png')"
									class="absolute wish_item_box_select"></image>
							</view>
						</view>
					</scroll-view>
				</view>
				<view class="wish_btn f-c-c mt40" @click="confirmWish">许愿</view>
			</view>
		</uni-popup>

		<!-- 恭喜获得 -->
		<uni-popup ref="resultRef" type="center" :mask-click="false">
			<view  class="mask_result f-d-c f-c-c">
				<image :src="$indexImg('img/k112.png')" class="result_head"></image>
				<template v-for="(item,index) in detail.zhong_orderlist">
					<view class="result_item f-d-c f-c-c">
						<view class="result_item_img relative">
							<image :src="item.goodslist_imgurl" class="wh100"></image>
							<view class="absolute back f-c-c">{{item.goodslist_title || '商品'}}</view>
						</view>
						<text class="result_item_txt omit t-c mt20">{{detail.peng_num || 0}}碰获得</text>
					</view>
				</template>
				<view class="result_btn f-c-c mt40" @click="getDetail()">我知道了</view>
			</view>
		</uni-popup>


		<!-- 榜单 -->
		<uni-popup ref="rankRef" type="bottom">
			<view class="mask_rank f-d-c f-c-c relative">
				<!-- <image :src="$indexImg('img/k112.png')" class="rank_head"></image> -->
				
				<view class="top1">
					
				</view>
				<view class="pay1 f-j-c">
					<view class="close"></view>
					<view class="title">
						<image class="wh100" :src="$indexImg('img/k121.png')" mode=""></image>
					</view>
					<view @click="$refs.rankRef.close()" class="close f-c-c">
						<image :src="$indexImg('img/k49.png')" mode=""></image>
					</view>
				</view>
				
				<scroll-view scroll-y="true" style="height: 800rpx;">
					<view class="100%">
						<view v-for="(item,index) in rankList" class="rank_item relative f-j-c mb20">
							<view class="f-c">
								<view :style="{background:`url(${item.level_headimg || ''}) no-repeat 0 0 / 100% 100%`}" class="avatar f-c-c">
									<image :src="item.user_info.headimg" mode=""></image>
								</view>
								<view class="ml20">
									<view class="time mb5">{{item.addtime}}</view>
									<view class="title mb5">{{item.user_info.nickname}}</view>
									<view class="name mb5">{{item.title}}</view>
								</view>
							</view>
							<view class="imgurl">
								<image :src="item.imgurl" mode=""></image>
							</view>
							<view class="peng_num absolute f-c-c">对碰{{item.peng_num}}次</view>
						</view>
					</view>
				</scroll-view>
				<!-- <view class="rank_btn f-c-c mt40" @click="$refs.rankRef.close()">我知道了</view> -->
			</view>
		</uni-popup>

		<uni-popup ref="prizeRef" type="center">
			<view class="mask_prize f-d-c f-c-c">
				<view class="f-c-c mb40">
					<image :src="$indexImg('img/k118.png')" class="prize_head"></image>
				</view>
				<view class="prize_list">
					<!-- <view class="prize_head">赏品列表</view> -->
					<scroll-view scroll-y class="mt30" style="height: 770rpx;">
						<view style="justify-content: space-around;" class="f-c f-w">
							<view class="prize_item" :class="{ml20:index%3!=0}" v-for="(item,index) in prizeList"
								:key="index">
								<view class="prize_item_img relative">
									<view class="prize_item_head f-c-c absolute z-2">奖品{{index+1}}</view>
									<image :src="item.imgurl" class="wh100"></image>
									<view class="prize_item_title t-c omit mt16 absolute">{{item.title}}</view>
								</view>
								
								<view class="prize_item_number t-c mt10">{{item.get_should}}碰获得</view>
							</view>
						</view>
					</scroll-view>
				</view>
				<view class="result_btn f-c-c mt40" @click="$refs.prizeRef.close()">我知道了</view>
			</view>
		</uni-popup>

		<rulePopVue img="img/k122.png" ref="rulePop" />
	</view>
</template>

<script>
	import ZhanWei from "../../components/zhanWei/zhanWei.vue";

	const Audio = uni.createInnerAudioContext()
	export default {
		components: {
			ZhanWei
		},
		data() {
			return {
				swiperId: 0,
				swiperCurrent: 0,
				sacleCurrent: 1,
				swiperList: [],
				musicStatus: false,
				buttStatus: false,
				detail: {},
				couponInfo: {},
				params: {
					goods_id: '', //商品id
					is_money: '2', //是否使用魔法值 1 是 2 否
					coupon_id: '', //优惠券id
					is_balance: '1', //余额
				},
				is_dikou: uni.getStorageSync('is_dikou'),
				show4: true, //用户协议条款
				ruleBox: '',
				orderDetail: {
					goods: {},
					userinfo: {},
				},
				orderId: 0,
				wishList: [],
				rankList: [],
				prizeList: [],
				platform:''
			};
		},
		onLoad(opt) {
			if (opt.good_id) {
				this.swiperId = opt.good_id
			}
			this.init()
			this.$request({
				url: `danye`,
				data: {
					type: 18
				},
				success: res => {
					this.ruleBox = this.removeHtmlTags(res.content);
				}
			})
			
			// 创建音频上下文
			this.audioContext = uni.createInnerAudioContext();
								
			// 设置音频地址（可以是网络地址或本地路径）
			this.audioContext.src = 'https://xcx.xingyaomengwu.cn/static/img/unbelievable.wav'; // 替换为你的音乐链接
								
			// 是否自动播放
			// this.audioContext.autoplay = false;
								
			// 是否循环播放
			this.audioContext.loop = false;
			
			
		},
		onReady() {
			const ONE_DAY = 24 * 60 * 60 * 1000; // 一天的毫秒数
			const now = Date.now();
			const lastEnterTime = uni.getStorageSync('enterTimebutt');
			if (!lastEnterTime || now - lastEnterTime > ONE_DAY) {
			  uni.setStorageSync('enterTimebutt', now);
			  this.$refs.rulePop.open(28)
			}
			
			let _this = this
			uni.getSystemInfo({
			  success: function(res) {
			    const uniPlatform = uni.getSystemInfoSync().uniPlatform;
			
			    if (uniPlatform === 'mp-weixin') {
			      console.log('在微信小程序中');
					_this.platform = 1;
			     
			    } else {
					if (res.platform === 'android') {
					  _this.platform = 2; // 微信小程序 + Android 手机
					} else if (res.platform === 'ios') {
					  _this.platform = 3; // 微信小程序 + iPhone
					}
			      console.log('不在微信小程序中');
			    }
			  }
			});
		},
		methods: {
			init() {
				this.$request({
					url: 'peng_index',
					success: res => {
						if (res.list.length < 4) this.swiperList = [...res.list, ...res.list, ...res.list, ...res.list]
						else this.swiperList = res.list
						
						console.log(this.swiperId)
						
						if (this.swiperId != 0) {
							const index = this.swiperList.findIndex(v => v.id == this.swiperId)
							console.log(index)
							if (index == 0) {
								this.swiperCurrent = this.swiperList.length - 1
							} else {
								this.swiperCurrent = index - 1
							}
							this.sacleCurrent = index
						}
						this.getDetail()
					}
				})
			},
			getDetail() {
				if (!this.swiperList.length) return
				this.$refs.resultRef.close()
				this.$request({
					url: 'peng_goodsdetail',
					data: {
						goods_id: this.swiperList[this.sacleCurrent].id,
						platform:this.platform
					},
					success: res => {
						res.goods_list.forEach(item => item.isSelect = false)
						res.order_list_peng.forEach(item => {
							item.isSelect = false
							item.isRotate = true
						})
						if (res.music) Audio.src = res.music
						this.detail = res
						this.orderId = res.order_id
						if (res.wish_status == 0 && res.order_id != 0) this.getWishList() // 已支付，未许愿
						if (res.zhong_orderlist && res.zhong_orderlist.length > 0) this.openResult()
					}
				})
			},
			openResult() {
				const boolRotate = this.detail.order_list_peng.every(v => v.isRotate)
				if (this.detail.zhong_orderlist && this.detail.zhong_orderlist.length > 0 && boolRotate) {
					setTimeout(()=>{
						this.$refs.resultRef.open() //恭喜获得
					},1000)
					
				}
			},
			paySuccress(res){
				this.orderId = res.order_id
				setTimeout(() => {
					this.getWishList()
				}, 500)
			},
			/**
				@desc: 关闭支付弹窗,清除优惠券信息
			*/
			closePayPop() {
				this.couponInfo = '';
				this.params.coupon_id = '';
			},
			getWishList() {
				this.$request({
					url: 'wish_goodsdetail',
					data: {
						goods_id: this.swiperList[this.sacleCurrent].id
					},
					success: res => {
						res.goods_list.forEach(item => item.isSelect = false)
						this.wishList = res.goods_list
						this.$refs.wishRef.open() //许愿弹窗
					}
				})
			},
			selectWishItem(item) {
				this.wishList.forEach(v => v.isSelect = false)
				item.isSelect = true
			},
			confirmWish() {
				const data = this.wishList.find(v => v.isSelect)
				if (!data) return this._A.toast('请选择一款许愿商品')
				this.$request({
					url: 'choose_wish',
					data: {
						goods_id: this.swiperList[this.sacleCurrent].id,
						goodslist_id: data.id,
						order_id: this.orderId
					},
					success: res => {
						this._A.toast('许愿成功')
						this.wishList.forEach(v => v.isSelect = false)
						this.$refs.wishRef.close()
						if (res && res.length) {
							this.detail.zhong_orderlist = res
							this.$refs.resultRef.open() //恭喜获得
						} else this.getDetail()
					}
				})
			},
			pengItem(item) {
				if (!item.isRotate) {
					item.isRotate = true
					this.openResult()
					return
				}
				if (item.isSelect) return item.isSelect = !item.isSelect
				const length = this.detail.order_list_peng.filter(v => v.isSelect).length
				if (length == 0) item.isSelect = true
				else if (length == 1) {
					const data = this.detail.order_list_peng.find(v => v.isSelect)
					if (data.goodslist_id != item.goodslist_id) {
						this.detail.order_list_peng.forEach(v => v.isSelect = false)
						this._A.toast('所选商品不同')
						return
					}
					item.isSelect = true
					this.confirmPeng()
				}
			},
			confirmPeng() {
				const choose_id = this.detail.order_list_peng.filter(v => v.isSelect).map(v => v.id)
				if (choose_id.length != 2) return
				this.audioContext.play();
				this.$request({
					url: 'do_peng',
					data: {
						goods_id: this.swiperList[this.sacleCurrent].id,
						order_id: this.orderId,
						choose_id: choose_id.join(',')
					},
					success: res => {
						this.detail.order_list_peng = this.detail.order_list_peng.filter(v => !v.isSelect)
						// this.changeButtStatus()
						this.getDetail()
					},
					error: err => {
						this.getDetail()
					}
				})
			},
			openWishGood() {
				if (this.detail.order_list_peng_wish <= 0) return
				this.$request({
					url: 'wish_peng',
					data: {
						goods_id: this.swiperList[this.sacleCurrent].id,
						order_id: this.orderId,
					},
					success: res => this.getDetail()
				})
			},
			swiperChange(e) {
				this.swiperCurrent = e.detail.current
				const length = this.swiperList.length
				this.sacleCurrent = e.detail.current == length - 1 ? 0 : e.detail.current + 1
				this.getDetail()
			},
			changeMusicStatus() {
				this.musicStatus = !this.musicStatus
				if (!Audio.src) return this.musicStatus = false
				if (this.musicStatus) Audio.play()
				else Audio.pause()
			},
			openRankPopup() {
				this.$request({
					url: 'shang_log',
					data: {
						goods_id: this.swiperList[this.sacleCurrent].id,
					},
					success: res => {
						this.rankList = res.data
						this.$refs.rankRef.open() //中奖榜单弹窗
					}
				})
			},
			changeButtStatus() {
				if (this.buttStatus) {
					this.buttStatus = false
				} else {
					this.buttStatus = true
					setTimeout(() => this.changeButtStatus(), 2000)
				}
			},
			openPrizeGoods() {
				this.$request({
					url: 'peng_prize',
					data: {
						goods_id: this.swiperList[this.sacleCurrent].id,
					},
					success: res => {
						this.prizeList = res
						this.$refs.prizeRef.open() //中奖榜单弹窗
					}
				})

			},
			removeHtmlTags(str) {
				return str.replace(/<[^>]+>/g, "");
			}
		}
	}
</script>

<style lang="scss" scoped>
	@import 'index.scss';
	.container {
		min-height: 100vh;
		background: url($indexImg+'img/k1_6.png') no-repeat 0 0 / 100% 100%;
		// background-color: #F5F5F5;
		background-attachment: fixed;
		padding: 40rpx 0 130rpx;

		.box_1 {
			width: 670rpx;
			height: 68rpx;
			margin: auto;
			overflow: hidden;
			background: #FFFFFF;
			padding: 0 20rpx;
			border-radius: 16rpx;

			.box1_icon-1 {
				width: 32rpx;
				height: 32rpx;
			}

			.box1_icon-2 {
				width: 24rpx;
				height: 24rpx;
			}
		}

		.box_2 {
			.box_2_img {
				width: 190rpx;
				height: 190rpx;
				transition: 300ms linear;

				image {
					border-radius: 10rpx;
				}
			}

			.scaleImg {
				scale: 1.3;
			}
		}

		.box_7 {
			width: 700rpx;
			margin: 0rpx auto;
			font-size: 28rpx;
			color: #965538;
			padding: 0 100rpx;
		}

		.box_8 {
			width: 686rpx;
			padding: 30rpx 30rpx;
			margin: 30rpx auto;
			background: rgba(255,255,255,0.8);
			border-radius: 30rpx 30rpx 30rpx 30rpx;
			border: 2rpx solid #FFFFFF;

			.box8_txt1 {
				font-size: 24rpx;
				color: #232323;
			}

			.box8_txt2 {
				font-size: 24rpx;
				color: #5ADE43;
			}

			.box8_progress {
				// width: 686rpx;
				height: 16rpx;
				background: rgba(90, 222, 67, 0.2);
				// opacity: 0.2;
				border-radius: 234rpx 234rpx 234rpx 234rpx;

				view {
					max-width: 100%;
					height: 16rpx;
					background: #5ADE43;
					// opacity: 1;
					border-radius: 234rpx 234rpx 234rpx 234rpx;
				}
			}
		}

		.box3 {
			width: 710rpx;
			margin: auto;

			.box3_item {
				width: 224rpx;
				height: 124rpx;
				background: rgba(255,255,255,0.8);
				border-radius: 30rpx 30rpx 30rpx 30rpx;
				border: 2rpx solid #FFFFFF;
				padding: 0 15rpx;

				.box3_item_txt1 {
					width: 66rpx;
					font-size: 20rpx;
					color: #666666;
				}

				.box3_item_txt2 {
					max-width: 96rpx;
					font-weight: bold;
					font-size: 24rpx;
					color: #232323;
				}

				.box3_item_img {
					width: 68rpx;
					height: 92rpx;
					top: 16rpx;
				}

				.box3_item_select {
					width: 66rpx;
					height: 66rpx;
					font-size: 22rpx;
					color: #999999;
					border-radius: 10rpx;
					background: #FFFFFF;
				}
			}
		}

		.box_4 {
			margin: 30rpx 24rpx 0;

			.box4_item {
				width: 340rpx;
				height: 200rpx;
				padding: 12rpx 20rpx 0;
				background: url($indexImg + 'img/k108_1.png') no-repeat 0 0 / 100% 100%;

				.box4_item_title {
					width: 128rpx;
					height: 46rpx;
					border-radius: 12rpx;
					font-family: HelloFont WenYiHei, HelloFont WenYiHei;
					font-weight: 400;
					font-size: 28rpx;
					color: #FFFFFF;
					line-height: 36rpx;
					text-align: center;
					font-style: normal;
					text-transform: none;
					text-shadow:
					  -2rpx -2rpx 0 #965538,
					   2rpx -2rpx 0 #965538,
					  -2rpx  2rpx 0 #965538,
					   2rpx  2rpx 0 #965538;
					margin: auto;
				}

				.box4_item_card {
					width: 116rpx;
					height: 114rpx;
					border-radius: 20rpx;
					overflow: hidden;
				}


				.box4_item_txt1 {
					font-size: 24rpx;
					color: #666666;
				}

				.box4_item_txt2 {
					font-weight: 600;
					font-size: 32rpx;
					color: #232323;
				}

				.box4_item_img {
					width: 96rpx;
					height: 112rpx;
					top: 0;
				}
			}
			
			.box4_item1 {
				width: 340rpx;
				height: 200rpx;
				padding: 12rpx 20rpx 0;
				background: url($indexImg + 'img/k108_2.png') no-repeat 0 0 / 100% 100%;
			}
		}

		.box_5 {
			margin: 30rpx 24rpx;

			.box5_item {
				width: 216rpx;
				height: 296rpx;
				// transition: transform 500ms ease;
				// transform-style: preserve-3d;

				.card_face {
					position: absolute;
					width: 100%;
					height: 100%;
					inset: 0;
					// backface-visibility: hidden;
				}

				// .box5_item_img {
				// 	transform: rotateY(180deg);
				// }

				.box5_item_select {
					width: 70rpx;
					height: 70rpx;
					top: 100rpx;
					left: 50%;
					transform: translateX(-50%) rotateY(0deg);
				}
			}
		}

		.box_6 {
			width: 674rpx;
			height: 85rpx;
			bottom: 68rpx;
			left: 50%;
			transform: translateX(-50%);
			font-size: 34rpx;
			color: #FFFFFF;
			background: url($indexImg+'img/k109.png') no-repeat 0 0 / 100% 100%;
			text-align: center;
			line-height: 85rpx;
		}

		.box_tools {
			right: 0;
			bottom: 180rpx;
			align-items: flex-end;
			width: 128rpx;

			.box_tool {
				width: 98rpx;
				height: 98rpx;
				margin-top: 20rpx;
			}
		}

		.box_congra {
			width: 100vw;
			height: 100vh;
			inset: 0;
			opacity: 0;
			pointer-events: none;
			transition: 300ms linear;

			image {
				width: 610rpx;
				height: 340rpx;
			}
		}

		.showCongra {
			opacity: 1;
			pointer-events: auto;
		}
	}

	.mask-pay {
		width: 750rpx;
		border-radius: 30rpx 30rpx 0rpx 0rpx;
		// background: url($img1 + 'img/a_29.png') no-repeat 0 0 / 100% auto #FFFFFF;
		background: #fff;
		border-radius: 40rpx 40rpx 0rpx 0rpx;
		border: 4rpx solid #FFFFFF;
		.mask-title1 {
			padding: 30rpx 0;

			font-weight: 600;
			font-size: 36rpx;
			color: #222222;

			.icon-a_33 {
				right: 26rpx;
				width: 40rpx;
				height: 40rpx;
			}
		}

		.pay-box1 {
			width: 690rpx;
			height: 200rpx;
			padding: 20rpx;
			margin: 0 auto 20rpx;
			background: #f8f8f8;
			border-radius: 20rpx 20rpx 20rpx 20rpx;

			.icon-pay1 {
				width: 160rpx;
				height: 160rpx;
				border-radius: 10rpx 10rpx 10rpx 10rpx;
			}


			.pay-box2 {
				width: calc(100% - 180rpx);
				height: 100%;
				padding-top: 6rpx;

				.text-pay1 {
					width: 100%;

					font-weight: 600;
					font-size: 28rpx;
					color: #222222;
				}

				.text-pay2 {
					font-size: 24rpx;
					color: #888888;
				}

				.text-box1 {
					.text-pay3 {
						font-size: 24rpx;
						color: #222222;
					}

					.text-pay4 {
						font-size: 24rpx;
						color: #5ADE43;
						font-weight: bold;
					}
				}
			}
		}

		.you-box1 {
			width: 690rpx;
			height: 88rpx;
			margin: 0 auto 20rpx;
			background: #f8f8f8;
			padding: 0 30rpx;
			border-radius: 20rpx 20rpx 20rpx 20rpx;

			.text-you1 {
				font-size: 28rpx;
				color: #222222;
			}

			.text-you2 {
				font-size: 24rpx;
				color: #888888;
			}

			.icon-a_30 {
				width: 32rpx;
				height: 32rpx;
			}
		}

		.pay-box3 {
			width: 690rpx;
			background: #f8f8f8;
			margin: 0 auto 20rpx;
			padding: 30rpx;
			border-radius: 20rpx 20rpx 20rpx 20rpx;

			.title-bo3 {
				font-weight: 600;
				font-size: 28rpx;
				color: #222222;
			}

			.pay-box4 {
				.pay-text1 {
					max-width: 80%;
					font-size: 24rpx;
					color: #222222;
					
					.pay-box4-icon {
						width: 45rpx;
						height: 45rpx;
					}
				}
			}
		}

		.is-show {
			width: 32rpx;
			height: 32rpx;
			border-radius: 50%;
			// background: url($img1 + 'img/a_32.png') no-repeat 0 0 / 100% 100%;
		}

		.is-showAct {
			// background: url($img1 + 'img/a_31.png') no-repeat 0 0 / 100% 100%;
		}

		.btn-box1 {
			width: 690rpx;
			margin: 0 auto 20rpx;

			.tips-1 {
				font-size: 24rpx;
				color: #888888;
			}
		}

		.scroll-view {
			width: 690rpx;
			margin: 0 auto 20rpx;
		}

		.btootm1 {
			padding: 40rpx 30rpx;

			.text-pay5 {
				font-weight: 600;
				font-size: 28rpx;
				color: #222222;
			}

			.btn-pay1 {
				width: 380rpx;
				height: 88rpx;
				// background: url($img1 + 'img/o_4.png') no-repeat 0 0 / 100% 100%;

				font-size: 32rpx;
				color: #FFFFFF;
			}
		}


	}

	.mask_wish {
		.wish_head {
			width: 386rpx;
			height: 67rpx;
			margin-bottom: 0rpx;
		}

		.wish_item {
			width: 750rpx;
			height: 980rpx;
			padding: 24rpx 24rpx 0;
			

			.wish_item_title {
				font-size: 24rpx;
				color: #000000;
			}

			.wish_item_box {

				width: 218rpx;
				height: 283rpx;
				// padding-top: 12rpx;
				border-radius: 15rpx;
				overflow: hidden;
				border: 2rpx solid #5ADE43;

				.wish_item_box_img {
					// width: 194rpx;
					// height: 194rpx;

				}

				.wish_item_box_select {
					width: 80rpx;
					height: 80rpx;
					top: 100rpx;
				}

				.wish_item_box_txt {
					width: 200rpx;
					font-size: 22rpx;
					color: #FFFFFF;
				}

			}
		}

		.wish_btn {
			width: 232rpx;
			height: 76rpx;
			background: #FFE5A7;
			border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
			border: 4rpx solid #965538;
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 32rpx;
			color: #894B32;
		}
	}

	.mask_result {
		width: 635rpx;

		.result_head {
			width: 616rpx;
			height: 268rpx;
			// margin-bottom: -50rpx;
		}

		.result_item {
			width: 690rpx;
			height: 722rpx;
			background: #F0EBE4;
			border-radius: 40rpx 40rpx 40rpx 40rpx;
			border: 4rpx solid #965538;

			.result_item_img {
				width: 330rpx;
				height: 330rpx;
				// background: #FFFFFF;
				border: 30rpx;
				padding: 0rpx;
				border-radius: 16rpx;
				
				
			}
			
			.back{
				width: 330rpx;
				height: 50rpx;
				background: rgba(0, 0, 0, 0.6);
				border-radius: 0rpx 0rpx 0rpx 0rpx;
				bottom: 0rpx;
				left: 50%;
				transform: translate(-50%);
				color: #fff;
				text-align: center;
				line-height: 50rpx;
			}

			.result_item_txt {
				width: 400rpx;
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 400;
				font-size: 28rpx;
				color: #FF6927;
			}
		}

		.result_btn {
			width: 232rpx;
			height: 72rpx;
			background: #FFE5A7;
			border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
			border: 4rpx solid #965538;
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 28rpx;
			color: #894B32;
		}
	}

	.mask_rank {
		width: 750rpx;
		// height: 858rpx;
		background: #F0EBE4;
		border-radius: 40rpx 40rpx 0rpx 0rpx;
		border: 4rpx solid #965538;

		.mask_rank_title {
			width: 100%;
			padding-left: 40rpx;
			padding-top: 76rpx;
			font-family: ZhenyanGB;
			font-size: 36rpx;
			color: #000000;
		}

		.rank_item {
			width: 690rpx;
			margin: 20rpx auto;
			height: 168rpx;
			background: #FFE5A0;
			border-radius: 22rpx 22rpx 22rpx 22rpx;
			border: 4rpx solid #D9AA88;
			padding: 0 20rpx;

			.time{
				font-weight: 400;
				font-size: 24rpx;
				color: #D5AE82;
			}
			
			.title{
				font-weight: 500;
				font-size: 28rpx;
				color: #965538;
			}
			
			.name{
				font-weight: 400;
				font-size: 24rpx;
				color: #B5825D;
			}
			
			.avatar{
				width: 120rpx;
				height: 120rpx;
				position: relative;
				
				image{
					width: 80rpx;
					height: 80rpx;
					border-radius: 45px;
				}
			}
			
			.imgurl{
				width: 120rpx;
				height: 120rpx;
				
				image{
					width: 120rpx;
					height: 120rpx;
				}
			}
		}
		
		.rank_btn {
			width: 232rpx;
			height: 72rpx;
			background: #FFE5A7;
			border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
			border: 4rpx solid #965538;
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 28rpx;
			color: #894B32;
		}
	}

	.mask_prize {
			.prize_head {
				width: 386rpx;
				height: 60rpx;
			}

		.prize_list {
			width: 692rpx;
			padding: 0 20rpx;
			background: #F0EBE4;
			border-radius: 40rpx 40rpx 40rpx 40rpx;
			border: 4rpx solid #965538;
			display: flex;
			justify-content: space-around;
			
			.prize_item {
				margin-top:40rpx;
				
				.prize_item_img {
					.prize_item_head {
						padding: 0 15rpx;
						height: 39rpx;
						background: url($indexImg + 'img/k120.png') no-repeat 0 0 / 100% 100%;
						border-radius: 233rpx 233rpx 233rpx 233rpx;
						font-size: 22rpx;
						color: #FFFFFF;
						top: -20rpx;
						left: 50%;
						transform: translate(-50%);
						z-index: 2;
						// transform: translateX(-50%);
					}
					
					.prize_item_title {
						width: 200rpx;
						font-size: 22rpx;
						color: #fff;
						background: rgba(0, 0, 0, 0.6);
						bottom: 0;
						left: 50%;
						transform: translate(-50%);
					}

					width: 200rpx;
					height: 200rpx;
					padding: 14rpx;
					background: #FFFFFF;
					border-radius: 10rpx;
					// border: 1px solid #FFDABC;
				}

				

				.prize_item_number {
					font-size: 24rpx;
					color: #222222;
				}
			}
		}

		.result_btn {
			width: 232rpx;
			height: 72rpx;
			background: #FFE5A7;
			border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
			border: 4rpx solid #965538;
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 28rpx;
			color: #894B32;
		}
	}
</style>