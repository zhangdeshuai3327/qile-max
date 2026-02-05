<!--
 * @Author: dreamworks.cnn@gmail.com
 * @Date: 2025-11-13 11:18:08
 * @LastEditors: dreamworks.cnn@gmail.com
 * @LastEditTime: 2025-12-30 01:10:10
 * @FilePath: /qile/pages/strangeShop/strangeShop.vue
 * @Description: 
 * 
 * Copyright (c) 2025 by ${git_name_email}, All Rights Reserved. 
-->
<template>
	<view class="container">
		<Header :isBack="false" backColor="#fff" titleColor='#3D3834' title="商城"></Header>
		<!-- 导航 -->
		<mescroll-body @init="mescrollInit" @down="downCallback" @up="init">
			<!-- 类型tab -->
			<view class="strange-shop-content">
				<view class="tab1 f-c">
					<view class="tab1-1" style="align-items: center;" @click="changeNavOneIndex(index)"
						:class="{ 'act': navOneIndex == index }" v-for="(item, index) in navOne" :key="index">
						<view class="img f-c-c">
							<image :src="item.imgurl" mode=""></image>
						</view>
						<view class="omit title mt20" style="width: 130rpx;">{{ item.title }}</view>
					</view>
				</view>

				<!-- 二级分类 -->
				<view v-if="navTwo.length > 1" class="tab2 f-c">
					<view class="tab2-1" 
						@click="changeNavTwoIndex(index)"
						:class="{ 'act': navTwoIndex == index }" 
						v-for="(item, index) in navTwo" 
						:key="item.id || index">
						{{ item.title }}
					</view>
				</view>

				<view class="f-j-c">
					<view></view>
					<view class="tab2-right f-c">
						<view @click="changePriceSort" class="tab2-right1 f-c">
							<view>价格</view>
							<view class="tab2-right1-img f-c">
								<view v-if="sort == 1 || sort == 2" class="wh100"
									:style="{ background: `url(${$indexImg('img/k12.png')}) no-repeat 0 0 / 100% 100%`, transform: sort == 1 ? 'rotate(180deg)' : '' }">
								</view>
								<image v-else class="wh100" :src="$indexImg('img/paixu.png')" mode=""></image>
							</view>
						</view>
						<view @click="changeTimeSort" class="tab2-right2 f-c">
							<view>时间</view>
							<view class="tab2-right1-img f-c">
								<view v-if="sort == 3 || sort == 4" class="wh100"
									:style="{ background: `url(${$indexImg('img/k12.png')}) no-repeat 0 0 / 100% 100%`, transform: sort == 3 ? 'rotate(180deg)' : '' }">
								</view>
								<image v-else class="wh100" :src="$indexImg('img/paixu.png')" mode=""></image>
							</view>
						</view>
					</view>
				</view>

				<!-- 商品 -->
				<ShopList :list="shopList" mode="shop" custom-class="mt20" @item-click="handleItemClick" />
			</view>
		</mescroll-body>

		<Tabbar :index="1" />
	</view>
</template>

<script src="./strangeShop" />

<style lang="scss" scoped>
@import 'strangeShop.scss';
</style>
