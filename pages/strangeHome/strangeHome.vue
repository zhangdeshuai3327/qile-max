<template>
	<view>
		<view class="container container-home">
			<Header :isBack="false" :isFixed="true">
				<view class="home-header-bg">
					<view class="home-header">
						<view class="f-c" style="width: 690rpx;margin: 0 auto;">
							<view class="header-title">
						<image :src="$indexImg('img/indexLogo.png')" mode=""></image>
					</view>
							<view @click="_A.go('pages/strangeHome/homeSearch/homeSearch')" class="search f-c">
								<image :src="$indexImg('img/k16.png')" mode=""></image>搜索热门商品
							</view>
							<!-- <view class="top-right f-c">
								<image @click="lingjuan" class="wh100" :src="$indexImg('img/k14.png')" mode=""></image>
								<image @click="sign" class="wh100" :src="$indexImg('img/k15.png')" mode=""></image>
							</view> -->
						</view>
						<!-- 类型tab -->
						<view class="tab1 f-c">
							<view class="tab1-1" @click="() => {
								changeNavOneIndex(index)
								// changeNavTwoIndex(index)
							}" :class="{ 'act': navOneIndex == index }" v-for="(item, index) in navOne" :key="index">{{ item.title }}</view>
						</view>
					</view>
				</view>
			</Header>

			<image @click="$refs.groupPop.open(groupImg)" :src="$indexImg('img/k225.png')"
				style="width: 200rpx;height: 172rpx;position: fixed;bottom: 20%; transform: translate(-50%);z-index: 3;right: -120rpx;"
				mode=""></image>

			<view class="box">
				<mescroll-body @init="mescrollInit" @down="downCallback" @up="init">
					<!-- 
					<view class="f-j-c">
						<view @click="_A.go(item.path)" class="top-1" v-for="(item,index) in topOne">
							<image class="wh100" :src="$indexImg(item.img)" mode=""></image>
						</view>
					</view>
					-->

					<view class="f-j-c home-top4" v-if="navOneIndex == 0">
						<view @click="onClickTop4(item,index)" class="top-1" v-for="(item, index) in homeT4">
							<image class="wh100 " :src="$indexImg(item.img)" mode="widthFix"></image>
						</view>
					</view>

					<!-- 
					<view class="f-j-c mt20">
						<view @click="_A.go(item.path)" class="top-2" v-for="(item,index) in topTwo">
							<image class="wh100" :src="$indexImg(item.img)" mode=""></image>
						</view>
					</view>
					-->
					<!-- 轮播 -->
					<view class="swiper-box1" v-if="navOneIndex == 0">
						<swiper :key="swiperKey" :current="swiperIndex" class="wh100" :autoplay="true" :interval="8000"
							:duration="3000" :circular="true">
							<swiper-item v-for="(item, index) in swiperImage" :key="item.id">
								<view class="swiper-item wh100 img-center">

									<image class="wh100" :src="item.imgurl" mode="" :key="item.id"></image>
								</view>
							</swiper-item>
						</swiper>

						<!-- <view class="dot-box">
							<view v-for="(item,index) in swiperImage.length" :key="index" class="dot" :class="{'act':index == swiperIndex}"></view>
						</view> -->
					</view>

					<!-- 公告 -->
					<view class="notice-1 f-c relative" v-if="navOneIndex == 0">
						<image class="icon-b_2 absolute top50" :src="$indexImg('img/k7.png')" />
						<view class="gun-dong-box f-c-c">
							<u-notice-bar class="w100" padding="0" mode="horizontal" color="#000" :list="[ruleText]"
								bg-color="rgba(0,0,0,0)" :volume-icon="false" :more-icon="false"></u-notice-bar>
						</view>
						<!-- <image class="icon-a_3" :src="$indexImg('img/k8.png')" /> -->
					</view>



					<view v-if="navOneIndex !== 0" class="wh100 f-j-c mt20 mb20">
						<!-- 类型tab -->
						<!-- <scroll-view scroll-x="true" style="width: 600rpx;">
							<view class="tab2 f-c">
								<view @click="changeNavTwoIndex(index)" :class="{ 'act': navTwoIndex == index }"
									v-for="(item, index) in navTwo" :key="index">{{ item.title }}</view>
							</view>
						</scroll-view> -->

						<view class="tab2-right-box f-c">
							<view class="f-c tab2-right">
								<view @click="changePriceSort" class="tab2-right1 f-c">
									<view>价格</view>
									<view class="tab2-right1-img f-c">
										<image v-if="sort == 3 || sort == 4" :style="{ transform: sort == 3 ? 'rotate(180deg)' : '' }"
											class="wh100" :src="$indexImg('img/k12.png')" mode=""></image>
										<image v-else :style="{ transform: sort == 3 ? 'rotate(180deg)' : '' }" class="wh100"
											:src="$indexImg('img/paixu.png')" mode=""></image>
									</view>
								</view>
								<view @click="changeTimeSort" class="tab2-right2 f-c">
									<view>时间</view>
									<view class="tab2-right1-img f-c">
										<image v-if="sort == 1 || sort == 2" :style="{ transform: sort == 1 ? 'rotate(180deg)' : '' }"
											class="wh100" :src="$indexImg('img/k12.png')" mode=""></image>
										<image v-else :style="{ transform: sort == 3 ? 'rotate(180deg)' : '' }" class="wh100"
											:src="$indexImg('img/paixu.png')" mode=""></image>
									</view>
								</view>
							</view>
						</view>
					</view>

					<!-- 商品 -->
					<view class="shop-list">
						<view @click="goPath(item)" v-for="(item, index) in shopList" :key="index" class="shop-item relative">
							<view class="shop-item-img">
								<view class="wh100">
									<image class="wh100" :src="item.imgurl" mode=""></image>
								</view>
							</view>

							<view
								v-if="user_info.is_new == 1 && (navOne[navOneIndex].title == '无限赏' || navOne[navOneIndex].title == '一番赏') && item.discount > 0"
								class="type1 absolute">
								<view class="f-c-c">新人</view>
								<view class="f-c-c">{{ item.discount }}折</view>
							</view>

							<view class="shop-item-title omit2">
								{{ item.title }}
							</view>
							<view class="shop-item-bottom">
								<view v-if="item.count1 > 0 || item.count2 > 0" class="shop-item-type mt10 f-c">
									<view class="shop-item-type-box"></view>
									<image v-if="item.count1 > 0" class="wh100" :src="$indexImg('img/k10.png')" mode=""></image>
									<image v-if="item.count2 > 0" class="wh100 ml20" :src="$indexImg('img/k11.png')" mode=""></image>
								</view>
								<view class="shop-item-price">									
									<view class="shop-item-price-text">
										<text>{{`${'¥ '}`}}</text> {{ item.price }}<text>/抽</text> 
										<view class="shop-item-price-bg"></view>
									</view> 
								</view>
							</view>
						</view>
					</view>
				</mescroll-body>
			</view>
		</view>
		<mFuli></mFuli>
		<enterGroup ref="groupPop" key="enterGroup-groupPop"></enterGroup>
		<rulePopVue img='img/k63.png' ref="rulePop" key="rulePopVue-rulePop"></rulePopVue>
		<collarCouponsPop ref="lingCouponsPop" key="collarCouponsPop-lingCouponsPop"></collarCouponsPop>
		<signPop ref="signPop" key="signPop-signPop"></signPop>
		<indexGong ref="shop" key="indexGong-shop"></indexGong>
		<indexGong ref="chong" key="indexGong-chong"></indexGong>
		<Tabbar :index="0" />

		<!-- #ifndef MP-WEIXIN -->
		<up-app></up-app>
		<!-- #endif -->
	</view>
</template>

<script src="./strangeHome">

</script>

<style lang="scss" scoped>
@import "./strangeHome.scss";
</style>