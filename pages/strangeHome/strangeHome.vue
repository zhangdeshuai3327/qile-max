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
								<image :src="$indexImg('img/icon-search.png')" mode=""></image>搜索热门商品
							</view>
						</view>
						<!-- 类型tab -->
						<view class="tab1 f-c">
							<view class="tab1-1" @click="() => {
								changeNavOneIndex(index)
							}" :class="{ 'act': navOneIndex == index }" v-for="(item, index) in navOne" :key="index">{{ item.title }}</view>
						</view>
					</view>
				</view>
			</Header>

			<!-- 入群组件 -->
			<mFuli :hasDrawer="true" mainImage="join-group.png" :position="{ bottom: '14%', right: '0' }" width="200rpx"
				height="172rpx" :zIndex="100" clickType="emit" clickEvent="openGroup" storageKey="groupDrawerOpen"
				@openGroup="$refs.groupPop.open(groupImg)" />

			<view class="box">
				<!-- 二级分类轮播 -->
				<swiper v-if="navOneIndex != 0 && navOne[navOneIndex].title != '福袋'"
					class="sub-type-swiper sub-type-swiper-container" :indicator-dots="topTwoPages.length > 1" :autoplay="false"
					:circular="false" indicator-color="rgba(169, 159, 157, 0.3)" indicator-active-color="#ff8e5b"
					:style="{ height: subTypeSwiperHeight }" @change="onSubTypeSwiperChange">
					<swiper-item v-for="(page, pageIndex) in topTwoPages" :key="pageIndex"
						:class="{ 'sub-type-page': true, 'sub-type-swiper-line': page.length <= 5, 'sub-type-swiper-double-line': page.length > 5 }"
						:style="{ height: page.length > 5 ? '398rpx' : '198rpx' }">
						<view :class="{ 'sub-type-box': true, }" :style="{ height: page.length > 5 ? '398rpx' : '198rpx' }">
							<view v-for="(item, index) in page" :key="item.id || index" class="sub-type-item"
								:class="{ 'active': navTwo[navTwoIndex] && navTwo[navTwoIndex].id === item.id }"
								@click="onClickTopTwo(page[index])">
								<image v-if="item.imgurl" class="sub-type-img" :src="item.imgurl" mode="aspectFit"></image>
								<view class="type-item-title">{{ item.title }}</view>
							</view>
						</view>
					</swiper-item>
				</swiper>
				<mescroll-body @init="mescrollInit" @down="downCallback" @up="init">

					<view class="f-j-c home-top4" v-if="navOneIndex == 0">
						<view @click="onClickTop4(item, index)" class="top-1" v-for="(item, index) in homeT4" :key="item.id">
							<image class="wh100 " :src="$indexImg(item.img)" mode="widthFix"></image>
						</view>
					</view>

					<!-- 轮播 -->
					<view class="swiper-box1" v-if="navOneIndex == 0">
						<swiper :key="swiperKey" :current="swiperIndex" class="wh100" :autoplay="true" :interval="8000"
							:duration="3000" :circular="true">
							<swiper-item v-for="item in swiperImage" :key="item.id">
								<view class="swiper-item wh100 img-center">

									<image class="wh100" :src="item.imgurl" mode="" :key="item.id"></image>
								</view>
							</swiper-item>
						</swiper>
					</view>

					<!-- 公告 -->
					<view class="notice-1 f-c relative" v-if="navOneIndex == 0">
						<image class="icon-b_2 absolute top50" :src="$indexImg('img/icon-openplay.png')" />
						<view class="gun-dong-box f-c-c">
							<u-notice-bar class="w100" fontSize="24" padding="0" mode="horizontal" color="#3D3834" :list="[ruleText]"
								bg-color="rgba(0,0,0,0)" :volume-icon="false" :more-icon="false"></u-notice-bar>
						</view>
						<!-- <image class="icon-a_3" :src="$indexImg('img/k8.png')" /> -->
					</view>

					<!-- 类型tab -->
					<view v-if="navOneIndex !== 0 && navOne[navOneIndex].title != '福袋'"
						class=" wh100 f-j-c sort-box tab2-right-box f-c">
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
					<!-- 商品列表（非福袋分类） -->
					<ShopList v-if="navOne[navOneIndex] && navOne[navOneIndex].title !== '福袋'" :list="shopList" mode="home"
						:user-info="user_info" :current-type="navOne[navOneIndex] ? navOne[navOneIndex].title : ''"
						price-style="home" @item-click="goPath" />

					<!-- 福袋列表（福袋分类） -->
					<LuckBagList v-if="navOne[navOneIndex] && navOne[navOneIndex].title === '福袋'"
						:auto-load="navOne[navOneIndex] && navOne[navOneIndex].title === '福袋'" />
				</mescroll-body>
			</view>
		</view>
		<!-- 福利抽屉组件 -->
		<mFuli width="168rpx" height="168rpx" :zIndex="100" />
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