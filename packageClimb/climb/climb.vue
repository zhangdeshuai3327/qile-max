<template>
	<view class="container relative">
		<Header backColor="#fff" titleColor="#fff" title="爬塔"></Header>
		<image style="width: 750rpx;height: 100vh;z-index: -1;position: fixed;bottom: 0;"  :src="$indexImg('img/k1_7.png')" mode=""></image>
		<view class="box_climb">
			<view class="climb_item relative f-c-c z-3">
				<image :src="$indexImg('img/k135.png')" class="climb_img-3" @click="openFirstClear"></image>
			</view>
			<view class="climb_item relative f-c-c z-2" v-for="(item,index) in climbList" :key="index"
				@click.stop="goClimbDetail(item)">
				<image :src="$indexImg(item.is_dao==3?'img/k136.png':item.is_dao==1?'img/k160.png':'img/k137.png')" class="climb_img" :class="item.className"></image>
				
				<view :class="{'act':item.is_dao==2}" class="floor absolute f-c-c">{{item.number}}</view>
			</view>
			<view class="climb_item relative f-c-c">
				<image :src="$indexImg('img/k138.png')" class="climb_img-2"></image>
			</view>
		</view>
		
		<view @click="$refs.rankRef.open()" class="saiji fixed z-9">
			<view class="saiji1">
				<view class="mt10">赛季倒计时</view>
				<view class="text1">
					<u-count-down :showHours="true" :showDays="true" :timestamp="countdownSeconds" separator="colon" @end="countDownEnd" color="#FD8E25"
						separator-color="#FD8E25"></u-count-down>
				</view>
			</view>
			<view class="saiji2 mt10 f-c-c">
				<image style="width: 100rpx;height: 100rpx;margin-top: 24rpx;margin-left: 12rpx;" :src="saiji.imgurl" mode=""></image>
			</view>
		</view>
		
		<view class="box_2 fixed z-9">
			<view class="rank_list relative ">
				<view class="rank_item f-c j-s mb10" v-for="(item,index) in rankList" :key="index">
					<view class="f-c">
						<image :src="$indexImg(`img/k${index==0?139:index==1?140:141}.png`)" class="rank_icon"></image>
						<view class="name omit ml8">{{item.nickname}}</view>
					</view>
					<view class="topNum">
						{{item.number}}
					</view>
				</view>
				<view class="look_more f-c-c t-no" @click="goRank">
					<image :src="$indexImg('img/k143.png')" style="width: 16rpx;height: 16rpx;"></image>
					<text class="ml10">查看更多</text>
				</view>
			</view>
		</view>

		<view class="box_3 fixed z-9">
			<view class="box3_icon mb34" @click="$refs.rulePop.open(9)">
				<!-- 规则 -->
				<image :src="$indexImg('img/k144.png')" class="wh100"></image>
			</view>
			<view class="box3_icon mb34" @click="init(true)">
				<!-- 刷新 -->
				<image :src="$indexImg('img/k145.png')" class="wh100"></image>
			</view>
			<view class="box3_icon  mb34 " @click="isPLayMusic?pauseMusic():pLayMusic()">
				<image :src="$indexImg(isPLayMusic?'img/k146.png':'img/k148.png')" class="wh100"></image>
			</view>
			
			<!-- #ifdef MP-WEIXIN -->
			<view class="box3_icon mb34">
				<button
				  class="share-btn2" 
				  open-type="share"
				>
				</button>
			</view>
			<!-- #endif -->
			
		</view>

		<uni-popup @touchmove.stop="" ref="firstClear" type="center">
			<view class="f-d-c f-c-c">
				<view class="mask_1 relative">
					<view class="mask_1-hd f-c-c">
						<image :src="$indexImg('img/k153.png')" lazy-load></image>
					</view>
					<view class="mask_1-cotain">
						<view class="item_explain f-c-c mt20">通关后将在以下奖励中随机抽取一个</view>
						<scroll-view scroll-y="true" class="mt0" style="height: 700rpx;width: 620rpx;margin: 0 auto;">
							<view class="f-c f-w">
								<view class="mb10 relative" v-for="(item,index) in currentFirst" :key="item.id" :class="{mr24:index%3!=2}"
									@click="previewDetail(item)">
									<view class="item_goods mt30 relative">
										<view class="itme_change absolute f-c-c z-2">概率{{item.gailv}}</view>
										<image :src="item.imgurl" class="wh100"></image>
									</view>
									<view class="item_goods_title omit t-c mt20">{{item.title}}</view>
								</view>
							</view>
						</scroll-view>
					</view>

				</view>
				<view class="mask_btn mt44 f-c-c" @click="$refs.firstClear.close()">
					我知道了
				</view>
			</view>
		</uni-popup>
		
		<!-- 榜单 -->
		<uni-popup ref="rankRef" type="bottom">
			<view class="mask_rank f-d-c f-c-c relative">
				<view class="top1">
					
				</view>
				<view class="pay1 f-j-c">
					<view class="close"></view>
					<view class="title">
						<image class="wh100" :src="$indexImg('img/k155.png')" mode=""></image>
					</view>
					<view @click="$refs.rankRef.close()" class="close f-c-c">
						<image :src="$indexImg('img/k49.png')" mode=""></image>
					</view>
				</view>
				
				<view v-for="(item,index) in saijiAll" class="rank_item relative f-j-c mb20">
					<view class="f-c">
						<image v-if="index < 3" class="image1" :src="$indexImg(index==0?'img/k156.png':index==1?'img/k157.png':index==2?'img/k158.png':'')" mode=""></image>
						<view class="image1 t-c" v-else>{{index + 1}}</view>
						<view :style="{background:`url(${item.level_headimg || ''}) no-repeat 0 0 / 100% 100%`}" class="avatar f-c-c">
							<image :src="item.imgurl" mode=""></image>
						</view>
						<view class="name mb5">{{item.title}}</view>
					</view>
				</view>
			</view>
		</uni-popup>

		<uni-popup ref="previewPop" type="center">
			<view class="preview">
				<view class="preview1-1 f-c-c"></view>
				<view class="preview1">
					<view style="width: 382rpx;margin: 80rpx auto 30rpx;">
						<image :src="previewData.imgurl" mode=""></image>
					</view>
					<view class="tex1 mb5">{{previewData.title}}</view>
					<view class="tex2 mb5">售价：{{previewData.price}}</view>
				</view>
				<view @click="$refs.previewPop.close()" class="f-c-c mt60">
					<image style="width: 70rpx;height: 70rpx;" :src="$indexImg('img/k49.png')" mode=""></image>
				</view>
			</view>
		</uni-popup>

		<rulePopVue img="img/k152.png" ref="rulePop" />
	</view>
</template>

<script>
	var _A, vm, audio;
	export default {
		data() {
			return {
				climbList: [],
				isPLayMusic: false,
				isShowRefresh: false,
				keyNum: 0,
				luckNum: 0,
				musicUrl: '',
				detail: {},
				rankList: [],
				currentFirst: [],
				currentFloor: 0,
				id: 0,
				previewData: {},
				audioCtx:'',
				saiji:'',
				saijiAll:'',
				userInfo:''
			}
		},
		computed: {
		  countdownSeconds() {
		    return Math.max(0, vm.detail.end_time || 0 - Math.floor(Date.now() / 1000));
		  }
		},
		// ✅ 这是分享的核心钩子
		onShareAppMessage(res) {
			return {
			    title: '爬塔，快来领取好礼！',
			    path: `pages/strangeHome/moreList/moreList?title=奇乐塔&img=9&pid=${this.userInfo.ID}` // ✅ 携带 pid
			}
		},
		onLoad(opt) {
			_A = this._A;
			vm = this
			vm.id = opt.id
		},
		onShow() {
			vm.isPLayMusic = uni.getStorageSync('isPLayMusic') || false
			vm.init()
			
			this.$request({
				url: `user`,
				data: {},
				success: res => {
					this.userInfo = res.userinfo
				}
			})
		},
		onUnload() {
		    // 页面卸载时停止播放并释放资源
		    if (this.audioCtx) {
		      this.audioCtx.stop();
		      this.audioCtx.destroy();
		    }
		  },
		onHide() {
		  // 页面隐藏时暂停播放
		  if (this.audioCtx) {
		    this.audioCtx.pause();
		  }
		},
		methods: {
			chongxin(){
				let _this = this;
				uni.showModal({
					title: '重新攀登',
					content: '是否清除当前层数，重新攀登',
					cancelText:'取消',
					confirmText:'确定',
					success: function (res) {
						if (res.confirm) {
							_this.req({
								url: 'climb_reset',
								data: {
									goods_id: _this.id
								},
								success: res => {
									_this.init(true)
								}
							})
						} else if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				});
				
			},
			init(type = false) {
				vm.$request({
					url: 'climb',
					data: {
						goods_id: vm.id
					},
					success: res => {
						if (type) {
							uni.showToast({
								title: '刷新成功',
								icon: 'none'
							})
						}
						
						vm.climbList = res.result.reverse()
						vm.currentFloor = res.barrier_num
						// vm.musicUrl = res.data.bgk_music
						vm.detail = res.climb
						vm.rankList = res.rank
						vm.saiji = res.sailist
						vm.saijiAll = res.sailistAll
						// if (vm.isPLayMusic) vm.pLayMusic()
					}
				})
			},
			// 播放音乐
			pLayMusic() {
				// 创建音频上下文
				    this.audioCtx = uni.createInnerAudioContext();
				    this.audioCtx.src = '/static/img/open.mp3'; // 设置音频源
				    this.audioCtx.loop = true; // 循环播放
				    this.audioCtx.play(); // 开始播放
					vm.isPLayMusic = true
			},
			// 暂停音乐
			pauseMusic() {
				// 页面隐藏时暂停播放
				if (this.audioCtx) {
				  this.audioCtx.pause();
				}
				vm.isPLayMusic = false
			},
			goClimbDetail(item) {
				if (item.is_dao === 2) {
					uni.navigateTo({
						url: `/packageClimb/climbDetail/climbDetail?id=${item.goods_id}&num=${item.number}`
					})
				}
			},
			goRank() {
				// _A.go(`/package/index/climbRank?id=${detail.id}`)
				uni.navigateTo({
					url: `/packageClimb/bangdan/bangdan?id=${vm.detail.id}`
				})
			},
			// 打开首通奖励弹窗
			openFirstClear() {
				vm.$request({
					url: 'climb_goods_list',
					data: {
						goods_id: vm.detail.id,
						barrier_num:vm.currentFloor
					},
					success: res => {
						vm.currentFirst = res.list
						vm.$refs.firstClear.open()
					}
				})

			},
			// 重新攀登
			anewClimb() {
				vm.$refs.tips.open({
					title: '重新攀登',
					content: '是否清除当前层数，重新攀登',
					btn1Text: '取消',
					btn2Text: '确定',
					btn2Click: () => { //用户点击确定
						vm.$request({
							url: 'againClimb',
							data: {
								climb_id: this.infor.info.id
							},
							success: res => {
								this.init();
							}
						})
					},
				})
			},
			previewDetail(a) {
				const obj = {
					imgurl: a.imgurl,
					title: a.title,
					price: a.price
				}
				this.previewData = obj

				this.$refs.previewPop.open()
			},
		},
		onHide() {
			uni.setStorageSync('isPLayMusic', vm.isPLayMusic)
			vm.pauseMusic()
		},
		onUnload() {
			uni.setStorageSync('isPLayMusic', vm.isPLayMusic)
			vm.pauseMusic()
		}
	}
</script>

<style lang="scss" scoped>
	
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
			width: 750rpx;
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
		.peng_num{
			width: 96rpx;
			height: 40rpx;
			background: #FF555B;
			border-radius: 12rpx 4rpx 18rpx 4rpx;
			bottom: 0;
			right: 0;
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 20rpx;
			color: #FFFFFF;
		}
	
	.container {
		width: 100vw;
		height: 100vh;
		

		.box_climb {
			padding-top: 280rpx;

			.climb_item {
				width: 100%;
				height: 100%;
				.climb_img {
					z-index: 2;
					width: 560rpx;
					height: 372rpx;
				}

				.climb_img-2 {
					width: 650rpx;
					height: 240rpx;
					margin-right: 110rpx;
					margin-top: -100rpx;
					z-index: 2;
					
				}

				.climb_img-3 {
					position: absolute;
					z-index: 999;
					top: -310rpx;
					width: 551rpx;
					height: 314rpx;
				}

				.floor {
					width: 150rpx;
					height: 46rpx;
					top: 5rpx;
					left: 40%;
					font-family: HelloFont WenYiHei, HelloFont WenYiHei;
					font-weight: 400;
					font-size: 36rpx;
					z-index: 9999;
					color: #fff;
				}
				
				.act{
					font-family: HelloFont WenYiHei, HelloFont WenYiHei;
					font-weight: 400;
					font-size: 18px;
					color: #FFEF7B;
					line-height: 23px;
					text-shadow: 0px 0px 2px #FFC300;
					text-align: center;
					font-style: normal;
					text-transform: none;
				}

				.floor0 {
					top: 280rpx;
				}

				.firstClear {
					width: 100rpx;
					height: 114rpx;
					right: 210rpx;
					bottom: 40rpx;

					.firstClear_img {
						width: 48rpx;
						height: 48rpx;
						padding: 2rpx;
					}
				}
			}
		}
		
		.saiji{
			top: 200rpx;
			left: 20rpx;
			display: flex;
			flex-flow: column;
			align-items: center;
			.saiji1{
				// width: 180rpx;
				padding: 0 10rpx;
				text-align: center;
				height: 86rpx;
				background: rgba(0, 0, 0, 0.6);
				
				font-family: HelloFont WenYiHei, HelloFont WenYiHei;
				font-weight: 400;
				font-size: 26rpx;
				color: #FFFFFF;
				
				.text1{
					font-family: Source Han Sans CN, Source Han Sans CN;
					font-weight: 400;
					font-size: 24rpx;
					color: #FD8E25;
				}
			}
			
			.saiji2{
				width: 168rpx;
				height: 180rpx;
				background:url($indexImg + 'img/k149.png') no-repeat 0 0 / 100% 100%;
			}
		}
		
		.box_2 {
			width: 240rpx;
			height: 260rpx;
			top: 200rpx;
			right: 20rpx;
			background:url($indexImg + 'img/k142.png') no-repeat 0 0 / 100% 100%;

			.rank_head {
				width: 124rpx;
				height: 40rpx;
				margin: -20rpx auto 0;
			}

			.rank_list {
				width: 240rpx;
				height: 200rpx;
				padding: 70rpx 22rpx 0;

				.rank_item {
					.rank_icon {
						width: 30rpx;
						height: 24rpx;
					}

					.name {
						width: 100rpx;
						font-size: 24rpx;
						color: #000;
					}

					.topNum {
						padding-right: 20rpx;
						font-size: 24rpx;
						color: #000;
					}
				}

				.look_more {
					font-family: Source Han Sans CN, Source Han Sans CN;
					font-weight: 350;
					font-size: 20rpx;
					color: #FF6927;
					text-align: center;
					margin: 18rpx auto 0;
				}
			}
		}

		.box_3 {
			width: 106rpx;
			right: 30rpx;
			top: 630rpx;

			.box3_icon {
				width: 106rpx;
				height: 106rpx;
			}
		}

		.mask_1 {
			width: 694rpx;
			// height: 896rpx;
			box-sizing: border-box;
			.mask_1-hd {
				width: 694rpx;
				height: 148rpx;
				margin: 0 auto;
				
				image{
					width: 386rpx;
					height: 60rpx;
				}
			}

			.mask_1-cotain{
				width: 690rpx;
				height: 836rpx;
				background: #F0EBE4;
				border-radius: 40rpx 40rpx 40rpx 40rpx;
				border: 4rpx solid #965538;
			}

			.item_title {
				font-family: DOUYUFont;
				font-size: 40rpx;
				color: transparent;
				background: linear-gradient(90deg, #FFFFFF 4%, #F09976 97%);
				background-clip: text;
			}

			.item_explain {
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 350;
				font-size: 24rpx;
				color: #FF6927;
			}

			.item_goods {
				width: 180rpx;
				height: 180rpx;
				box-sizing: border-box;

				.itme_change {
					width: 180rpx;
					height: 36rpx;
					background: rgba(#000000, 0.5);
					font-size: 24rpx;
					color: #FFFFFF;
					bottom: 0;
					left: 0;
				}
			}

			.item_goods_title {
				width: 170rpx;
				font-size: 24rpx;
				color: #232323;
			}
		}

		.mask_btn {
			width: 196rpx;
			height: 80rpx;
			font-family: Source Han Sans CN, Source Han Sans CN;
			font-weight: 500;
			font-size: 28rpx;
			color: #894B32;
			width: 232rpx;
			height: 72rpx;
			background: #FFE5A7;
			border-radius: 1076rpx 1076rpx 1076rpx 1076rpx;
			border: 4rpx solid #965538;
		}
		
		.preview1-1{
			width: 386rpx;
			margin: 0 auto 20rpx;
			height: 60rpx;
			background: url($indexImg + 'img/k154.png') no-repeat 0 0 / 100% 100%;
		}
		
		.preview1{
			padding: 0 30rpx;
			width: 630rpx;
			height: 616rpx;
			background: #F0EBE4;
			border-radius: 40rpx 40rpx 40rpx 40rpx;
			border: 4rpx solid #965538;
			
			image{
				width: 382rpx;
				height: 382rpx;
				border-radius: 20rpx;
			}
			
			.tex1{
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 500;
				font-size: 32rpx;
				color: #333333;
				line-height: 48rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
			}
			
			.tex2{
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 400;
				font-size: 26rpx;
				color: #888888;
				line-height: 40rpx;
				text-align: left;
				font-style: normal;
				text-transform: none;
			}
			
			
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
			padding-left: 20rpx;
			width: 690rpx;
			height: 116rpx;
			background: #F0EBE4;
			border-radius: 24rpx 24rpx 24rpx 24rpx;
			border: 4rpx solid #965538;
			
			.image1{
				width: 60rpx;
				height: 58rpx;
			}
			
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
				font-family: Source Han Sans CN, Source Han Sans CN;
				font-weight: 500;
				font-size: 28rpx;
				color: #333333;
			}
			
			.avatar{
				width: 120rpx;
				height: 120rpx;
				position: relative;
				
				image{
					width: 80rpx;
					height: 80rpx;
					border-radius: 10px;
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
</style>