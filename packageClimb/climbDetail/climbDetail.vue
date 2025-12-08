<template>
	<view class="container">
		<image class="bg-image" :src="$indexImg('img/k1_8.png')" mode="aspectFill"
		></image>
		<Header backColor="#fff" titleColor="#fff" :title="title"></Header>
		<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">
			
			<view class="swiper relative z-10">
				<!-- 轮播 -->
				<view class="swiper-box1 relative">
					<swiper :key="swiperKey" :current="swiperIndex" class="wh100" @change="changeSwiperIndex" :autoplay="true" :interval="8000" :duration="2000">
						<swiper-item v-for="(item, index) in shop" :key="index">
							<view class="swiper-item wh100 img-center"
								:style="{ backgroundImage: `url(${item.imgurl})` }">
							</view>
							
						</swiper-item>
					</swiper>
				</view>
				
				<view class="absolute banner1 z-10">
					<view @click="clickTopSwiper" class="img1 mb30">
						<image class="wh100" :src="$indexImg('img/k32.png')" mode=""></image>
					</view>
					<view @click="$refs.rulePop.open(9)" class="img3 mb30">
						<image class="wh100" :src="$indexImg('img/k36.png')" mode=""></image>
					</view>
					<view class="img2 mb30">
						<!-- #ifdef MP-WEIXINE -->
						<button
						  class="share-btn2" 
						  open-type="share"
						>
						</button>
						<!-- #endif -->
						<!-- #ifndef MP-WEIXIN -->
						<image @click="_A.share(detail.title,detail.goods_imgurl)" class="wh100" :src="$indexImg('img/k34.png')" mode=""></image>
						<!-- #endif -->
					</view>
				</view>
				<view class="absolute banner2 z-10">
					<view @click="clickNextSwiper" class="img1 mb30">
						<image class="wh100" :src="$indexImg('img/k33.png')" mode=""></image>
					</view>
					<view  @click="_A.go('packageClimb/climbRecod/climbRecod?id=' + goods_id + '&num=' + num)" class="img2 mb30">
						<image class="wh100" :src="$indexImg('img/k150.png')" mode=""></image>
					</view>
					<view  @click="_A.go('pages/strangeWarehouse/strangeWarehouse',4)" class="img2 mb30">
						<image class="wh100" :src="$indexImg('img/k35.png')" mode=""></image>
					</view>
				</view>
			</view>
			<view style="margin-top: -420rpx;position: relative;z-index:3;">
				<view class="f-c-c">
					<image class="image3" :src="$indexImg('img/k151.png')" mode=""></image>
				</view>
				<view class="box1">
					<view class="box1-1">
						<view class="tex1">{{detail.title}}</view>
						<view class="tex2 mt10">售价：<text>{{detail.price}}</text></view>
					</view>
					<view class="box1-2 mt15">
						<view v-for="(item,index) in giv">
							<view class="tex1">{{item.shang_title}}</view>
							<view class="tex2">{{item.gailv}}%</view>
						</view>
					</view>
				</view>
				
				<view class="box2 z-10">
					<view @click="yulan(item)" class="item relative" v-for="(item,index) in shop" :key="index">
						<image class="image2 absolute" :src="$indexImg('img/climb' + item.shang_id + '.png')" mode=""></image>
						<image class="image1" :src="item.imgurl" mode=""></image>
						<!-- <scroll-view scroll-x="true" style="width: 220rpx;margin: 0 auto;white-space: nowrap;">{{item.title}}</scroll-view> -->
						<view class="title omit" style="width: 210rpx;">
							<view style="animation: marquee 7s linear infinite;">{{item.title}}</view>
						</view>
						<view class="tex1 mt10">{{item.price}}</view>
					</view>
				</view>
			</view>
			
			<view class="bto fixed f-c-c z-9">
				<view class="btn f-c-c" @click="$refs.payPop.open(1)">去爬塔</view>
			</view>
		</mescroll-body>
		
		<PayPop @paySuccress="paySuccress" :floor="num" :goods_id="goods_id" title='无限赏' order='climb_order_info' pay='climb_order_add' ref="payPop"></PayPop>
		
		<uni-popup @change="changepo" ref="previewPop" type="center">
			<view class="preview">
				<view class="preview1">
					<view class="preview1-1 f-c-c"></view>
					<view style="width: 382rpx;margin: 80rpx auto 30rpx;">
						<image :src="yulanDetail.imgurl" mode=""></image>
					</view>
					<view class="tex1 mb5">{{yulanDetail.title}}</view>
					<view class="tex2 mb5">{{yulanDetail.price}}</view>
					<view class="tex2 mb5">单个获得率约为：{{yulanDetail.gailv}}</view>
					<view class="tex2 mb5">{{yulanDetail.shang_title}}</view>
				</view>
				<view @click="$refs.previewPop.close()" class="f-c-c mt60">
					<image style="width: 70rpx;height: 70rpx;" :src="$indexImg('img/k49.png')" mode=""></image>
				</view>
			</view>
		</uni-popup>
		
		<uni-popup ref="shengjiPop" type="center">
			<view>
				<view class="shengjipop">
					<view>恭喜您抽到了 <text>【{{resulttitle}}】</text> 商品！</view>
					<view class="mt10">点击确定继续挑战下一层</view>
					
				</view>
				<view @click="$refs.shengjiPop.close()" class="f-c-c mt60">
					<image style="width: 70rpx;height: 70rpx;" :src="$indexImg('img/k49.png')" mode=""></image>
				</view>
			</view>
		</uni-popup>
		
		<uni-popup @change="changeobtainPop" ref="obtainPop" type="center">
			<view class="obtain">
				<image class="img-80" :src="$indexImg('img/k80.png')" mode=""></image>
				
				<view class="obtain1 f-c-c">
					<view class="item mt30">
						<view class="relative">
							<!-- <image class="image1 absolute" :src="$indexImg('img/w' + item.shang_id + '.png')" mode="heightFix"></image> -->
							<image class="image2" :src="result.imgurl" mode=""></image>
						</view>
						<view class="omit">{{result.title}}</view>
						<view class="omit tex2">售价：{{result.price}}</view>
					</view>
				</view>
				
				<view class="f-j-c obtain-bto mt50">
					<view @click="$refs.obtainPop.close(),_A.go('pages/strangeWarehouse/strangeWarehouse',4)" class="f-c-c">去盒库</view>
					<view @click="$refs.obtainPop.close(),$refs.payPop.open(1)" class="f-c-c">再来一次</view>
				</view>
			</view>
		</uni-popup>
		
		
		
		<uni-popup ref="shengjiPop1" type="center">
			<view>
				<view class="shengjipop">
					<view style="font-size: 38rpx;color: #000;
					text-shadow: 0px 0px 2px #FFC300;">恭喜您已经通关</view>
					
				</view>
				<view @click="$refs.shengjiPop1.close()" class="f-c-c mt60">
					<image style="width: 70rpx;height: 70rpx;" :src="$indexImg('img/k49.png')" mode=""></image>
				</view>
			</view>
		</uni-popup>
		
		<rulePopVue img="img/k152.png" ref="rulePop" />
	</view>
</template>

<script>
	export default {
		data() {
			return {
				title:'',
				num:0,
				goods_id:'',
				giv:[],
				detail:'',
				shop:[],
				swiperIndex:0,
				result:'',
				resulttitle:'挑战成功',
				yulanDetail:'',
				userInfo:'',
				platform:'',
				swiperKey:0
			}
		},
		onShow() {
			this.swiperKey = Date.now(); // 方案四最稳妥
		},
		onLoad(option) {
			this.num =  option.num
			this.title = '第' + option.num + '层'
			this.goods_id = option.id
			
			if(option.pid){
				uni.setStorageSync('pid',option.pid)
			}
		},
		onReady() {
			const ONE_DAY = 24 * 60 * 60 * 1000; // 一天的毫秒数
			const now = Date.now();
			const lastEnterTime = uni.getStorageSync('enterTimeclimb');
			if (!lastEnterTime || now - lastEnterTime > ONE_DAY) {
			  uni.setStorageSync('enterTimeclimb', now);
			  this.$refs.rulePop.open(9)
			}
			this.$request({
				url: `user`,
				data: {},
				success: res => {
					this.userInfo = res.userinfo
				}
			})
			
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
		// ✅ 这是分享的核心钩子
		onShareAppMessage(res) {
			console.log(res)
		   return {
		       title: '无限赏，快来领取好礼！',
		       path: `pages/strangeHome/moreList/moreList?title=奇乐塔&img=9&pid=${this.userInfo.ID}` // ✅ 携带 pid
		   }
		},
		methods: {
			changeobtainPop(e){
				console.log(e)
			},
			yulan(item){
				this.yulanDetail = item
				this.$refs.previewPop.open()
			},
			init(page){
				this.$request({
					url: 'climb_detail',
					data: {
						goods_id: Number(this.goods_id),
						barrier_num: Number(this.num),
						platform:this.platform
					},
					success: res => {
						console.log(res.climb)
						this.detail = res.climb
						this.giv = res.shang
						this.shop = res.shangList
						
						this.mescroll.endBySize(res.shangList.length, res.shangList.length)
					}
				})
			},
			paySuccress(obj,i){
				this.$request({
					url: `climb_order_list`,
					data: {
						order_id:obj.order_id
					},
					success: res => {
						this.num = res.barrier_num
						this.title = '第' + res.barrier_num + '层'
						
						this.result = res.orderlist[0]
						this.init({num:1})
						
						if(this.result.shang_id == 15){
							this.resulttitle = '挑战成功'
							this.$refs.shengjiPop.open()
							this.$refs.obtainPop.open()
						}else if(this.result.shang_id == 16){
							this.resulttitle = '挑战失败'
							this.$refs.shengjiPop.open()
							this.$refs.obtainPop.open()
						}else{
							this.$refs.obtainPop.open()
						}
						
						
					}
				})
			},
			changepo(e){
				console.log(e)
			},
			changeSwiperIndex(e){
				this.swiperIndex = e.detail.current
			},
			clickTopSwiper(){
				if(this.swiperIndex == 0){
					this.swiperIndex = this.shop.length
				}else{
					this.swiperIndex--
				}
			},
			clickNextSwiper(){
				if(this.swiperIndex >= this.shop.length - 1){
					this.swiperIndex = 0
				}else{
					this.swiperIndex++
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	@import 'index.scss';

</style>
