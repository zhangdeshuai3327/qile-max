<template>
	<view class="container" :style="{background:`url(${(goods.goods_type == 1 || goods.goods_type == 5) && goods.is_kuanghuan == 1 ? $indexImg('img/wuxian1.png') : $indexImg('img/wuxian2.png')}) no-repeat 0 0 / 100% auto,#F0EBE4`}">
		<Header :title="title"></Header>
		
		<!-- 父元素的宽度 -->
		<view class="fatherItem" ref="cardView" style="width: 100vw;" />
		<!-- 每个item的宽度 -->
		<view class="sonItem" ref="demoView" style="width: 180rpx;" />
		<view class="sonItem_si" ref="demoView_si" style="width: 320rpx;" />
		<view v-if="war_id" class="timefixed fixed f-c-c">
			<u-count-down :showSeconds="true" :showMinutes="false" fontSize="28" separatorSize="22" :showHours="false" :showDays="false" :timestamp="countdownSeconds" separator="zh" @end="countDownEnd" color="#fff"
					separator-color="#fff"></u-count-down>
		</view>
		
		
		<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">

			<view v-if="goods.goods_type == 2" class="lingzhu relative f-c">
				<view class="absolute wanfa">
					<image @click="$refs.rulePop.open(13)" :src="$indexImg('img/k53.png')" mode=""></image>
					<image @click="$refs.lingzhuPop.open()" :src="$indexImg('img/k54.png')" mode=""></image>
				</view>
				<view class="f-c ml40">
					<view class="f-c">
						<image style="width: 120rpx;height: 120rpx;border-radius: 45px;" :src="goods.mowang.headimg || $indexImg('img/default_user.png')" mode=""></image>
					</view>
					<view class="ml20">
						<view class="tex1 mt10">当前BOSS {{goods.mowang.nikcname || '无人'}}占领</view>
						<view class="tex2 f-c mt10">累计赚取 <image :src="$indexImg('img/k51.png')" mode=""></image> <text>x3</text> </view>
						<view class="tex2 f-c mt10">当前BOSS收益 <image :src="$indexImg('img/k51.png')" mode=""></image> <text>x{{goods.mowang.quantao}}</text> </view>
					</view>
				</view>
			</view>
			
			<view v-if="goods.goods_type == 5 && goods.is_kuanghuan == 2" class="lingzhu relative f-c-c">
				<view>
					<view class="f-j-c w100" style="width: 640rpx;margin: 0 auto 20rpx;">
						<view>抽取剩余时间：
						<u-count-down :showSeconds="true" :showMinutes="true" fontSize="22" separatorSize="22" :showHours="false" :showDays="false" :timestamp="goods.kuanghuan.endtime" separator="zh" @end="countDownEnd" color="#FF6927"
								separator-color="#FF6927"></u-count-down>
						</view>
						<view>狂欢剩余发数：<text style="color: #FF6927;font-weight: 600;">{{goods.kuanghuan.sheng_num}}/{{goods.kuanghuan.zong_num}}</text> </view>
					</view>
					<view>
						<view class="quanyi1_progress mt10">
							<view :style="{width: `${goods.kuanghuan.bili}%`}"></view>
						</view>
					</view>
				</view>
			</view>
			
			<view  v-if="isPiao == 1"  style="height: 70rpx;"></view>
			
			<swiper v-if="log_list_swiper && isPiao == 0" class="prize_swiper mt30" circular autoplay :vertical="false"
				:display-multiple-items="2" previous-margin="30rpx" easing-function="linear" :interval="2000"
				:duration="2000">
				<swiper-item v-for="(item,index) in log_list_swiper" :key="item.id">
					<view class="prize_item f-c j-s">
						<image :src="item.headimg" class="prize_item_goods"></image>
						<view class="prize_item_txt f-c">
							<text class="omit" style="width: 50rpx;">{{item.nickname}}</text>抽中了
						</view>
						<text class="prize_item_cate">{{item.shang_title}}</text>
						<image :src="item.imgurl" class="prize_item_goods"></image>
					</view>
				</swiper-item>
			</swiper>
			
			<view class="swiper relative">
				<!-- 轮播 -->
				<view class="swiper-box1 relative">
					<swiper :key="swiperKey" :current="swiperIndex" class="wh100" @animationfinish="swiperChange"  @change="changeSwiperIndex" :circular="true" :autoplay="true" :interval="8000" :duration="2000">
						<swiper-item v-for="(item, index) in swiperList1" :key="item.id">
							
							<view class="f-c-c">
								<image class="swiper-item wh100 img-center" :src="item.imgurl" mode=""></image>
							</view>
							
							<!-- <view
								:style="{ backgroundImage: `url(${})` }">
							</view> -->
							<view class="f-j-c swiper-item1">
								<view class="image1 f-c">
									<image style="width: 146rpx;" v-if="item.is_mowang == 1" class="image1 mr10" :src="$indexImg('img/k219.png')" mode=""></image>
									<image v-if="item.is_kuanghuan == 1 && goods.goods_type == 5" class="image1 mr10" :src="$indexImg('img/k220.png')" mode=""></image>
									<image v-if="item.is_gaobao == 1" class="image1 mr10" :src="$indexImg('img/k37.png')" mode=""></image>
								</view>
								<view>
									<image v-if="item.is_ys == 2" class="image2" :src="$indexImg('img/k38.png')" mode=""></image>
									<image v-if="item.is_ys == 1" class="image2" :src="$indexImg('img/k218.png')" mode=""></image>
								</view>
							</view>
							<view class="f-c-c">
								<image class="image3" :src="$indexImg('img/w' + item.shang_id + '.png')" mode=""></image>
							</view>
						</swiper-item>
					</swiper>
				</view>
				
				<view class="absolute banner1 z-7">
					<view @click="clickTopSwiper" class="img1 mb30">
						<image class="wh100" :src="$indexImg('img/k32.png')" mode=""></image>
					</view>
					<view class="img2 mb30">
						<!-- #ifdef MP-WEIXIN -->
						<button
						  class="share-btn1" 
						  open-type="share"
						>
						</button>
						<!-- #endif -->
						<!-- #ifndef MP-WEIXIN -->
						<image @click="_A.share(goods.title,goods.imgurl)" class="wh100" :src="$indexImg('img/k34.png')" mode=""></image>
						<!-- #endif -->
					</view>
					<view @click="$refs.rulePop.open(goods.goods_type == 2 ? 13 : goods.goods_type == 5 ? 14 : 8)" class="img3 mb30">
						<image class="wh100" :src="$indexImg('img/k36.png')" mode=""></image>
					</view>
				</view>
				<view class="absolute banner2 z-7">
					<view @click="clickNextSwiper" class="img1 mb30">
						<image class="wh100" :src="$indexImg('img/k33.png')" mode=""></image>
					</view>
					<view  @click="_A.go('pages/strangeWarehouse/strangeWarehouse',4)" class="img2 mb30">
						<image class="wh100" :src="$indexImg('img/k35.png')" mode=""></image>
					</view>
					<view class=" mb30">
						<u-switch @change="changeSwichBlo" activeColor='#FF6927' size="33" :value='isPiao == 0'></u-switch>
						<view>飘屏</view>
					</view>
				</view>
			</view>
			
			<view class="f-d-c t-c mt30 swiper-item2 mb20">
				<view class="title">
					{{goods.title}}
				</view>
				<view class="price">
					￥{{goods.price}}/抽
				</view>
			</view>
			
			<view class="givbox f-j-c t-c">
				<view style="width: fit-content;text-align: center;" v-for="(item,index) in giv">
					<view class="title">{{item.shang_title}}</view>
					<view class="giv">{{item.gailv}}</view>
				</view>
			</view>
			<view class="mt30">
				<view class="tab f-c-c">
					<view @click="changeNavIndex(index)" class="mr40 ml40 tab-1 f-c-c"  :class="{'tab-1-1':navIndex == index}" :key="index" v-for="(item,index) in nav">
						<view class="title">{{item.title}}</view>
					</view>
				</view>
				
				<view v-if="navIndex == 0" class="list" style="justify-content: space-evenly;">
					<view @click="yulan(item)" :key="index" v-for="(item,index) in shopList" :style="{background:`url(${$indexImg('img/wb' + item.shang_id + '.png')}) no-repeat 0 0 / 100% 100%`}" class="item relative mt40">
						<image class="wh100" :src="item.imgurl" mode=""></image>
						<image class="image1 absolute" :src="$indexImg('img/w' + item.shang_id + '.png')" mode=""></image>
					</view>
				</view>
				
				
				
				<view v-else class="log-list mt30">
					
					<view class="sub">
						<view @click="changesubnavIndex(index)" class="sub_item f-c-c" v-for="(item,index) in giv">
							<view :class="{'act':subnavIndex == index}" class="f-c-c">{{item.shang_title}}</view>
						</view>
					</view>
					
					<view v-for="(item,index) in log_list" class="log-item f-j-c">
						<view class="f-c">
							<image class="image1 absolute" :src="$indexImg('img/w' + item.shang_id + '.png')" mode=""></image>
							<view :style="{background:`url(${item.level_headimg || ''}) no-repeat 0 0 / 100% 100%`}" class="avatar f-c-c">
								<image :src="item.headimg" mode=""></image>
							</view>
							<view class="ml20">
								<view class="time mb5">{{item.addtime}}</view>
								<view class="title mb5">{{item.nickname}}</view>
								<view class="name mb5">{{item.title}}</view>
							</view>
						</view>
						<view class="imgurl">
							<image :src="item.imgurl" mode=""></image>
						</view>
					</view>
				</view>
			</view>
		</mescroll-body>
		
		<mFuli v-if="!aniStar"></mFuli>
		<PayPop @paySuccress="paySuccress" :goods_id="draw_id" title='无限赏' order='infinite_order_info' pay='infinite_order_add' ref="payPop"></PayPop>
		<prizeAnimate @videoEnd="videoEnd" ref="prizeRef" :isMuted="isMuted" />
		<view class="fixed bottomFixed">
			<view @click="clickPay(item)" :class="item.css" v-for="(item,index) in bottomNav">
				<view class="title">{{item.title}}</view>
				<view class="price" style="color: #FFFFFF;margin-top:3rpx;">￥{{Number(item.type * goods.price).toFixed(2)}}</view>
			</view>
		</view>
		
		
		
		
		<rulePopVue :img=' title == "无限赏" ? "img/k77.png" : title == "领主赏" ? "img/k81.png" : "img/k82.png" ' ref="rulePop" />
		
		<uni-popup ref="previewPop" type="center">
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
		
		<uni-popup ref="fanpaiPop" type="center">
			<view class="fanpai">
				<image class="img-188" :src="$indexImg('img/k188.png')" mode=""></image>
				<view class="fanpai-list">
					<view 
					      class="fanpai-item" 
					      v-for="(item, index) in 10" 
					      :key="index"
					      @click="flipCard(index)"
					    >
					      <!-- 使用 :class 动态绑定 flipped 类 -->
					      <view class="card" :class="{ 'flipped': flippedCards[index] }">
					        <view class="front"></view>
					        <view class="back" v-if="result_list[index]">
								<image class="wh100" :src="result_list[index].imgurl" mode=""></image>
								<view class="back-back absolute">狂欢X2</view>
							</view>
					      </view>
					    </view>
				</view>
			</view>
		</uni-popup>
		
		<uni-popup ref="obtainPop" type="center">
			<view class="obtain">
				<image class="img-80" :src="$indexImg('img/k80.png')" mode=""></image>
				
				<view v-if="result_list.length == 1" class="obtain2 relative f-c-c">
					<view v-if="regret_card_num > 0" class="absolute back f-c-c">
						<view class="f-c-c">X{{regret_card_num}}</view>
					</view>
					
					<scroll-view scroll-y="true">
						<view class="obtain-1">
							<view :style="{background:`url(${$indexImg('img/wb' + item.shang_id + '.png')}) no-repeat 0 0 / 100% 100%`}" v-for="item in result_list" class="item mt30">
								<view class="relative f-c-c">
									<image class="image1 absolute" :src="$indexImg('img/w' + item.shang_id + '.png')" mode="heightFix"></image>
									<image class="image2" :src="item.imgurl" mode=""></image>
									<view class="back-back absolute" v-if="item.is_kuanghuan == 1">狂欢X2</view>
								</view>
								<view class="omit t-c">{{item.title}}</view>
							</view>
						</view>
					</scroll-view>
				</view>
				
				<view v-else class="obtain1 relative f-c-c">
					<view v-if="regret_card_num > 0" class="absolute back f-c-c">
						<view class="f-c-c">X{{regret_card_num}}</view>
					</view>
					
					<scroll-view scroll-y="true">
						<view class="obtain-1">
							<view :style="{background:`url(${$indexImg('img/wb' + item.shang_id + '.png')}) no-repeat 0 0 / 100% 100%`}" v-for="item in result_list" class="item mt30">
								<view class="relative f-c-c">
									<image class="image1 absolute" :src="$indexImg('img/w' + item.shang_id + '.png')" mode="heightFix"></image>
									<image class="image2" :src="item.imgurl" mode=""></image>
									<view class="back-back absolute" v-if="item.is_kuanghuan == 1">狂欢X2</view>
								</view>
								<view class="omit">{{item.title}}</view>
							</view>
						</view>
					</scroll-view>
				</view>
				
				
				
				<view class="f-j-c obtain-bto mt50">
					<view @click="$refs.obtainPop.close(),_A.go('pages/strangeWarehouse/strangeWarehouse',4)" class="f-c-c">去盒库</view>
					<view @click="$refs.obtainPop.close(),$refs.payPop.open(buy_num)" class="f-c-c">再来一次</view>
				</view>
				
				<view v-if="regret_card_num > 0" class="f-c-c obtain-bto1 mt20">
					<view @click="fanhui" class="f-c-c btn">
						使用反悔卡({{time2}}s)
					</view>
				</view>
			</view>
		</uni-popup>
		
		
		
		
		<!-- 抽奖动画 -->
		<view class="roll_main" v-if="aniStar" :key="rollKey" @tap.stop="">
			<image class="icon-b_94" :src="$indexImg('img/k172.png')" />
		
			<view class="roll_card" @tap.stop>
		
				<view class="center-line lt50">
					<image class="icon-b_105 absolute left50" :src="$indexImg('img/k171.png')" />
		
					<image class="icon-b_106 absolute left50" :src="$indexImg('img/k171.png')" />
				</view>
		
				<view class="list animated" v-for="(war, warIn) in cardList" :key="warIn" :style="{
				'--distance': `-${distance}px`,
				'will-change': aniStar ? 'transform' : 'none',
				animationDelay: `${warIn * 100}ms`
			}">
					<view style="box-shadow: none;height: fit-content;" class="item order f-c-c" v-for="(item, index) in war.list">
						<view class="box f-c-d">
							<view class="img img-center" :style="{ backgroundImage: `url(${item.imgurl})` }">
							</view>
							<view class="leve-color-bg"
								:style="{ background: `url(${item.shang_back_img}) no-repeat 0 0 / 100% 100%` }">
							</view>
						</view>
					</view>
				</view>
			</view>
			
			<!-- 结果展示区：横向滚动列表 -->
			<view class="result-container">
			    <!-- 标题部分 -->
			    <view class="f-j-c" style="width: 630rpx;margin: 20rpx auto 5rpx;">
			        <view>本次获得商品{{result_list_res.length}}/{{buy_num}}</view>
			        <!-- <view class="f-c">
			            <image style="width: 36rpx;height: 36rpx;" :src="$indexImg('img/k30.png')" mode=""></image>
			        </view> -->
			    </view>
			
			    <!-- 使用 scroll-view 实现横向滚动 -->
			    <scroll-view class="result-list mt20" scroll-x="true" :scroll-into-view="scrollIntoViewId" :scroll-right="scrollLeft">
			        <view
			            v-for="(item, index) in result_list_res"
			            :key="item.id"
			            :id="'item_' + item.id"
			            class="result-item f-c-c"
			            :class="{ 'fly-in': item.show }"
			            :style="{ transform: `translateX(${item.col * 20}px)` }"
			        >
			            <image :src="item.imgurl" class="result-img" />
			            <image :src="$indexImg('img/w' + item.shang_id + '.png')" class="badge" mode="aspectFit" />
			        </view>
			    </scroll-view>
			</view>
		
			<view @click="tiaoguo" class="btn-guo f-c-c">
				跳过
			</view>
		</view>
		
		<uni-popup ref="lingzhuPop" type="bottom">
				<view class="lingzhupop" v-if="lingzhu">
					<view class="top1">
						
					</view>
					<view class="lingzhupop1 f-j-c">
						<view class="close"></view>
						<view class="title">
							<image class="wh100" :src="$indexImg('img/k83.png')" mode=""></image>
						</view>
						<view @click="$refs.lingzhuPop.close()" class="close f-c-c">
							<image :src="$indexImg('img/k49.png')" mode=""></image>
						</view>
					</view>
					<view class="lingzhupop2 mb40">
						<view>
							<view class="tex1">{{lingzhuListDetail.num}}</view>
							<view class="tex2">今日挑战次数</view>
						</view>
						<view>
							<view class="tex1">{{lingzhuListDetail.boss_num}}</view>
							<view class="tex2">今日担任BOSS次数</view>
						</view>
						<view>
							<view class="tex1">{{lingzhuListDetail.zuanshi}}</view>
							<view class="tex2 f-c">今日获得钻石 <image :src="$indexImg('img/k84.png')" mode=""></image> </view>
						</view>
					</view>
					
					<mescroll-uni height="600rpx" ref="mescrollRef1" @down="downCallback2" @init="mescrollInit2" @up="meZhan"
						:down="downOption2" :up="upOption2">
						<view class="lingzhupop3">
							<view :key="index" v-for="(item,index) in lingzhuList" class="item f-j-c">
								<view class="item1 f-c">
									<view class="item1-avatar f-c-c">
										<image :src="item.headimg" mode=""></image>
									</view>
									<view class="ml15">
										<view class="tex1">{{item.nickname}}</view>
										<view class="tex2">{{item.statustime}}</view>
									</view>
								</view>
								<view>挑战<text>{{item.fa}}次</text></view>
								<view>担任boss<text>1次</text></view>
							</view>
						</view>
					</mescroll-uni>
				</view>
		</uni-popup>
	</view>
</template>

<script src="./wuxian">
	
</script>

<style lang="scss" scoped>
	@import 'wuxian.scss';
	
	.animated {
		animation: trunLeft 8s cubic-bezier(.1, .45, .1, 1) both;
	}
	
	
	
	@keyframes trunLeft {
		0% {
			transform: translate3d(0, 0, 0);
		}
		
		100% {
			transform: translate3d(var(--distance), 0, 0);
		}
	}
	
	.roll_main {
		display: flex;
		align-items: center;
		justify-content: center;
		flex-direction: column;
		position: fixed;
		top: 0;
		left: 0;
		width: 100vw;
		height: 100vh;
		background-color: rgba(0, 0, 0, 0.6);
		z-index: 999;
		transform: translate3d(0, 0, 0);
	
		.icon-b_94 {
			width: 478rpx;
			height: 181rpx;
			position: relative;
		}
		
		/* 容器样式 */
		.result-container {
		    z-index: 10;
		    display: flex;
		    flex-flow: column;
		    align-items: center;
		    width: 690rpx;
		    height: 294rpx;
			margin-top: 20rpx;
		    background: #FFF4E4;
		    border-radius: 22rpx;
		    border: 2rpx solid #D9AA88;
		}
		
		/* 横向滚动容器 - 使用 scroll-view */
		.result-list {
		    width: 630rpx;
		    height: 200rpx;
		    /* ❌ 移除 overflow-x，scroll-view 自带滚动能力 */
		    white-space: nowrap; /* 防止子元素换行 */
		    position: relative;
		}
		
		/* 子项：保持内联块显示 */
		.result-item {
		    position: relative;
		    top: 20rpx;
		    width: 168rpx;
		    height: 168rpx;
		    /* ✅ 保持不换行 */
		    display: inline-block;
		    vertical-align: top;
		    /* 原有样式保留 */
		    box-shadow: inset 0rpx 0rpx 10rpx 0rpx #F54993;
		    border-radius: 16rpx;
		    transition: transform 0.6s cubic-bezier(0.25, 0.8, 0.5, 1),
		                opacity 0.6s cubic-bezier(0.25, 0.8, 0.5, 1);
		    backface-visibility: hidden;
		    opacity: 0;
		    transform: translateY(20rpx) scale(0.8);
		}
		
		/* 触发动画 */
		.result-item.fly-in {
		    opacity: 1;
		    transform: translateY(0) scale(1);
		}
		
		/* 商品图 */
		.result-item .result-img {
		    width: 150rpx;
		    height: 150rpx;
		    padding: 8rpx;
		    border-radius: 12rpx;
		}
		
		/* 徽章/角标 */
		.result-item .badge {
		    position: absolute;
		    width: 110rpx;
		    height: 40rpx;
		    left: 12rpx;
		    top: 4rpx;
		    transform: none;
		    z-index: 999;
		}
		
		.roll_card {
			position: relative;
			width: 100%;
			overflow: hidden;
			z-index: 1;
	
			.center-line {
				position: absolute;
				width: 4rpx;
				height: 95%;
				z-index: 3;
				background: #FFED88;
	
				.icon-b_105 {
					position: absolute;
					top: -85rpx;
	
					width: 420rpx;
					height: 138rpx;
				}
	
				.icon-b_106 {
					position: absolute;
					bottom: -70rpx;
	
					width: 420rpx;
					height: 138rpx;
				}
			}
	
			.list {
				position: relative;
				z-index: 2;
				display: flex;
				align-items: center;
				flex-wrap: nowrap; /* 添加此行防止换行 */

				/* #ifdef APP */
				perspective: 1000;
				/* #endif */
				margin-bottom: 20rpx;
	
				&:last-child {
					margin-bottom: 0;
				}
	
				.item {
					width: 180rpx;
					flex-shrink: 0;
	
					.box {
						.img {
							width: 120rpx;
							height: 120rpx;
							// margin-bottom: 30rpx;
						}
	
						.leve-color-bg {
							width: 180rpx;
							height: 38rpx;
							transform: scaleX(1.05);
						}
					}
				}
			}
		}
	
		.btn-guo {
			width: 232rpx;
			margin: 20rpx 0 0;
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