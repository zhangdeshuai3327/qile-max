<template>
	<view class="container">
		
		
		<mescroll-body ref="mescrollRef" @init="mescrollInit" @down="downCallback" @up="init" :down="downOption"
			:up="upOption">
		<Header :title="title"></Header>
		<view class="box1 f-c">
			<view class="box-img">
				<image :src="goods.imgurl" mode=""></image>
			</view>
			<view class="box1-1 ml20">
				<view class="omit" style="width: 400rpx;">
					<view style="animation: marquee 7s linear infinite;">{{goods.title}}</view>
					<!-- <u-notice-bar class="w100" padding="0" mode="horizontal" color="#000"
						:list="[goods.title]" bg-color="rgba(0,0,0,0)" :volume-icon="false"
						:more-icon="false"></u-notice-bar> -->
				</view>
				<view style="color: #888888;">库存：<text style="font-size: 25rpx;color: #FF6927;">{{goods.stock2}}/{{goods.stock}}</text> </view>
				<view class="f-j-c" style="width: 450rpx;">
					<view class="price">￥{{goods.price}}/抽</view>
					<view @click="_A.go('pages/strangeWarehouse/strangeWarehouse',4)" class="f-c-c">
						<image class="image3" :src="$indexImg('img/k35.png')" mode=""></image>
					</view>
				</view>
			</view>
		</view>
		
		<view class="box2 f-j-c">
			<view @click="topXiang" class="f-c-c">
				<image :src="$indexImg('img/k55.png')" mode=""></image>
			</view>
			<view>
				<view class="mb20">当前箱子:{{goods.num}}/{{goods.xiang}}</view>
				<view class="quanyi1_progress mt10">
					<view :style="{width: `${goods.stock_bili}%`}"></view>
				</view>
			</view>
			<view @click="NextXiang" class="f-c-c">
				<image :src="$indexImg('img/k56.png')" mode=""></image>
			</view>
		</view>
		
		<template v-if="paiInfo">
			<view class="lineUp-box1 f-c relative">
				<template v-if="paiInfo.is_pai == 2">
					<view class="f-c">
						<view class="paidui-ren-0 t-no f-c">
							当前<text style="padding: 0 2rpx;font-weight: 600;">{{paiInfo.count}}</text>人排队，可立即排队开赏
						</view>
		
						<view class="user_list f-c">
							<view class="user_item" v-for="(item,index) in paiInfo.list" :key="index"
								:style="'transform:translateX('+-index*10+'rpx'+')'">
								<!-- 用户头像 -->
								<view class="avatar img-center wh100" :style="{backgroundImage:`url(${item.headimg})`}" />
							</view>
						</view>
					</view>
		
					<view class="btn-lj-pai f-c-c absolute" @tap="$u.throttle(paidui, 1000)">
						立即排队
					</view>
				</template>
		
				<template v-else-if="paiInfo.is_pai == 1">
					<view class="f-c">
						<view class="paidui-ren-0 f-c t-no">
							已排队，前面<text style="padding: 0 2rpx;font-weight: 600;">{{paiInfo.juli}}</text>人排队...
						</view>
		
						<view class="user_list f-c">
							<view class="user_item" v-for="(item,index) in paiInfo.list" :key="index"
								:style="'transform:translateX('+-index*10+'rpx'+')'">
								<!-- 用户头像 -->
								<view class="avatar img-center wh100" :style="{backgroundImage:`url(${item.headimg})`}" />
							</view>
						</view>
					</view>
		
		
					<view class="btn-lj-pai f-c-c absolute" @tap="$u.throttle(cancelPai, 1000)">
						取消排队
					</view>
				</template>
		
		
				<template v-else-if="paiInfo.is_pai == 3">
					<view class="f-c">
						<view class="paidui-ren-0 f-c t-no">
							轮到你了，后面还有 <text
								style="padding: 0 2rpx;font-weight: 600;">{{paiInfo.list.length - 1 || 0}}</text> 人排队
						</view>
		
						<view class="user_list flex">
							<view class="" v-for="(item,index) in paiInfo.list" :key="index">
								<view class="user_item" v-if="userInfo.ID != item.user_id"
									:style="'transform:translateX('+-index*10+'rpx'+')'">
									<!-- 用户头像 -->
									<view class="avatar img-center wh100" :style="{backgroundImage:`url(${item.headimg})`}" />
								</view>
							</view>
						</view>
					</view>
		
		
					<view class="btn-lj-pai f-c-c absolute" @tap="$u.throttle(cancelPai, 1000)">
						取消排队
					</view>
				</template>
			</view>
		
		
			<template v-if="paiInfo.is_pai == 3">
				<view class="box-daojs f-c-c">
					抽奖倒计时：
					<u-count-down :showHours="false" :timestamp="paiInfo.end_time" @end="countDownEnd" color="#222"
						separator-color="#222"></u-count-down>
				</view>
			</template>
		
		</template>
		
		<!-- <view class="box3 f-j-c">
			<view>当前0人排队，可立即排队购买</view>
			<view class="btn" @click="paidui">立即排队</view>
		</view> -->
		
		<view class="relative">
			<image @click="$refs.rulePop.open(7)" :src="$indexImg('img/k57.png')" class="absolute" style="width: 140rpx;height: 68rpx;top: -17rpx;" mode=""></image>
			<!-- #ifdef MP-WEIXIN -->
			<button
			  class="share-btn" 
			  open-type="share"
			  @click="onShare"
			>
			</button>
			<!-- #endif -->
			<!-- #ifndef MP-WEIXIN -->
			<image @click="_A.share(goods.title,goods.imgurl)" :src="$indexImg('img/k58.png')" class="absolute" style="width: 140rpx;height: 68rpx;top: -17rpx;right: 0;" mode=""></image>
			<!-- #endif -->
			<view class="tab f-c-c">
				<view @click="changeNavIndex(index)" class="mr40 ml40 tab-1 f-c-c"  :class="{'tab-1-1':navIndex == index}" :key="index" v-for="(item,index) in nav">
					<view class="title">{{item.title}}</view>
				</view>
			</view>
			
			<view v-if="navIndex == 0" class="list">
				<view @click="yulan(item)" :key="index" v-for="(item,index) in goods_list" class="item mt40">
					<view class="item1 relative">
						<image :src="item.imgurl" mode=""></image>
						<image class="absolute image3" :src="$indexImg('img/p' + item.shang_id + '.png')" mode="heightFix"></image>
						<view class="back absolute">{{item.stock2}}/{{item.stock}}{{item.shang_id == 5 || item.shang_id == 6 || item.shang_id == 7 || item.shang_id == 8 ? '额外赠送' : ''}}</view>
					</view>
					<!-- <scroll-view scroll-x="true" class="title omit">{{item.title}}</scroll-view> -->
					<view class="title omit" style="width: 210rpx;">
						<view style="animation: marquee 7s linear infinite;">{{item.title}}</view>
					</view>
					<view class="price omit mt5">{{item.price}}</view>
				</view>
			</view>
			
			<view v-else class="log-list mt30">
				<view v-for="(item,index) in log_list" class="log-item f-j-c">
					
					<view class="f-c">
						<view class="avatar">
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
					<image class="absolute image3" :src="$indexImg('img/p' + item.shang_id + '.png')" mode="heightFix"></image>
				</view>
			</view>
		</view>
		
		</mescroll-body>
		<mFuli></mFuli>
		<PayPop @paySuccress="paySuccress" :goods_id="goods_id" title='一番赏' order='one_order_info' pay='one_order_add' :xiang="xiangnum" ref="payPop"></PayPop>
		<rulePopVue img='img/k78.png' ref="rulePop" />
		<view class="fixed bottomFixed">
			<view @click="clickPay(item)" :class="item.css" v-for="(item,index) in bottomNav">
			<!---<view class="title" :class="index == 0 ? 'mt10' : 'mt10'">{{item.title}}</view>
				<view class="price">{{Number(item.type * goods.price).toFixed(2)}}</view>-->
			</view>
		</view>
		
		<uni-popup ref="previewPop" type="center">
			<view v-if="yulanDetail" class="preview">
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
		
		<uni-popup ref="obtainPop" type="center">
			<view class="obtain">
				<image class="img-80" :src="$indexImg('img/k80.png')" mode=""></image>
				
				<view class="obtain1">
					<scroll-view scroll-y="true"  style="height: 722rpx;">
						<view class="obtain-1">
							<view v-for="item in result_list" class="item mt30">
								<view class="relative">
									<image class="image1 absolute" :src="$indexImg('img/w' + item.shang_id + '.png')" mode="heightFix"></image>
									<image class="image2" :src="item.imgurl" mode=""></image>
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
			</view>
		</uni-popup>
	</view>
</template>

<script src="./yifan_detail">
</script>

<style lang="scss" scoped>
	@import 'yifan_detail.scss';
</style>